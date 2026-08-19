# Contact Form Setup

The contact form saves messages in Google Sheets and emails `vsharma17828@gmail.com`.

The library URL is not used. The portfolio must use a deployed Web App URL ending in `/exec`.

## 1. Create the Apps Script project

1. Open https://script.google.com/home and create a **standalone** project.
2. Copy all of `google-apps-script.js` from this folder into the editor.
3. Click **Save**.
4. Select `setup` in the function dropdown and click **Run**.
5. Approve all requested Google permissions.
6. Open the spreadsheet URL shown in the execution log and confirm the `Submissions` tab exists.

Paste the code at the top level. Do not put it inside `function myFunction() { ... }`. The functions `setup`, `doGet`, and `doPost` must start at the left margin so Google Apps Script can find them.

Run `setup()` once before deploying. The backend can also create the sheet automatically on the first form submission if setup was skipped.

## 2. Deploy the Web App

1. Click **Deploy** > **New deployment**.
2. Choose **Web app** as the deployment type, not **Library**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone**.
5. Click **Deploy**, approve permissions, and copy the Web app URL.
6. Open that URL in a browser. It must show this JSON response:

```json
{"success":true,"message":"Contact form backend is online."}
```

Whenever you change `google-apps-script.js`, use **Deploy** > **Manage deployments** > **Edit** > **New version**. The portfolio only uses the deployed version, not the local file.

## 3. Connect the portfolio

The current portfolio is already configured with this Web app URL:

```js
const CONTACT_FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbw1OVZeBj3Q5y6_tC0s7ti18ZjgPIS1at2Ms3lFnmxEg0F3cqZcRyBLnAbqA9f_e7kKqg/exec';
```

Save the file and upload all three portfolio files together when publishing the site:

- `vansh_kaushik_portfolio.html`
- `styles.css`
- `script.js`

Each valid form submission will then be added to the `Submissions` sheet and emailed to `vsharma17828@gmail.com`.
