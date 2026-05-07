const container = document.querySelector("#container");

for (row = 0; row < 16; row++) {
    for (col = 0; col < 16; col++) {
        const newDiv = document.createElement("div");
        newDiv.classList.add("box");
        container.appendChild(newDiv);

        newDiv.addEventListener("mouseenter", (e) => {
            console.log(e.target.style.backgroundColor = "red");
        })
    }
}