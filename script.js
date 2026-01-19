const slider = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

function debounce(fn, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(fn, delay);
  };
}


function resizeImage () {
    image.style.width = slider.value + "px";
}


const debouncedResize = debounce(resizeImage, 200);


slider.addEventListener("input", debouncedResize);