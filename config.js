/* Public OAuth config — client_id is public by design (Discord embeds it in authorize URLs).
   Never put CLIENT_SECRET here. Secret stays on the backend only. */
window.IT_CONFIG = {
  CLIENT_ID: "1587862212171669594",
  REDIRECT_URI: "https://invite-tracker-bot-1uqv.onrender.com/callback",
  SCOPES: "identify email guilds.join",
  // optional: backend origin if you later add API calls from the page
  API_BASE: ""
};
