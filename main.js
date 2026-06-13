let n1 = "0";
let n2 = null;
let op = "";
let nuevoInicio = true;

function actualizarPantalla() {
    document.getElementById("pantalla").innerText = n1;
}

function agregarNumero(num) {
    if (num === "." && n1.includes(".")) {
        return;
    }

    if (nuevoInicio || n1 === "0") {
        n1 = num === "." ? "0." : num;
        nuevoInicio = false;
    } else {
        n1 += num;
    }

    actualizarPantalla();
}

function agregarOperacion(operador) {
    if (operador === "%") {
        n1 = String(parseFloat(n1) / 100);
        actualizarPantalla();
        return;
    }

    if (op && !nuevoInicio) {
        calcular();
    }

    n2 = parseFloat(n1);
    op = operador;
    n1 = "0";
    nuevoInicio = true;
}

function calcular() {
    if (n2 === null || op === "") {
        return;
    }

    const numeroActual = parseFloat(n1);
    let resultado;

    switch (op) {
        case '+':
            resultado = n2 + numeroActual;
            break;
        case '-':
            resultado = n2 - numeroActual;
            break;
        case '*':
            resultado = n2 * numeroActual;
            break;
        case '/':
            resultado = numeroActual === 0 ? "Error" : n2 / numeroActual;
            break;
        case '%':
            resultado = n2 % numeroActual;
            break;
        default:
            resultado = numeroActual;
    }

    n1 = String(resultado);
    n2 = null;
    op = "";
    nuevoInicio = true;

    actualizarPantalla();
}

function borrar() {
    if (n1.length > 1) {
        n1 = n1.slice(0, -1);
    } else {
        n1 = "0";
    }

    actualizarPantalla();
}

function limpiar() {
    n1 = "0";
    n2 = null;
    op = "";
    nuevoInicio = true;
    actualizarPantalla();
}

window.addEventListener("DOMContentLoaded", actualizarPantalla);

