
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

const mockUsuarios = ["Ana", "Carlos"];

const nuevosUsuarios = [...mockUsuarios, "Beatriz"];

console.log(mockUsuarios); // ["Ana", "Carlos"] (Intacto)
console.log(nuevosUsuarios); // ["Ana", "Carlos", "Beatriz"] (Nuevo estado)
