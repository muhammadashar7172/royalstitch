RoyalStitch Responsive Website Demo
==================================

Files:
- index.html       Main website page
- style.css        Responsive design for mobile, tablet and desktop
- script.js        Mobile menu and demo quote form
- assets/          Website image assets
- design-reference.png  Visual design reference

How to open:
1. Extract the ZIP file.
2. Open index.html in Chrome or another modern browser.
3. For editing, open the folder in VS Code.

Before publishing:
- Replace RoyalStitch with your real business name/logo.
- Replace the sample photos with your own product and machine photos.
- In script.js, set WHATSAPP_NUMBER to your number in international format,
  digits only (for Pakistan, e.g. 923001234567).
- Update the contact details and product information.
- This is a frontend demo; it does not include a database, payment gateway,
  real product inventory or a server-side order system.
- Google Fonts need internet access; local fallbacks are included.

Responsive layout:
Desktop/laptop: wide hero, four collection cards and split feature sections.
Mobile: collapsible navigation, stacked hero content, two-column collection cards,
and a single-column custom quote form.


Admin Dashboard (Demo)
----------------------
- Open admin.html in the same browser.
- Demo email: admin@gmail.com
- Demo password: ChangeMe123!
- Change brand text, hero headline/description, banner image, collection names,
  descriptions and images; add or remove collection cards; edit manufacturing
  and custom-order copy; then click Save.
- Changes are stored only in that browser's localStorage. Uploaded image size
  limit in this demo is 1.5 MB per image.
- IMPORTANT SECURITY LIMITATION: because this is a static frontend demo, its
  email/password can be seen in JavaScript and does NOT provide real protection.
  Before publishing, implement server-side authentication, secure sessions,
  role checks, API endpoints and database storage. Never rely on frontend-only
  login to protect private admin data.
