function createGrid() {
	const container = document.querySelector(".tiles");

	for (let i = 0; i < 16; i++) {
		for (let j = 0; j < 16; j++) {
			newSquare = document.createElement("div");
			newSquare.classList.add(`square`);
			//newSquare.style.backgroundColor = "grey";
			//newSquare.textContent = "Test";
			container.appendChild(newSquare);
		}
	}
}
createGrid();

let square = document.getElementsByClassName("square");
console.log("test1");
console.log(square.length);
for (let i = 0; i < square.length; i++) {
	square[i].addEventListener("mouseover", (event) => {
		event.target.style.backgroundColor = "blue";
	});
}
