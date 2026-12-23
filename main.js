const shareButton = document.querySelector("#shareButton");
const footer = document.querySelector(".article-footer");

shareButton.addEventListener("click", (e) => {
    footer.classList.toggle("active");
    shareButton.setAttribute("aria-expanded", (shareButton.getAttribute("aria-expanded") !== "true").toString());
    wq
})