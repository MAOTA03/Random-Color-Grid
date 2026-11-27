const container = document.querySelector("#container");

function random(number) {
    let randomNumber = Math.random() * number;
    return Math.floor(randomNumber);
}
function bgColor() {
    const randomColor = `rgb(${random(255)}, ${random(255)}, ${random(255)})`;
    return randomColor;
}
function handleEvent(event) {
    if(event.target.classList.contains("box")) {
        event.target.style.background = bgColor();
    }
}
container.addEventListener("click", handleEvent);