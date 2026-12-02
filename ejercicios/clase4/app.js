/* import { productos } from "./data/productos";

for (let index = 0; index < productos.length; index++) {
    console.log(productos[i]);
}
 */
function saluda(nombre) {
    console.log(` Hola ${nombre}`);
}

let nombre = "Santiago"
saluda(nombre)

function sumar(a, b) {
    console.log("hola");
    return a + b;
    console.log("adios");
}

let resultado = sumar(4, 5);
console.log(resultado);

// Crear una funcion, que reciba un parametro
// he imprima la tabla de multiplicar de ese numero



function imprimir(numero) {
    if(typeof(numero)==="String"){
        console.log("No ingresaste un numero");
        return;
    }
    for (let index = 1; index < 11; index++) {
        console.log(`${numero} * ${index} = ${numero * index}`);
    }
}

let numero = prompt("Dame un numero: ")
imprimir(numero)