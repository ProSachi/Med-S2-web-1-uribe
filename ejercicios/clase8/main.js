
/* const numeros = [1, 2, 3];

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

console.log(usuario.nombre);

const {nombre, edad, esEstudiante} = usuario

console.log(nombre);
console.log(edad);
console.log(esEstudiante);


const { nombre: nombreCompleto, edad: edadUsuario } = usuario;
console.log(nombreCompleto); 

const { direccion, email = 'notiene@notiene.com' } = usuario;
console.log(tema); // 'oscuro' (porque no existe en el objeto) */


/* const misCalificaciones = [10, 9, 8, 7];

const [pepe, mango] = misCalificaciones
const [, , smith] = misCalificaciones

console.log(pepe);
console.log(mango);
console.log(smith);

 */

/* const usuario = {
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

let laClave = "64" */


/* console.log(usuario.cursos); */
/* console.log(usuario[laClave]); */

/* const mockUsuarios = ["Ana", "Carlos"];

const nuevosUsuarios = [...mockUsuarios, "Beatriz"];

console.log(mockUsuarios); // ["Ana", "Carlos"] (Intacto)
console.log(nuevosUsuarios); // ["Ana", "Carlos", "Beatriz"] (Nuevo estado)
 */

/* const insumos = [
  { codigo: "INS-1", nombre: "Leche entera", cantidad: 12, activo: true },
  { codigo: "INS-2", nombre: "Azúcar refinada", cantidad: 0, activo: true },
  { codigo: "INS-3", nombre: "Canela en rama", cantidad: 6, activo: false }
];


const insumosActivos = insumos.filter(insumo => insumo.activo);
const insumosStock = insumosActivos.filter(insumoActivo => insumoActivo.cantidad > 0)
console.log(insumosStock);
const insumosAgotados = insumos.filter(insumo => insumo.cantidad === 0)
console.log(insumosAgotados); */

/* const peliculasAPI = [
    { id: 1, titulo: "Interstellar", genero: "Sci-Fi", rating: 8.6 },
    { id: 2, titulo: "Son como niños", genero: "Comedia", rating: 5.9 },
    { id: 3, titulo: "Inception", genero: "Sci-Fi", rating: 8.8 }
];
//Cuales son las peliculas top puntaje por encima de "8"

const pelisTop = peliculasAPI.filter(peliTop => peliTop.rating > 8);
console.log(pelisTop);

const [primero, segundo ] = pelisTop
console.log(primero);


const {titulo, genero} = primero
console.log(titulo);
console.log(genero); */

/* 

*/

const listaTareas = [
    { id: 1, texto: "Aprender HTML", completada: true },
    { id: 2, texto: "Aprender CSS", completada: true },
    { id: 3, texto: "Dominar React", completada: false }
];

const arreglo = [...listaTareas];

console.log(listaTareas);
console.log(arreglo);

arreglo.push({ id: 4, texto: "Estudiar APIs", completada: false });

console.log(listaTareas);
console.log(arreglo);