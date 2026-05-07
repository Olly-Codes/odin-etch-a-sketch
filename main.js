const container = document.querySelector("#container");
const squareSize = 50;
const multiplier = 16;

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