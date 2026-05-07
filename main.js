const container = document.querySelector("#container");
const btn = document.querySelector("#btn");
const resetBtn = document.querySelector("#reset-btn");
let squareSize = 50;
let multiplier = 16;

btn.addEventListener("click", () => {
    let userInput = Number(prompt("How many row's and columns would you like for your new grid?", "e.g. 8"));
    drawGrid(squareSize, userInput);
});

resetBtn.addEventListener("click", () => {
    const boxes = document.querySelectorAll(".box");
    if (boxes) {
        for (let box of boxes) {
            box.style.backgroundColor = "white";
        }
    }
});

function drawGrid(squareSize, multiplier) {
    container.style.width = `${squareSize * multiplier}px`;
    container.style.height = `${squareSize * multiplier}px`;

    for (row = 0; row < multiplier; row++) {
        for (col = 0; col < multiplier; col++) {
            const newDiv = document.createElement("div");
            newDiv.classList.add("box");
            newDiv.setAttribute(
                "style",
                `width: ${squareSize}px; height: ${squareSize}px; border: 1px solid;`
            )
            container.appendChild(newDiv);

            newDiv.addEventListener("mouseenter", (e) => {
                e.target.style.backgroundColor = "red";
            })
        }
    }
}