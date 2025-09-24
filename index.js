const toggleBtn = document.querySelector('span.toggle');
const toggleElem = document.getElementById("web-menu");

toggleBtn.addEventListener("click", () => {
    toggleElem.classList.toggle('mobile-menu');
});
    