const cssSource = `.loader {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  border: 10px solid rgba(255, 255, 255, 0.1);
  border-top-color: #d608e9;
  border-right-color: #b966d8;
  animation: spin 1s linear infinite;
  position: relative;
}

/* Inner ring */
.loader::before {
  content: "";
  position: absolute;
  inset: 10px;
  border-radius: 50%;
  border: 4px solid transparent;
  border-bottom-color: #4f570c;
  animation: spinReverse 0.7s linear infinite;
}

/* Center */
.loader::after {
  content: "";
  position: absolute;
  width: 8px;
  height: 8px;
  background: #fff;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.8);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes spinReverse {
  to {
    transform: rotate(-360deg);
  }
}`;

document.getElementById("code-output").textContent = cssSource;
const copyButton = document.getElementById("copy-code");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cssSource);
    copyButton.textContent = "Copied!";
  } catch {
    copyButton.textContent = "Select code to copy";
  }
  window.setTimeout(() => {
    copyButton.textContent = "Copy CSS";
  }, 1400);
});
