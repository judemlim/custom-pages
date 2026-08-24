"use server";

import { getKindeNonce, getLogoUrl } from "@kinde/infrastructure";
import React from "react";

// Kinde pages are rendered server-side only (no client-side React is ever
// shipped), so "read state from the client and fetch a logo" has to happen
// via a small vanilla script tag rather than a useEffect. getKindeNonce()
// gives that inline script a CSP nonce so it's allowed to run.
//
// An auth page is a high-value target for branding spoofing, so the
// client-supplied host is checked against this allowlist before anything is
// ever requested. These mirror the `connect-src`/`img-src` entries in the
// CSP the page is served under — anything wider would be blocked by the
// browser anyway, and anything not listed here can't be reached at all.
// A leading "*." matches subdomains only (not the apex), same as CSP.
const ALLOWED_LOGO_HOSTS = ["karbonhq.com", "*.karbonhq.com"];

// Temporary: the steps below are console-logged so the logo resolution can be
// traced in the browser during testing. Remove the log() calls (or flip
// DEBUG_LOGO to false) before this goes anywhere users hit.
const DEBUG_LOGO = true;

const clientScript = `
(function () {
  var DEBUG = ${JSON.stringify(DEBUG_LOGO)};
  var allowedHosts = ${JSON.stringify(ALLOWED_LOGO_HOSTS)};

  function log() {
    if (!DEBUG || !window.console || !console.log) return;
    var args = Array.prototype.slice.call(arguments);
    args.unshift("[dynamic-logo]");
    console.log.apply(console, args);
  }

  log("step 1: script running, allowed hosts =", allowedHosts);

  function hostAllowed(host) {
    for (var i = 0; i < allowedHosts.length; i++) {
      var entry = allowedHosts[i];
      if (entry.indexOf("*.") === 0) {
        var suffix = entry.slice(1); // ".karbonhq.com"
        if (host.length > suffix.length && host.slice(-suffix.length) === suffix) {
          log("host", host, "matched wildcard entry", entry);
          return true;
        }
      } else if (host === entry) {
        log("host", host, "matched exact entry", entry);
        return true;
      }
    }
    return false;
  }

  var img = document.getElementById("dynamic-logo-img");
  var fallback = document.getElementById("dynamic-logo-fallback");
  log("step 2: elements found, img =", !!img, "fallback =", !!fallback);
  if (!img) {
    log("abort: #dynamic-logo-img not in the DOM");
    return;
  }

  function showFallback(reason) {
    log("showing fallback logo:", reason || "no reason given");
    img.style.display = "none";
    if (fallback) fallback.style.display = "block";
  }

  try {
    var params = new URLSearchParams(window.location.search);
    var host = params.get("logo_host");
    var path = params.get("logo_path");
    log("step 3: query params, logo_host =", host, "logo_path =", path);

    if (!host || !path) return showFallback("logo_host and/or logo_path missing from the query string");
    if (!/^[a-zA-Z0-9.-]+$/.test(host)) return showFallback("logo_host failed the character check: " + host);
    if (!hostAllowed(host)) return showFallback("logo_host not in the allowlist: " + host);
    log("step 4: host allowed");

    if (path.charAt(0) !== "/") {
      path = "/" + path;
      log("normalised logo_path to", path);
    }

    var url = "https://" + host + path;
    log("step 5: fetching", url);

    fetch(url, { mode: "cors", credentials: "omit" })
      .then(function (res) {
        log("step 6: response", res.status, res.statusText);
        if (!res.ok) throw new Error("logo fetch failed: " + res.status);
        var contentType = res.headers.get("content-type") || "";
        log("step 7: content-type", contentType);
        if (contentType.indexOf("image/") !== 0) {
          throw new Error("unexpected content-type: " + contentType);
        }
        // img-src in the CSP allows the logo hosts but not blob:, so point
        // the <img> at the URL itself rather than an object URL. The response
        // is already cached by the fetch above, so this doesn't hit the
        // network twice.
        img.onload = function () {
          log("step 9: image loaded, swapping out the fallback");
          if (fallback) fallback.style.display = "none";
          img.style.display = "block";
        };
        img.onerror = function () {
          showFallback("the <img> failed to load " + url + " (check img-src in the CSP)");
        };
        log("step 8: setting img.src");
        img.src = url;
      })
      .catch(function (err) {
        showFallback("fetch chain rejected: " + (err && err.message ? err.message : err));
      });
  } catch (e) {
    showFallback("unexpected error: " + (e && e.message ? e.message : e));
  }
})();
`;

type DynamicLogoProps = {
  alt: string;
};

export const DynamicLogo = ({ alt }: DynamicLogoProps): React.JSX.Element => {
  return (
    <div className="dynamic-logo">
      <img
        alt={alt}
        className="dynamic-logo-fallback"
        id="dynamic-logo-fallback"
        src={getLogoUrl()}
      />
      <img
        alt={alt}
        className="dynamic-logo-img"
        id="dynamic-logo-img"
        style={{ display: "none" }}
      />
      <script
        dangerouslySetInnerHTML={{ __html: clientScript }}
        nonce={getKindeNonce()}
      />
    </div>
  );
};
