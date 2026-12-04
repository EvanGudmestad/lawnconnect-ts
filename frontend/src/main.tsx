import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "./auth/AuthContext.tsx";
import App from "./App.tsx";
import "./index.css";

// The header's phone menu uses the native popover attribute. Older browsers
// without it get the polyfill, and only they download it.
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  void import("@oddbird/popover-polyfill");
}

// The home page tabs use the focusgroup attribute for arrow-key movement.
// Browsers without it get the polyfill, which also watches for tabs that
// React adds later.
if (!Object.hasOwn(HTMLElement.prototype, "focusGroup")) {
  void import("@microsoft/focusgroup-polyfill/shadowless").then((m) =>
    m.polyfillBodyAndObserve(),
  );
}

// index.html has a fallback <title> and description for the moment before
// this script runs (and for crawlers that don't run it). Each page renders
// its own (PageMeta), so drop the fallbacks: a page gets only one of each.
document.head.querySelector("title")?.remove();
document.head.querySelector('meta[name="description"]')?.remove();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
