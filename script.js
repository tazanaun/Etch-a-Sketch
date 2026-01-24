function createGrid(numOfSquares = 16) {
	const container = document.querySelector(".tiles");
	container.innerHTML = "";
	for (let i = 0; i < numOfSquares; i++) {
		for (let j = 0; j < numOfSquares; j++) {
			newSquare = document.createElement("div");
			newSquare.classList.add(`square`);
			newSquare.style.width = `${100 / numOfSquares}%`;
			container.appendChild(newSquare);
		}
	}
	colorSquare();
}
createGrid();

function colorSquare() {
	let square = document.getElementsByClassName("square");
	for (let i = 0; i < square.length; i++) {
		square[i].addEventListener("mouseover", (event) => {
			let red = getRandomColorValue();
			let blue = getRandomColorValue();
			let green = getRandomColorValue();
			event.target.style.backgroundColor = `rgb(${red},${blue},${green})`;
		});
	}
}

function getRandomColorValue() {
	return Math.floor(Math.random() * 256);
}

let btn = document.querySelector("button");
btn.addEventListener("click", () => {
	let numOfSquares = 0;
	while (numOfSquares < 1 || numOfSquares > 100)
		numOfSquares = +prompt(
			"Enter the number Squares between and including 1 and 100",
		);
	createGrid(numOfSquares);
});
