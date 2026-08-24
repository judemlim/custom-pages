// Space-theme design tokens and CSS shipped to every Kinde custom page.
// The --kinde-* variables theme Kinde's built-in widget (form fields, buttons,
// links); everything else is plain CSS for the surrounding page chrome.

const kindeVariables = {
  baseFontFamily:
    "'Space Grotesk', -apple-system, system-ui, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  baseBackgroundColor: "transparent",
  baseColor: "#f5f7ff",

  buttonPrimaryBackgroundColor: "#22d3ee",
  buttonPrimaryColor: "#031018",
  buttonBorderRadius: "999px",

  buttonSecondaryBackgroundColor: "rgba(255, 255, 255, 0.04)",
  buttonSecondaryColor: "#f5f7ff",
  buttonSecondaryBorderWidth: "1px",
  buttonSecondaryBorderColor: "rgba(148, 163, 255, 0.35)",
  buttonSecondaryBorderStyle: "solid",

  controlSelectTextBorderRadius: "12px",
  controlCheckableBorderColor: "#22d3ee",
  controlCheckableBorderRadius: "6px",
  controlCheckableBorderWidth: "1.5px",
  controlLabelFontWeight: "500",

  formSpacingContent: "1.5rem",

  alertBannerErrorBackgroundColor: "rgba(244, 63, 94, 0.12)",
  alertBannerErrorColor: "#fda4af",
  alertBannerErrorBorderColor: "rgba(244, 63, 94, 0.4)",
} as const;

export const getStyles = (): string => `
  :root {
    --kinde-base-font-family: ${kindeVariables.baseFontFamily};
    --kinde-base-background-color: ${kindeVariables.baseBackgroundColor};
    --kinde-base-color: ${kindeVariables.baseColor};

    --kinde-button-primary-background-color: ${kindeVariables.buttonPrimaryBackgroundColor};
    --kinde-button-primary-color: ${kindeVariables.buttonPrimaryColor};
    --kinde-button-border-radius: ${kindeVariables.buttonBorderRadius};

    --kinde-button-secondary-background-color: ${kindeVariables.buttonSecondaryBackgroundColor};
    --kinde-button-secondary-color: ${kindeVariables.buttonSecondaryColor};
    --kinde-button-secondary-border-width: ${kindeVariables.buttonSecondaryBorderWidth};
    --kinde-button-secondary-border-color: ${kindeVariables.buttonSecondaryBorderColor};
    --kinde-button-secondary-border-style: ${kindeVariables.buttonSecondaryBorderStyle};

    --kinde-control-select-text-border-radius: ${kindeVariables.controlSelectTextBorderRadius};
    --kinde-control-checkable-border-color: ${kindeVariables.controlCheckableBorderColor};
    --kinde-control-checkable-border-radius: ${kindeVariables.controlCheckableBorderRadius};
    --kinde-control-checkable-border-width: ${kindeVariables.controlCheckableBorderWidth};
    --kinde-control-label-font-weight: ${kindeVariables.controlLabelFontWeight};

    --kinde-form-spacing-content: ${kindeVariables.formSpacingContent};

    --kinde-alert-banner-error-background-color: ${kindeVariables.alertBannerErrorBackgroundColor};
    --kinde-alert-banner-error-color: ${kindeVariables.alertBannerErrorColor};
    --kinde-alert-banner-error-border-color: ${kindeVariables.alertBannerErrorBorderColor};
  }

  * {
    box-sizing: border-box;
  }

  html,
  body {
    margin: 0;
    min-height: 100%;
  }

  body {
    background: #04050d;
    color: #f5f7ff;
  }

  /* ---- Kinde widget hooks ------------------------------------------------ */

  [data-kinde-card] {
    background: transparent;
    border: none;
    box-shadow: none;
    padding: 0;
  }

  [data-kinde-control-label] {
    color: #a8b0d3;
    font-size: 0.9rem;
  }

  [data-kinde-control-select-text] {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(148, 163, 255, 0.24);
    color: #f5f7ff;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }

  [data-kinde-control-select-text]:focus {
    border-color: #22d3ee;
    box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.25);
    outline: none;
  }

  [data-kinde-button][data-kinde-button-variant="primary"] {
    box-shadow: 0 0 24px rgba(34, 211, 238, 0.45);
    letter-spacing: 0.02em;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }

  [data-kinde-button][data-kinde-button-variant="primary"]:hover {
    box-shadow: 0 0 32px rgba(34, 211, 238, 0.65);
    transform: translateY(-1px);
  }

  [data-kinde-button][data-kinde-button-variant="secondary"]:hover {
    background: rgba(255, 255, 255, 0.08);
  }

  [data-kinde-text-link] {
    color: #67e8f9;
  }

  [data-kinde-choice-separator] {
    color: #5b6389;
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  [data-kinde-layout-auth-buttons] {
    display: flex;
    gap: 0.75rem;
    justify-content: center;
  }

  [data-kinde-layout-auth-buttons-item] {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(148, 163, 255, 0.2);
    border-radius: 999px;
  }

  [data-kinde-control-checkable-container] [data-kinde-control-label] {
    font-weight: 500;
  }

  [data-kinde-recovery-codes] {
    display: grid;
    gap: 0.5rem;
    grid-template-columns: repeat(2, 1fr);
    list-style: none;
    margin: 0 0 1.5rem;
    padding: 0;
  }

  [data-kinde-recovery-codes-item] {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(148, 163, 255, 0.2);
    border-radius: 8px;
    padding: 0.5rem 0.75rem;
    text-align: center;
  }

  [data-kinde-recovery-codes-code] {
    color: #67e8f9;
    font-family: ui-monospace, "SF Mono", Consolas, monospace;
    font-size: 0.85rem;
    letter-spacing: 0.02em;
  }

  /* ---- Page chrome -------------------------------------------------------- */

  .space-page {
    align-items: center;
    background: radial-gradient(ellipse 120% 80% at 50% -10%, #1b2454 0%, #04050d 60%), #04050d;
    display: flex;
    isolation: isolate;
    justify-content: center;
    min-height: 100vh;
    overflow-x: hidden;
    padding: 3rem 1.5rem;
    position: relative;
  }

  .planet {
    background: radial-gradient(circle at 32% 30%, #a78bfa 0%, #4c1d95 55%, transparent 72%);
    border-radius: 50%;
    filter: blur(1px);
    height: 460px;
    opacity: 0.55;
    pointer-events: none;
    position: fixed;
    right: -140px;
    top: -160px;
    width: 460px;
    z-index: 0;
  }

  .planet::after {
    border: 1px solid rgba(167, 139, 250, 0.35);
    border-radius: 50%;
    content: "";
    inset: -36px;
    position: absolute;
    transform: rotate(-18deg);
  }

  .starfield {
    background-image: radial-gradient(1.5px 1.5px at 40px 60px, #ffffff, transparent 100%),
      radial-gradient(1px 1px at 110px 20px, #cdd6ff, transparent 100%),
      radial-gradient(1.5px 1.5px at 180px 140px, #ffffff, transparent 100%),
      radial-gradient(1px 1px at 20px 180px, #cdd6ff, transparent 100%),
      radial-gradient(1px 1px at 230px 90px, #ffffff, transparent 100%);
    background-repeat: repeat;
    background-size: 240px 220px;
    inset: 0;
    pointer-events: none;
    position: fixed;
    z-index: 0;
  }

  .starfield-far {
    animation: drift 160s linear infinite;
    background-size: 380px 340px;
    opacity: 0.5;
  }

  .starfield-near {
    animation: drift 70s linear infinite reverse, twinkle 6s ease-in-out infinite;
    opacity: 0.9;
  }

  @keyframes drift {
    from {
      background-position: 0 0;
    }
    to {
      background-position: -1000px 600px;
    }
  }

  @keyframes twinkle {
    0%,
    100% {
      opacity: 0.6;
    }
    50% {
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .starfield-far,
    .starfield-near {
      animation: none;
    }
  }

  /* ---- Auth shell ---------------------------------------------------------- */

  .auth-shell {
    max-width: 440px;
    position: relative;
    width: 100%;
    z-index: 1;
  }

  .mission-header {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 1.25rem;
    padding: 0 0.25rem;
  }

  .mission-header .kinde-text-link {
    font-size: 0.85rem;
  }

  .auth-card {
    -webkit-backdrop-filter: blur(20px);
    backdrop-filter: blur(20px);
    background: rgba(10, 13, 38, 0.62);
    border: 1px solid rgba(148, 163, 255, 0.18);
    border-radius: 24px;
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.55), 0 0 90px rgba(124, 58, 237, 0.18);
  }

  .auth-card-inner {
    padding: 2.75rem 2.25rem 2.5rem;
  }

  .dynamic-logo {
    display: flex;
    justify-content: center;
    margin-bottom: 1.75rem;
  }

  .dynamic-logo-fallback,
  .dynamic-logo-img {
    height: 40px;
    width: auto;
  }

  .dynamic-logo-fallback {
    filter: drop-shadow(0 0 10px rgba(34, 211, 238, 0.5));
  }

  .eyebrow {
    color: #7dd3fc;
    font-size: 0.7rem;
    letter-spacing: 0.18em;
    margin: 0 0 0.6rem;
    text-align: center;
    text-transform: uppercase;
  }

  .auth-heading {
    font-size: 1.85rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    margin: 0 0 0.5rem;
    text-align: center;
  }

  .auth-description {
    color: #a8b0d3;
    font-size: 0.95rem;
    margin: 0 0 1.75rem;
    text-align: center;
  }

  .mission-footer {
    color: #5b6389;
    font-size: 0.75rem;
    margin-top: 2rem;
    text-align: center;
  }

  @media (max-width: 480px) {
    .auth-card-inner {
      padding: 2rem 1.5rem;
    }
  }
`;
