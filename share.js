// Keep the project subdirectory when the site is hosted on GitHub Pages.
const shareDialog = document.querySelector("dialog");
const address = shareDialog.querySelector("input");
const copyButton = document.querySelector("#copy");
const statusLabel = copyButton.querySelector("span");

document.querySelector("#share").addEventListener("click", () => {
  const page = new URL(window.location.href);
  page.search = "";
  page.hash = "";
  page.pathname = page.pathname.replace(/\/index\.html$/, "/");
  address.value = page.href;
  statusLabel.textContent = "Copy link";
  shareDialog.showModal();
});

document.querySelector("#close").addEventListener("click", () => shareDialog.close());
address.addEventListener("focus", () => address.select());
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(address.value);
    statusLabel.textContent = "Link copied";
  } catch {
    address.focus();
    address.select();
    statusLabel.textContent = "Select and copy the link above";
  }
});
