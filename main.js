const container = document.querySelector("#container");
const btn = document.querySelector("#btn");
const divs = document.querySelectorAll(".box")
let squareSize = 50;
let multiplier = 16;

btn.addEventListener("click", () => {
    let userInput = Number(prompt("How many row's and columns would you like for your new grid?", "e.g. 8"));
    drawGrid(squareSize, userInput);
})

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
                console.log(e.target.style.backgroundColor = "red");
            })
        }
    }
}