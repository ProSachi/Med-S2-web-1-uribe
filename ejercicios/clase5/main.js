/*const USUARIO_CARPINTERIA = "SantiagoMadera";
const CONSTRASENA_CARPINTERIA = "Santi12345";

 Tambien se puede hacer con un objeto

const CREDENCIALES = {
    usuario :"SantiagoMadera",
    CONSTRASENA_CARPINTERIA :"Santi12345"
} 
    
function validacion() {
    let usuarioIngresado = prompt("Escribe tu usuario");
    let contrasenaIngresado = prompt("Escribe tu contraseña");

    console.log(usuarioIngresado);
    console.log(contrasenaIngresado);

    let respuesta = inicioCarpiteria(usuarioIngresado, contrasenaIngresado)
    return respuesta;
}
validacion()

function inicioCarpiteria(usuarioIngresado, contrasenaIngresado) {
    if (usuarioIngresado === USUARIO_CARPINTERIA && contrasenaIngresado === CONSTRASENA_CARPINTERIA) {
        console.log("Bienvenido al Sistema");
        return true;
    } else {
        console.log("Acceso Denegado");
        return false;
    }
}

for (let index = 0; index < 3; index++) {
    let respuesta = validacion()
    if (respuesta) {
        console.log("Saliendo del ciclo");
        break;
    }
    console.log("En el ciclo");
}

 */


/* function sumas(a, b) {
    console.log(a + b);
} */

/* 
const sumar = (a, b) => {
    console.log(a + b);
}

const sumar2 = function (a, b) {
    console.log(a + b);
}


sumas(a, b)




miBoton.addEventListener("click", (a, b) => a + b);


miBoton2.addEventListener("click", (a, b) => {
    console.log(a + b);
});

miBoton3.addEventListener("click", function (a, b) {
    console.log(a + b);
});


miBoton3.addEventListener("click", inicioCarpiteria(usuarioIngresado, contrasenaIngresado));


function inicioCarpiteria(usuarioIngresado, contrasenaIngresado) {
    if (usuarioIngresado === USUARIO_CARPINTERIA && contrasenaIngresado === CONSTRASENA_CARPINTERIA) {
        console.log("Bienvenido al Sistema");
        return true;
    } else {
        console.log("Acceso Denegado");
        return false;
    }
}

//Modificar a una funcion flecha
function multiplicar(a, b) {
    return (a, b);
}
 */

function ejecutarCalculo(num1, num2, funcionOperacion) {

    console.log("Ejecutando un cálculo...");

    const resultado = funcionOperacion(num1, num2);

    return resultado;
}
/* const sumar = (a, b) => a + b; */

let resultadoSuma = ejecutarCalculo(20, 10, sumar);
console.log(resultadoSuma); // Output: 30


function sumar(a, b){
    return a + b;
}




