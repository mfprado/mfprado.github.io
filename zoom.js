// Click an image in a post to see it bigger. Without JavaScript the link opens the image file.
const closeWord = { en: "close", es: "cerrar" }[document.documentElement.lang] || "close";
const viewer = document.createElement("dialog");
viewer.className = "zoom-viewer";
viewer.innerHTML = `<button type="button" class="zoom-close">${closeWord}</button><div class="zoom-scroll"><img alt="" /></div>`;
document.body.append(viewer);
const big = viewer.querySelector("img");

document.querySelectorAll("a.zoom").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return; // a new tab still works
    event.preventDefault();
    const small = link.querySelector("img");
    big.src = link.href;
    big.alt = small.alt;
    // A wide image (a screenshot with text) stays readable on a phone: it scrolls sideways
    big.classList.toggle("wide", small.naturalWidth > 2 * small.naturalHeight);
    viewer.setAttribute("aria-label", small.alt);
    viewer.showModal();
    viewer.querySelector(".zoom-scroll").scrollTo(0, 0);
  });
});

viewer.addEventListener("click", () => viewer.close()); // anywhere closes it, so does Esc
