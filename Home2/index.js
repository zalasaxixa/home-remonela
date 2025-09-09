let nextDom = document.getElementById("next");
let colerousDom = document.querySelector(".colerous");
let listItemDom = document.querySelector(".colerous .list");

nextDom.onclick = function () {
  showSlider("next");
};

let timeRunning = 3000;
let timeAutoNext = 7000;
let runTimeOut;
let runAutoRun = setTimeout(() => {
  nextDom.click();
}, timeAutoNext);

function showSlider(type) {
  let itemSlider = (document = document.querySelectorAll(
    ".colerous  .list .item"
  ));

  if (type === "next") {
    listItemDom.appendChild(itemSlider[0]);
    colerousDom.classList.add("next");
  }

  clearTimeout(runAutoRun);
  runAutoRun = setTimeout(() => {
    nextDom.click();
  }, timeAutoNext);
}
