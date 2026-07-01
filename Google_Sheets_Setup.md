# 📊 Google Sheets Database Setup (Backend)

This template is fully prepared to use a free **Google Sheet** as its database. This means:
*   RSVPs will automatically appear as rows in an `RSVP` tab.
*   Guestbook wishes will save to a `Wishes` tab and display instantly on the website.
*   Guestbook likes (❤️) will update in real-time.

Follow these simple steps to set it up (this only takes 3 minutes).

---

### Step 1: Create the Google Sheet
1. Go to [Google Sheets](https://sheets.google.com) and create a Blank Spreadsheet.
2. Name it something like **"My Wedding Database"**.

### Step 2: Add the Code
1. In your Google Sheet, click **Extensions > Apps Script** in the top menu.
2. Delete any code in the editor and paste the following code exactly:

```javascript
/* =========================================
   WEDDING INVITATION BACKEND
   ========================================= */
const SHEET_RSVP = 'RSVP';
const SHEET_WISHES = 'Wishes';

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss.getSheetByName(SHEET_RSVP)) {
    const sheet = ss.insertSheet(SHEET_RSVP);
    sheet.appendRow(['Timestamp', 'Full Name', 'Email', 'Guests', 'Attendance']);
    sheet.getRange("A1:E1").setFontWeight("bold");
  }
  if (!ss.getSheetByName(SHEET_WISHES)) {
    const sheet = ss.insertSheet(SHEET_WISHES);
    sheet.appendRow(['ID/Time', 'Name', 'Relation', 'Wish', 'Likes']);
    sheet.getRange("A1:E1").setFontWeight("bold");
  }
}

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const type = e.parameter.type;
  
  if (type === 'rsvp') {
    const sheet = ss.getSheetByName(SHEET_RSVP);
    sheet.appendRow([
      new Date().toLocaleString(),
      e.parameter.name,
      e.parameter.email,
      e.parameter.guests,
      e.parameter.attendance
    ]);
    return ContentService.createTextOutput(JSON.stringify({"status": "success"})).setMimeType(ContentService.MimeType.JSON);
  }
  
  if (type === 'wish') {
    const sheet = ss.getSheetByName(SHEET_WISHES);
    sheet.appendRow([
      e.parameter.ts,
      e.parameter.name,
      e.parameter.relation,
      e.parameter.wish,
      0
    ]);
    return ContentService.createTextOutput(JSON.stringify({"status": "success"})).setMimeType(ContentService.MimeType.JSON);
  }
  
  if (type === 'like') {
    const sheet = ss.getSheetByName(SHEET_WISHES);
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]) === e.parameter.ts) {
           const currentLikes = parseInt(data[i][4]) || 0;
           sheet.getRange(i + 1, 5).setValue(currentLikes + 1);
           break;
        }
    }
    return ContentService.createTextOutput(JSON.stringify({"status": "success"})).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const type = e.parameter.type;
  if (type === 'wishes') {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_WISHES);
    let result = [];
    if (sheet) {
      const data = sheet.getDataRange().getValues();
      // Read from newest to oldest
      for (let i = data.length - 1; i > 0; i--) {
        result.push({
          ts: data[i][0],
          name: data[i][1],
          relation: data[i][2],
          wish: data[i][3],
          likes: data[i][4] || 0
        });
      }
    }
    
    // Return completely CORS-safe JSONP
    if (e.parameter.callback) {
      return ContentService.createTextOutput(`${e.parameter.callback}(${JSON.stringify(result)})`)
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    
    return ContentService.createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### Step 3: Run the Setup
1. In the Apps Script editor, look at the top toolbar and select `setup` from the function dropdown (next to the "Debug" button).
2. Click **Run**.
3. Google will ask for permission. Click **Review Permissions**, select your account, click **Advanced**, and then **Go to Untitled project (unsafe)** to allow it.
4. Go back to your Google Sheet — you will see two new tabs perfectly formatted: **"RSVP"** and **"Wishes"**.

### Step 4: Deploy and Get your Link
1. In Apps Script, click the blue **Deploy** button at the top right, then select **New deployment**.
2. Click the gear icon `⚙️` next to "Select type" and choose **Web app**.
3. Under **Description**, type `Version 1`.
4. **CRITICAL:** Under **Who has access**, you **MUST select "Anyone"** (so your website guests can submit without needing a Google account).
5. Click **Deploy**.
6. At the bottom of the window, you will see a **Web app URL** (`https://script.google.com/macros/s/XXXX...`). Click **Copy**.

### Step 5: Connect to the Website
1. Open up `/js/main.js` from the template folder.
2. Right at the top (line 12), you will see a variable: `const GOOGLE_SHEETS_URL = '';`
3. Paste your URL inside the quotes, like this:
```javascript
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbzX.../exec';
```
4. Save the file. 

**Done!** Your website is now fully integrated with Google Sheets. Whenever someone RSVPs, they will instantly appear in the spreadsheet. Whenever someone posts a wish or likes a wish, it will save and display to everyone globally.
