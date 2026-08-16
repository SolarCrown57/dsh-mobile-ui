window.__ModuleLoader__.load({
  id: "dsh-mobile-ui",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    const PLUGIN_ID = "dsh-mobile-ui";
    const MOBILE_QUERY = "(max-width: 767px)";
    const CSS_TAG = PLUGIN_ID + "/mobile.css";

    const CSS = `
html[data-dsh-mobile] {
  --dsh-mobile-drawer: min(84vw, 320px);
  -webkit-tap-highlight-color: transparent;
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}
html[data-dsh-mobile] body {
  overscroll-behavior-x: none;
}
html[data-dsh-mobile] .pI_x6G_frame {
  box-sizing: border-box;
  min-width: 0;
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
}
html[data-dsh-mobile] .pI_x6G_sidebarCol {
  box-sizing: border-box;
  width: 0px;
  padding-left: 0;
  transition: width var(--ds-transition-duration-slow, 200ms) var(--ds-ease-in-out, ease),
    box-shadow var(--ds-transition-duration-slow, 200ms) var(--ds-ease-in-out, ease);
}
html[data-dsh-mobile] .pI_x6G_centerCol {
  padding-right: env(safe-area-inset-right);
}

/* Layout: rail by default, full-width center, and the expanded sidebar becomes a drawer. */
html[data-dsh-mobile] .pI_x6G_frame {
  grid-template-columns: 0px minmax(0, 1fr) 0px !important;
}
/* The expanded drawer overflows its 56px track instead of reflowing the center
   column. Keeping the center track stable avoids mobile text autosizing /
   font-size jumps after the drawer closes. */
html[data-dsh-mobile] .pI_x6G_frame[data-sidebar-collapsed] .pI_x6G_sidebarCol {
  border-right: none;
}
html[data-dsh-mobile] .hHd-Xa_collapsed .hHd-Xa_toggle {
  display: none;
}
html[data-dsh-mobile] .pI_x6G_frame:not([data-sidebar-collapsed]) .pI_x6G_sidebarCol {
  position: relative;
  z-index: 120;
  width: var(--dsh-mobile-drawer) !important;
  padding-left: env(safe-area-inset-left);
  border-right: 1px solid var(--dsw-alias-border-l1);
  box-shadow: 24px 0 48px rgb(0 0 0 / 28%);
}
html[data-dsh-mobile] .pI_x6G_frame:not([data-sidebar-collapsed]) .hHd-Xa_root {
  width: 100% !important;
}

.dsh-mobile-backdrop {
  position: absolute;
  inset: 0;
  z-index: 110;
  background: var(--dsw-alias-bg-mask-1, rgb(0 0 0 / 48%));
  backdrop-filter: var(--dsw-mask-blur, blur(4px));
  -webkit-backdrop-filter: var(--dsw-mask-blur, blur(4px));
  animation: dsh-mobile-backdrop-in 180ms var(--ds-ease-in-out, ease);
}
@keyframes dsh-mobile-backdrop-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
.dsh-mobile-sidebar-close {
  box-sizing: border-box;
  flex: none;
  width: 36px;
  height: 36px;
  margin: 0 2px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  border: none;
  border-radius: 50%;
  cursor: pointer;
}
.dsh-mobile-sidebar-close:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-mobile-sidebar-trigger {
  display: none;
}
html[data-dsh-mobile] .dsh-mobile-sidebar-trigger {
  position: fixed;
  top: calc(env(safe-area-inset-top) + 12px);
  left: calc(env(safe-area-inset-left) + 12px);
  z-index: 90;
  box-sizing: border-box;
  width: 44px;
  height: 44px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2, var(--dsw-specific-sidebar-fill));
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
  box-shadow: var(--dsw-shadow-lv2);
  cursor: pointer;
}
.dsh-mobile-sidebar-trigger:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

/* Settings becomes a full-screen sheet with horizontally scrollable nav. */
html[data-dsh-mobile] .VOzbGW_overlay {
  align-items: stretch;
}
html[data-dsh-mobile] .VOzbGW_overlay .VOzbGW_panel {
  width: 100vw !important;
  max-width: 100vw !important;
  height: 100dvh !important;
  max-height: 100dvh !important;
  border-radius: 0;
  flex-direction: column;
}
html[data-dsh-mobile] .VOzbGW_nav {
  box-sizing: border-box;
  width: 100%;
  height: auto;
  flex: none;
  flex-direction: column;
  gap: 8px;
  padding: calc(env(safe-area-inset-top) + 10px) 12px 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}
html[data-dsh-mobile] .VOzbGW_navTitle {
  padding: 0 4px;
}
html[data-dsh-mobile] .VOzbGW_navList {
  flex-direction: row;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
}
html[data-dsh-mobile] .VOzbGW_navList::-webkit-scrollbar {
  display: none;
}
html[data-dsh-mobile] .VOzbGW_navCell {
  flex: none;
  width: auto;
  height: 40px;
  gap: 6px;
  padding: 8px 14px;
}
html[data-dsh-mobile] .VOzbGW_content {
  flex: 1 1 0%;
  min-height: 0;
}
html[data-dsh-mobile] .VOzbGW_header {
  height: auto;
  padding: 12px 12px 8px;
}
html[data-dsh-mobile] .VOzbGW_options {
  padding: 0 16px calc(20px + env(safe-area-inset-bottom));
}

/* Generic dialogs / menus stay on screen. */
html[data-dsh-mobile] [role="dialog"] {
  max-width: calc(100vw - 24px) !important;
  max-height: calc(100dvh - 24px) !important;
}
html[data-dsh-mobile] [role="dialog"] .jLrgrW_content {
  max-height: calc(100dvh - 48px);
  overflow-y: auto;
}
html[data-dsh-mobile] [role="menu"],
html[data-dsh-mobile] [role="listbox"] {
  max-width: calc(100vw - 16px) !important;
  max-height: calc(100dvh - 80px) !important;
  overflow-y: auto;
}

/* Conversation header: compact, scrollable tabs, roomier crumbs. */
html[data-dsh-mobile] .wSkVaW_root {
  --dsh-composer-side-clearance: 10px;
}
html[data-dsh-mobile] .wSkVaW_header {
  padding: 8px 10px 0 64px;
}
html[data-dsh-mobile] .wSkVaW_titleRow {
  gap: 8px;
}
html[data-dsh-mobile] .wSkVaW_headerUtilities {
  margin-left: 8px;
}
html[data-dsh-mobile] .wSkVaW_tabs {
  gap: 16px;
  overflow-x: auto;
}
html[data-dsh-mobile] .wSkVaW_crumb {
  max-width: 120px;
}
html[data-dsh-mobile] .wSkVaW_composerHero {
  padding-bottom: calc(20px + env(safe-area-inset-bottom));
}

/* Composer: shorter card. Idle state shows only the text field; focusing or
   typing reveals the control row (commands / permission / model / send). */
html[data-dsh-mobile] .uV2eYG_card {
  border-radius: 18px;
  gap: 0;
  padding-top: 8px;
}
html[data-dsh-mobile]:not([data-dsh-composing]) .uV2eYG_input::placeholder {
  text-align: center;
}
html[data-dsh-mobile] .uV2eYG_hero .uV2eYG_mirror {
  min-height: 40px;
}
html[data-dsh-mobile] .uV2eYG_row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  max-height: 0;
  opacity: 0;
  visibility: hidden;
  overflow: hidden;
  pointer-events: none;
  padding: 0 4px;
  margin-top: 0;
  transform: translateY(-6px);
  transition:
    max-height 260ms cubic-bezier(0.22, 0.61, 0.36, 1),
    opacity 200ms cubic-bezier(0.22, 0.61, 0.36, 1),
    transform 260ms cubic-bezier(0.22, 0.61, 0.36, 1),
    padding 260ms cubic-bezier(0.22, 0.61, 0.36, 1),
    margin-top 260ms cubic-bezier(0.22, 0.61, 0.36, 1),
    visibility 0s linear 260ms;
}
html[data-dsh-mobile][data-dsh-composing] .uV2eYG_row {
  max-height: 96px;
  opacity: 1;
  visibility: visible;
  overflow: visible;
  pointer-events: auto;
  padding: 2px 4px 6px;
  margin-top: 8px;
  transform: none;
  transition:
    max-height 260ms cubic-bezier(0.22, 0.61, 0.36, 1),
    opacity 200ms cubic-bezier(0.22, 0.61, 0.36, 1),
    transform 260ms cubic-bezier(0.22, 0.61, 0.36, 1),
    padding 260ms cubic-bezier(0.22, 0.61, 0.36, 1),
    margin-top 260ms cubic-bezier(0.22, 0.61, 0.36, 1),
    visibility 0s,
    overflow 0s 260ms;
}
html[data-dsh-mobile] .uV2eYG_tools,
html[data-dsh-mobile] .uV2eYG_modes,
html[data-dsh-mobile] .uV2eYG_trailing {
  gap: 4px;
}
html[data-dsh-mobile] .uV2eYG_add,
html[data-dsh-mobile] .uV2eYG_primary {
  width: 40px;
  height: 40px;
}
html[data-dsh-mobile] .uV2eYG_select,
html[data-dsh-mobile] ._7KE1Ra_trigger {
  max-width: 150px;
  min-width: 0;
}

/* Chat rows: let summaries wrap instead of clipping, keep code inside viewport. */
html[data-dsh-mobile] .gdEzaW_userStack {
  max-width: 94%;
}
html[data-dsh-mobile] .gdEzaW_bubble {
  padding: 10px 12px;
  font-size: 15px;
  line-height: 22px;
}
html[data-dsh-mobile] .QWLzlG_summary,
html[data-dsh-mobile] .o3BgMG_summary,
html[data-dsh-mobile] .CY-8Ka_summary {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* Collapsed Think rows keep a short 1-2 line preview of the thought text;
   expanding the row still reveals the full body. */
html[data-dsh-mobile] .QWLzlG_row[aria-expanded="false"] .QWLzlG_summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  white-space: normal;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
html[data-dsh-mobile] .QWLzlG_row,
html[data-dsh-mobile] .o3BgMG_row,
html[data-dsh-mobile] .CY-8Ka_root {
  height: auto;
  min-height: 24px;
}
html[data-dsh-mobile] pre,
html[data-dsh-mobile] table {
  max-width: 100%;
  overflow-x: auto;
}
html[data-dsh-mobile] img,
html[data-dsh-mobile] video,
html[data-dsh-mobile] canvas {
  max-width: 100%;
}

/* Tool details open as a full-screen overlay on phones. */
html[data-dsh-mobile] .pI_x6G_detailsCol {
  display: none;
}
html[data-dsh-mobile][data-dsh-details-open] .pI_x6G_detailsCol {
  display: flex;
  position: fixed;
  inset: 0;
  z-index: 200;
  width: 100vw;
  height: 100dvh;
}
html[data-dsh-mobile][data-dsh-details-open] .ydkMvW_root {
  width: 100%;
  height: 100%;
  border-left: none;
}
html[data-dsh-mobile][data-dsh-details-open] .ydkMvW_header {
  padding: calc(env(safe-area-inset-top) + 12px) 12px 12px;
}
html[data-dsh-mobile][data-dsh-details-open] .ydkMvW_body {
  padding: 12px 16px calc(24px + env(safe-area-inset-bottom));
}

/* Touch targets for phone pointers. */
@media (pointer: coarse) {
  html[data-dsh-mobile] .VOzbGW_navCell,
  html[data-dsh-mobile] .VOzbGW_close,
  html[data-dsh-mobile] .ydkMvW_close,
  html[data-dsh-mobile] .dsh-mobile-sidebar-close {
    min-width: 44px;
    min-height: 44px;
  }
  html[data-dsh-mobile] .VOzbGW_close,
  html[data-dsh-mobile] .ydkMvW_close {
    width: 44px;
    height: 44px;
  }
  html[data-dsh-mobile] .hHd-Xa_collapsed .hHd-Xa_iconButton,
  html[data-dsh-mobile] .hHd-Xa_collapsed .hHd-Xa_newSession,
  html[data-dsh-mobile] .qDHVXG_rail .qDHVXG_iconButton,
  html[data-dsh-mobile] .qDHVXG_rail .qDHVXG_searchButton {
    width: 40px;
    height: 40px;
  }
  html[data-dsh-mobile] .p-xYUq_action,
  html[data-dsh-mobile] ._8_XoUG_action,
  html[data-dsh-mobile] .pXSMma_workspace,
  html[data-dsh-mobile] .cubgiG_seat {
    min-height: 32px;
  }
}
`;

    function injectCss() {
      if (typeof document === "undefined") return;
      if (document.querySelector("style[data-plugin-css=" + JSON.stringify(CSS_TAG) + "]")) return;
      const style = document.createElement("style");
      style.dataset.plugin = PLUGIN_ID;
      style.dataset.pluginCss = CSS_TAG;
      style.textContent = CSS;
      document.head.appendChild(style);
    }

    function updateViewportMeta() {
      if (typeof document === "undefined") return;
      let meta = document.querySelector('meta[name="viewport"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "viewport";
        document.head.appendChild(meta);
      }
      const content = meta.getAttribute("content") || "";
      if (!content.includes("viewport-fit=cover")) {
        meta.setAttribute("content", (content ? content + ", " : "") + "viewport-fit=cover");
      }
    }

    function isMobile() {
      return typeof document !== "undefined" && document.documentElement.hasAttribute("data-dsh-mobile");
    }

    function setDetailsOpen(open) {
      if (!isMobile()) return;
      if (open) document.documentElement.setAttribute("data-dsh-details-open", "");
      else document.documentElement.removeAttribute("data-dsh-details-open");
    }

    function toggleSidebar(ctx) {
      try {
        const layout = ctx && ctx.get ? ctx.get("layout") : null;
        if (layout && typeof layout.toggleSidebar === "function") layout.toggleSidebar();
      } catch (error) {
        // The layout service is optional outside the web shell.
      }
    }

    function installDrawerChrome(ctx) {
      if (typeof document === "undefined") return () => {};
      let backdrop = null;
      let closeButton = null;
      let trigger = null;
      let frameObserver = null;
      let logoObserver = null;
      let rootObserver = null;

      const frame = () => document.querySelector(".pI_x6G_frame");

      function expanded() {
        const el = frame();
        return !!el && !el.hasAttribute("data-sidebar-collapsed");
      }

      function syncChrome() {
        const el = frame();
        if (!el || !isMobile()) {
          removeChrome();
          return;
        }
        const show = expanded();

        if (show && !backdrop) {
          backdrop = document.createElement("div");
          backdrop.className = "dsh-mobile-backdrop";
          backdrop.setAttribute("data-dsh-mobile-ui", "");
          backdrop.addEventListener("click", () => toggleSidebar(ctx));
          el.appendChild(backdrop);
        } else if (!show && backdrop) {
          backdrop.remove();
          backdrop = null;
        }

        const logoRow = el.querySelector(".hHd-Xa_logoRow");
        const existingClose = logoRow && logoRow.querySelector(".dsh-mobile-sidebar-close");
        if (!show && existingClose) {
          existingClose.remove();
          closeButton = null;
        } else if (logoRow && show && !existingClose) {
          closeButton = document.createElement("button");
          closeButton.type = "button";
          closeButton.className = "dsh-mobile-sidebar-close";
          closeButton.setAttribute("aria-label", "Close sidebar");
          closeButton.innerHTML = '<svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
          closeButton.addEventListener("click", () => toggleSidebar(ctx));
          logoRow.appendChild(closeButton);
        }

        if (!trigger) {
          trigger = document.createElement("button");
          trigger.type = "button";
          trigger.className = "dsh-mobile-sidebar-trigger";
          trigger.setAttribute("aria-label", "Open sidebar");
          trigger.setAttribute("data-dsh-mobile-ui", "");
          trigger.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 5.5h14M3 10h14M3 14.5h9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
          trigger.addEventListener("click", () => toggleSidebar(ctx));
          document.body.appendChild(trigger);
        }
      }

      function removeChrome() {
        if (backdrop) {
          backdrop.remove();
          backdrop = null;
        }
        if (closeButton) {
          closeButton.remove();
          closeButton = null;
        }
        if (trigger) {
          trigger.remove();
          trigger = null;
        }
      }

      function bindObservers() {
        const el = frame();
        if (!el || frameObserver) return;
        frameObserver = new MutationObserver(() => syncChrome());
        frameObserver.observe(el, { attributes: true, attributeFilter: ["data-sidebar-collapsed"] });
        rootObserver = new MutationObserver(() => syncChrome());
        rootObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-dsh-mobile"] });
        const logoRow = el.querySelector(".hHd-Xa_logoRow");
        if (logoRow) {
          logoObserver = new MutationObserver(() => syncChrome());
          logoObserver.observe(logoRow, { childList: true });
        }
        syncChrome();
      }

      function unbind() {
        if (frameObserver) {
          frameObserver.disconnect();
          frameObserver = null;
        }
        if (rootObserver) {
          rootObserver.disconnect();
          rootObserver = null;
        }
        if (logoObserver) {
          logoObserver.disconnect();
          logoObserver = null;
        }
        removeChrome();
      }

      if (frame()) {
        bindObservers();
      } else {
        const bodyObserver = new MutationObserver(() => {
          if (frame()) {
            bodyObserver.disconnect();
            bindObservers();
          }
        });
        bodyObserver.observe(document.body, { childList: true, subtree: true });
        return () => {
          bodyObserver.disconnect();
          unbind();
        };
      }

      return unbind;
    }

    function installComposerState() {
      if (typeof document === "undefined") return () => {};
      let engaged = false;

      function syncComposer() {
        if (!isMobile()) {
          document.documentElement.removeAttribute("data-dsh-composing");
          return;
        }
        const input = document.querySelector(".uV2eYG_input");
        const primary = document.querySelector(".uV2eYG_primary");
        const primaryLabel = primary?.getAttribute("aria-label") ?? "";
        const stopping = /stop|停止/i.test(primaryLabel);
        const attachments = document.querySelector(".uV2eYG_attachments");
        const hasAttachment = !!attachments && attachments.childElementCount > 0;
        // Controls appear when the field is engaged (tapped/focused), has text,
        // has an attachment, or a running turn needs the Stop button.
        const composing = !!input && (engaged || typeof input.value === "string" && input.value.length > 0 || stopping || hasAttachment);
        if (composing) document.documentElement.setAttribute("data-dsh-composing", "");
        else document.documentElement.removeAttribute("data-dsh-composing");
      }

      function onInput(event) {
        const target = event.target instanceof Element ? event.target : null;
        if (target && target.classList.contains("uV2eYG_input")) syncComposer();
      }

      // Autofocus must not open the controls. A user tap must keep the input
      // stationary while the browser commits focus, so the reveal waits for
      // click — not pointerdown/focusin, which moved the field under the
      // finger mid-tap and forced a second tap.
      let inputPointerPending = false;
      let cardPointerActive = false;

      function onPointerDown(event) {
        const target = event.target instanceof Element ? event.target : null;
        if (!target) return;
        if (target.classList.contains("uV2eYG_input")) {
          inputPointerPending = true;
          cardPointerActive = true;
          return;
        }
        if (target.closest(".uV2eYG_card")) {
          // Pointer inside the composer controls: keep the bar expanded while
          // the button interaction runs; an input blur here must not collapse it.
          cardPointerActive = true;
          engaged = true;
          syncComposer();
          return;
        }
        cardPointerActive = false;
        const input = document.querySelector(".uV2eYG_input");
        if (input && typeof input.value === "string" && input.value.length === 0 && document.activeElement !== input) {
          window.setTimeout(() => {
            engaged = false;
            syncComposer();
          }, 0);
        }
      }

      function revealComposer() {
        inputPointerPending = false;
        // Reveal on click, after the browser has committed focus for the tap;
        // the textarea stays put until the tap is complete.
        window.setTimeout(() => {
          engaged = true;
          syncComposer();
        }, 0);
      }

      function onClickComposer(event) {
        const target = event.target instanceof Element ? event.target : null;
        if (!target || !target.classList.contains("uV2eYG_input")) return;
        if (!inputPointerPending) return;
        revealComposer();
      }

      function onFocusOut(event) {
        const target = event.target instanceof Element ? event.target : null;
        if (!target || !target.classList.contains("uV2eYG_input")) return;
        inputPointerPending = false;
        const input = target;
        if (typeof input.value !== "string" || input.value.length !== 0) return;
        // Blur caused by a button inside the composer: keep the bar open.
        if (cardPointerActive) return;
        engaged = false;
        window.setTimeout(syncComposer, 0);
      }

      // The composer mounts after the first render; sync once when it appears.
      const bodyObserver = new MutationObserver(() => {
        if (document.querySelector(".uV2eYG_input")) {
          syncComposer();
          bodyObserver.disconnect();
        }
      });
      if (document.querySelector(".uV2eYG_input")) syncComposer();
      else bodyObserver.observe(document.body, { childList: true, subtree: true });

      document.addEventListener("input", onInput, true);
      document.addEventListener("pointerdown", onPointerDown, true);
      document.addEventListener("click", onClickComposer, true);
      document.addEventListener("focusout", onFocusOut, true);
      // Light polling covers React-driven state changes (Stop button appearing,
      // attachment rows, session switch) that do not fire an input event.
      const poll = window.setInterval(syncComposer, 500);

      return () => {
        bodyObserver.disconnect();
        window.clearInterval(poll);
        document.removeEventListener("input", onInput, true);
        document.removeEventListener("pointerdown", onPointerDown, true);
        document.removeEventListener("click", onClickComposer, true);
        document.removeEventListener("focusout", onFocusOut, true);
      };
    }

    function installInteractionGlue(ctx) {
      if (typeof document === "undefined") return () => {};

      function frameExpandedContains(node) {
        const el = document.querySelector(".pI_x6G_frame");
        return !!el && !el.hasAttribute("data-sidebar-collapsed") && el.contains(node);
      }

      function onClick(event) {
        if (!isMobile()) return;
        const target = event.target instanceof Element ? event.target : null;
        if (!target) return;
        // Auto-close the drawer after the session click has already selected the
        // session. Delaying from pointerdown to click fixes real-device taps
        // whose click was cancelled when the drawer moved before pointerup.
        const sessionRow = target.closest(".YDXeBa_sessionRow");
        const nestedControl = target.closest("button, [role=\"button\"], a, input, textarea");
        if (sessionRow && !nestedControl && frameExpandedContains(sessionRow)) {
          window.setTimeout(() => {
            toggleSidebar(ctx);
            setDetailsOpen(false);
          }, 80);
        }
        const inspectButton = target.closest('[class*="inspectButton"]');
        if (inspectButton) {
          // Let the existing inspect handler select the call first; only show the
          // overlay when the details body actually rendered material (it is hidden
          // at width 0 on phones, so an empty panel should not cover the chat).
          window.setTimeout(() => {
            const body = document.querySelector(".ydkMvW_body");
            setDetailsOpen(!!(body && !body.querySelector(".ydkMvW_empty")));
          }, 300);
          return;
        }
        if (target.closest(".ydkMvW_close") || target.closest('button[aria-label*="Close details"]')) {
          setDetailsOpen(false);
        }
      }

      function onKeydown(event) {
        if (!isMobile()) return;
        if (event.key === "Escape") {
          const frameEl = document.querySelector(".pI_x6G_frame");
          if (frameEl && !frameEl.hasAttribute("data-sidebar-collapsed")) toggleSidebar(ctx);
          setDetailsOpen(false);
        }
      }

      document.addEventListener("click", onClick, true);
      document.addEventListener("keydown", onKeydown, true);
      return () => {
        document.removeEventListener("click", onClick, true);
        document.removeEventListener("keydown", onKeydown, true);
      };
    }

    function apply(ctx) {
      injectCss();
      updateViewportMeta();

      const media = typeof window !== "undefined" && "matchMedia" in window
        ? window.matchMedia(MOBILE_QUERY)
        : null;

      function refreshMobile(event) {
        const mobile = !!(media && media.matches);
        const root = document.documentElement;
        if (mobile) root.setAttribute("data-dsh-mobile", "");
        else {
          root.removeAttribute("data-dsh-mobile");
          root.removeAttribute("data-dsh-details-open");
          root.removeAttribute("data-dsh-composing");
        }
      }

      if (media) {
        refreshMobile();
        if (typeof media.addEventListener === "function") media.addEventListener("change", refreshMobile);
        else if (typeof media.addListener === "function") media.addListener(refreshMobile);
      } else if (typeof document !== "undefined") {
        document.documentElement.removeAttribute("data-dsh-mobile");
      }

      const disposeDrawer = installDrawerChrome(ctx);
      const disposeComposer = installComposerState();
      const disposeInteractions = installInteractionGlue(ctx);

      const cleanup = () => {
        if (media) {
          if (typeof media.removeEventListener === "function") media.removeEventListener("change", refreshMobile);
          else if (typeof media.removeListener === "function") media.removeListener(refreshMobile);
        }
        if (typeof document !== "undefined") {
          document.documentElement.removeAttribute("data-dsh-mobile");
          document.documentElement.removeAttribute("data-dsh-details-open");
          document.documentElement.removeAttribute("data-dsh-composing");
          document.querySelector("style[data-plugin-css=" + JSON.stringify(CSS_TAG) + "]")?.remove();
        }
        disposeDrawer();
        disposeComposer();
        disposeInteractions();
      };

      if (ctx && typeof ctx.effect === "function") {
        ctx.effect(() => cleanup, "dsh-mobile-ui: mobile chrome");
      }

      return cleanup;
    }

    exports.apply = apply;
    exports.inject = ["layout"];
    return module.exports;
  }
});
