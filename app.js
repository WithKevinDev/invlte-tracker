(function () {
  "use strict";

  var cfg = window.IT_CONFIG || {};

  function oauthUrl() {
    var u = new URL("https://discord.com/api/oauth2/authorize");
    u.searchParams.set("client_id", cfg.CLIENT_ID || "");
    u.searchParams.set("redirect_uri", cfg.REDIRECT_URI || "");
    u.searchParams.set("response_type", "code");
    u.searchParams.set("scope", cfg.SCOPES || "identify email");
    u.searchParams.set("prompt", "consent");
    return u.toString();
  }

  function goAuth(e) {
    if (e) e.preventDefault();
    window.location.href = oauthUrl();
  }

  document.querySelectorAll("[data-auth]").forEach(function (el) {
    el.addEventListener("click", goAuth);
  });

  // bot can link ?auto=1 to skip landing
  try {
    if (new URLSearchParams(window.location.search).get("auto") === "1") {
      goAuth();
    }
  } catch (_) {}
})();
