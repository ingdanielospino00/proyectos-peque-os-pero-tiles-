
const pantalla = document.getElementById("pantalla");
const contenedor = document.getElementById("contenedor");

let operacion = "";


function calcularOperacion(exp) {
    let numeros = exp.split(/[\+\-\*\/]/).map(Number);
    let operadores = exp.match(/[\+\-\*\/]/g);

    if (!operadores) return exp;

    let resultado = numeros[0];

    for (let i = 0; i < operadores.length; i++) {
        let op = operadores[i];
        let num = numeros[i + 1];

        if (op === "+") resultado += num;
        if (op === "-") resultado -= num;
        if (op === "*") resultado *= num;
        if (op === "/") {
            if (num === 0) return "Error";
            resultado /= num;
        }
    }

    return resultado;
}


contenedor.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;

    const valor = e.target.textContent;
    const operadores = ["+", "-", "*", "/"];
    const ultimo = operacion.slice(-1);


    if (valor === "C") {
        operacion = "";
        pantalla.value = "0";
        return;
    }

    if (valor === "=") {
        if (operacion === "" || operadores.includes(ultimo)) {
            pantalla.value = "Error";
            operacion = "";
            return;
        }

        let resultado = calcularOperacion(operacion);
        pantalla.value = resultado;
        operacion = resultado.toString();
        return;
    }


    if (operadores.includes(valor) && operadores.includes(ultimo)) {
        return;
    }


    operacion += valor;
    pantalla.value = operacion;
});

