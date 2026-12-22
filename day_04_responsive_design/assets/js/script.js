// setTimeout(() => {
//   alert("hello website loaded");
// }, 2000);

const navigation = document.querySelector("#navigation");
const header = document.querySelector(".header");
const navbar = document.querySelector(".nav-bar");
const navbarLines = document.querySelectorAll(".nav-bar-lines");
let subHead = document.querySelector("#sub-head-text");
const typeHeadArr = ["Visual", "Creativity", "Communication"];

// console.log(navbar);

navbar.addEventListener("click", (e) => {
  header.style.overflow = "revert";
  navbar.classList.toggle("active");
  navigation.classList.toggle("active");
});
let index = 0;

function typeHeading() {
  if (index >= typeHeadArr.length) {
    index = 0;
  }

  let getWord = typeHeadArr[index];
  let charIndex = 0;

  subHead.textContent = "";

  const internalInterval = setInterval(() => {
    if (charIndex >= getWord.length) {
      clearInterval(internalInterval);
      setTimeout(() => {
        reverseHeading();
      }, 1000);
    } else {
      subHead.textContent += getWord[charIndex];
      console.log(getWord[charIndex], charIndex, getWord.length);
      charIndex++;
    }
  }, 200);
}

function reverseHeading() {
  let charIndex = typeHeadArr[index].length;
  let getWord = typeHeadArr[index];
  const removeSetInterval = setInterval(() => {
    if (charIndex <= 0) {
      clearInterval(removeSetInterval);
      setTimeout(() => {
        index++;
        typeHeading();
      }, 1000);
    } else {
      subHead.textContent = getWord.slice(0, charIndex - 1);
      charIndex--;
    }
  }, 200);
}

document.addEventListener("DOMContentLoaded", () => {
  typeHeading();
});
