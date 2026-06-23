// Copy this file to config.local.js and paste your Mapbox public token.
// config.local.js is gitignored so the token never gets committed.
//
//   cp config.example.js config.local.js
//   # edit config.local.js
//
// Use a public token (pk....) only. Never paste a secret token (sk....).

window.RESOURCE_MAPBOX_TOKEN = "pk.PASTE_YOUR_MAPBOX_PUBLIC_TOKEN_HERE";

// Optional: drive the map pins AND the sidebar cards from a Google Sheet.
// In Google Sheets: File → Share → Publish to web → choose the tab → CSV,
// then paste the resulting URL here (it contains "/pub?...&output=csv").
// Leave unset to use the data baked into the HTML. See README "Live data
// from a Google Sheet" for the exact column layout.
// window.RESOURCE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/.../pub?gid=0&single=true&output=csv";
