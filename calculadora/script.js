

const display = document.getElementById("display");

function Adicionar(valor) {
    display.value += valor;
}

function Limpar () {
    display.value ="";
}

function Apagar() {
    display.value = display.value.slice(0, -1)
}

function Calcular () {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Erro"
    }
}