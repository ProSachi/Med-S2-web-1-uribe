/* const miarray = [1, 2, 3, 4, 5];
for (let i = 0; i < miarray.length; i++) {
    console.log(miarray[i]);
}

for (const e of miarray) {
    console.log(e);
}

const objeto = {
    clave: "valor",
    clave2: [1, 2, 3, 4, 5],
    clave3: 2,
    clave4: {
        clave: "valor",
        clave2: [1, 2, 3, 4, 5],
        clave3: 2,
        clave4: 2,
    },
} */

/* const doomsday = [
{nombre:"Victor Von Doom", poder:"Hechicero"},
{nombre:"bruja escarlata", poder:"Hechicera"},
{nombre:"Thor", poder:"Dios trueno"}
];

for (const key in doomsday) {
    console.log(doomsday[key]); 
} */


/* const miarray = [1, 2, 3, 4, 5];

const otro = miarray.map() */

/* alert("Tabla de multiplicar, indica el numero del que desee conocer la tabla de multiplicar")
let numero = prompt("Introduce un número: ")
for (let index = 1; index < 11; index++) {
    console.log(`${numero} * ${index} = ${index * numero}`);
} */

let numero = prompt("Introduce un número: ")
const miarray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
miarray.forEach(element => {
    console.log(`${numero} * ${element} = ${element * numero}`);
});
