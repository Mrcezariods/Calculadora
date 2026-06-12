const display = document.getElementById("display");
function tela(digito) {
    display.value += digito;
}
function ce() {
    display.value = display.value.substr(0, display.value.length - 1)
}
function ac() {
    display.value = display.value.substr(0, display.length - 1)
}
function resultado() {
    display.value = eval(display.value)
}