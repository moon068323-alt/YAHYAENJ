console.log("JS is working");


const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", e => {
    const span = document.createElement("span");

    span.style.left = e.offsetX + "px";
    span.style.top = e.offsetY + "px";

    btn.appendChild(span);

    setTimeout(() => {
      span.remove();
    }, 600);
  });
});
