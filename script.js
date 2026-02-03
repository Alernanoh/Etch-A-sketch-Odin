let userInput;

console.log(userInput);
const container = document.querySelector(".container");
const topButton = document.createElement("button");
topButton.textContent = "New Grid";
topButton.classList.add("button");
const input = document.createElement('input');
input.type = 'number';
input.id = 'grid-input'
input.min = '1';
input.max = '100';
const controls = document.createElement('div');
controls.className = 'controls';
controls.append(topButton, input);

document.body.append(controls, container);

for (let i = 0; i < 256; i++) {
    const div = document.createElement("div");
    div.textContent = i + 1;
    div.classList.add("item");
    container.appendChild(div);
}
mouseHover();


topButton.addEventListener('click', () => {
    userInput = parseInt(document.getElementById('grid-input').value);
    if (isNaN(userInput) || userInput <1 || userInput > 100){
        alert('Please enter a number between 1 and 100');
        return;
    }

    console.log('Creating ' + userInput + 'x' + userInput + ' grid');

    container.innerHTML = '';
    const containerWidth = 900;
    const cellSize = containerWidth / userInput;

    container.style.gridTemplateColumns = `repeat(${userInput}, ${cellSize})`;
    container.style.gridTemplateRows = `repeat(${userInput}, ${cellSize})`;

    const gridSize = userInput*userInput;
    for (let i = 0; i < gridSize; i++) {
        const div2 = document.createElement("div");
        div2.textContent = i + 1;
        div2.classList.add("item");

        div2.style.width = `${cellSize}px`;
        div2.style.height = `${cellSize}px`;
        div2.style.fontSize = `${Math.max(8, cellSize/3)}px`;

        container.appendChild(div2);
    }
    mouseHover();

})

function mouseHover(){
const cells = document.querySelectorAll('.item');
cells.forEach(cell => {
    cell.addEventListener('mouseenter', ()=> {
        cell.style.backgroundColor = 'green';
    });
});
};
