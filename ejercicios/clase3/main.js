(() => {
  console.log("=== Validación de edades por ronda ===");

  const estudiantes = [];

  while (true) {
    const nombre = prompt("Ingresá el nombre del estudiante (o Cancelar para terminar):");
    if (nombre === null) {
      break;
    }

    if (nombre.trim() === "") {
      console.warn("Nombre inválido. Intentá nuevamente.");
      continue;
    }

    const edadTexto = prompt(`Ingresá la edad de ${nombre}:`);
    if (edadTexto === null) {
      console.warn("Registro cancelado para este estudiante.");
      continue;
    }

    const edad = Number(edadTexto);
    if (!Number.isInteger(edad) || edad < 0) {
      console.error(`Edad inválida para ${nombre}. Debe ser un número entero mayor o igual a 0.`);
      continue;
    }

    const estado = edad >= 18 ? "Mayor de edad" : "Menor de edad";
    estudiantes.push({ nombre: nombre.trim(), edad, estado });
    console.log(`${nombre.trim()} (${edad} años): ${estado}`);
  }

  if (estudiantes.length === 0) {
    console.log("No se registraron estudiantes en esta ronda.");
    return;
  }

  const mayores = estudiantes.filter((e) => e.edad >= 18).length;
  const menores = estudiantes.length - mayores;

  console.log("=== Resumen de la ronda ===");
  console.table(estudiantes);
  console.log(`Total: ${estudiantes.length}`);
  console.log(`Mayores de edad: ${mayores}`);
  console.log(`Menores de edad: ${menores}`);
})();