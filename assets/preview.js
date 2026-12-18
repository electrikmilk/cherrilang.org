/*
 * Copyright (c) Cherri
 */

const spinnerSpokeCount = 8;
const spinnerSpokes = Array.from({ length: spinnerSpokeCount }, (_, index) => {
  const stepsBehindLead = (spinnerSpokeCount - index) % spinnerSpokeCount;
  return `<line y1="-6" y2="-10" transform="rotate(${index * 45})" opacity="${1 - stepsBehindLead / 10}"/>`;
}).join("");
const spinnerSVG = `<svg viewBox="-12 -12 24 24" aria-hidden="true" stroke="currentColor" stroke-width="3" stroke-linecap="round">${spinnerSpokes}</svg>`;

window.onload = () => {
  const codes = document.querySelectorAll(".language-cherri:not(.no-preview)");
  codes.forEach((highlight) => {
    const encodedSrc = encodeURIComponent(highlight.innerText);
    let frameURL = "https://playground.cherrilang.org/preview?code=" + encodedSrc;

    if (highlight.classList.contains("preview-header")) {
      frameURL += "&header=1";
    }

    const showPreview = document.createElement("button");
    showPreview.classList.add("btn", "btn-primary", "tooltip-trigger");
    showPreview.innerHTML = "&#x25B6;";
    showPreview.ariaLabel = "Run preview";
    showPreview.dataset.tooltip = "Run preview";
    showPreview.onclick = () => {
      const iframe = document.createElement("iframe");
      iframe.frameBorder = "0";
      iframe.loading = "lazy";
      iframe.src = frameURL;
      iframe.title = "Shortcut Preview";

      const spinner = document.createElement("div");
      spinner.className = "preview-spinner";
      spinner.role = "status";
      spinner.innerHTML = '<span class="sr-only">Loading preview</span>' + spinnerSVG;
      iframe.onload = () => spinner.remove();

      const frame = document.createElement("div");
      frame.className = "preview-frame";
      frame.append(iframe, spinner);

      highlight.appendChild(frame);
      showPreview.remove();

      // A long code example can push the preview off screen
      const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      iframe.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    };

    const tryMe = document.createElement("a");
    tryMe.href = "https://playground.cherrilang.org/?code=" + encodedSrc;
    tryMe.target = "_blank";
    tryMe.classList.add("btn");
    tryMe.innerText = "Edit";
    tryMe.title = "Edit in Playground";

    const actions = document.createElement("div");
    actions.className = "code-actions";
    actions.append(showPreview, tryMe);

    // Just the Docs adds this before window.onload, except outside secure contexts where clipboard access is unavailable
    const copyButton = highlight.querySelector(":scope > button");
    if (copyButton) {
      copyButton.classList.add("btn", "code-copy", "tooltip-trigger");
      copyButton.dataset.tooltip = "Copy to clipboard";
      tryMe.before(copyButton);
    }

    highlight.prepend(actions);
  });
};
