let fontSize = 16;

function tuto() {
    const container = document.getElementById('container');
    fontSize = fontSize + 1;
    container.style.fontSize = fontSize + 'px';
    const fontSizeDisplay = document.getElementById('fontSizeDisplay');
    fontSizeDisplay.innerText = fontSize;

}
function changeColor() {
    const colorPicker = document.getElementById('colorPicker');
    const color = colorPicker.value;
    console.log("Couleur = " + color);
    const titres = document.querySelectorAll('h1');
    for (const t of titres) {
        t.style.color = color;
    }
    const colorDisplay = document.getElementById('colorDisplay');
    if (colorDisplay) {
        colorDisplay.innerText = color;
    }
}
