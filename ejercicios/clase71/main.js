/* const canciones = ["Ultima fiesta", "Dias Iguales", "Tengo Miedo"]
//                      0               1               2

for (let index = 0; index < canciones.length; index++) {
    console.log(canciones[index]);    
}

canciones.forEach(cancion => {
    console.log(cancion);
});

let productos = [
    {
        id: "1",
        img: "url",
        price: 5000
    },
    {
        id: "2",
        img: "url",
        price: 10000
    }

]



 */

/* const numeros = [1, 2, 3]; */

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
//Crear un nuevo arreglo con los 
// valores pares
const numerosDobles = numeros.map(numero => {
    if (numero % 2 === 0) {
        return numero
    }
})

const numerosDivisible = numeros.filter(numero => numero % 2 === 0 )
/* const numerosDobles = numeros.map(numero => {
    return numero * 2;
}) */
/* console.log(numerosDobles);
console.log(numerosDivisible); */


const usuario = {
    nombre: 'Carlos Rodriguez',
    edad: 32,
    esEstudiante: false,
    cursos: ['HTML', 'CSS', 'JavaScript'],
    direccion: {
        calle: 'Av. Siempre Viva',
        numero: 123
    },
    saludar: function() {
        console.log('¡Hola mundo!');
    }
};

console.log(usuario.cursos[0]);
console.log(usuario["nombre"]);



