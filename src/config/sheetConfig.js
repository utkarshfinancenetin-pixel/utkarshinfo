/**
 * Google Sheet Integration Config
 * Connected to Spreadsheet: https://docs.google.com/spreadsheets/d/17Qfe5Q4wj5i2F17o0yJUAen3S31mXoKvkj5P_ferMQ4/edit
 */

export const GOOGLE_SHEET_WEB_APP_URL = 
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GOOGLE_SHEET_URL) || 
  "https://script.google.com/macros/s/AKfycbweEw6F5B41YvLXdrkmPdQ2yAWtGNypDmN2A98f6vtEU7zdpghT1Zy0_x_LaCOUvQ39/exec";
