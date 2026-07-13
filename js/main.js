// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
  }
};
// menu end

// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.pageYOffset >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}

window.onscroll = function () {
  scrollFunc();
};
// scroll end
// faq start
const faqContents = document.querySelectorAll(".faqContent");

faqContents.forEach((faqContent) => {
  const items = faqContent.querySelectorAll(".faqItem");

  items.forEach((item) => {
    const head = item.querySelector(".faqItem__head");
    const body = item.querySelector(".faqItem__body");

    head.addEventListener("click", () => {
      const isActive = head.classList.contains("active");

      items.forEach((faqItem) => {
        faqItem
          .querySelector(".faqItem__head")
          .classList.remove("active");

        faqItem
          .querySelector(".faqItem__body")
          .classList.remove("active");
      });

      if (!isActive) {
        head.classList.add("active");
        body.classList.add("active");
      }
    });
  });
});
// faq end
