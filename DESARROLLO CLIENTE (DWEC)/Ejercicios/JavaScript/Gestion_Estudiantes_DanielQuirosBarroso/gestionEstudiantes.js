// 1. Función constructora del objeto Estudiante
function Estudiante(nombre, edad, calificaciones) {
  this.nombre = nombre; // this: el objeto que se está creando
  this.edad = edad;
  this.calificaciones = calificaciones;
}

// 2. Muestra la información del estudiante en la consola
function mostrarInfoEstudiante(estudiante) {
  console.log("- Nombre: " + estudiante.nombre);
  console.log("- Edad: " + estudiante.edad);
  console.log("- Calificaciones: " + estudiante.calificaciones.join(", "));
}

// 3. Devuelve el promedio de las calificaciones
function calcularPromedio(estudiante) {

  // Si no hay calificaciones devolvemos 0 para no dividir entre 0
  if (estudiante.calificaciones.length === 0) {
    return 0;
  }

  // Con 'reduce' se suma todas las notas y luego dividimos entre el número de notas
  // const: variable que no cambia; .reduce(): acumula el array en un valor
  const suma = estudiante.calificaciones.reduce(function (total, nota) {
    return total + nota;
  }, 0); // 0: es el valor inicial del acumulador (total)

  return suma / estudiante.calificaciones.length;
}

// 4. Añade una nueva calificación al estudiante
function agregarCalificacion(estudiante, nuevaCalificacion) {
  estudiante.calificaciones[estudiante.calificaciones.length] = nuevaCalificacion;
}

// 5. Crear varios estudiantes y probar las funciones
const estudiante1 = new Estudiante("Ana", 20, [7, 8, 9]);
const estudiante2 = new Estudiante("Luis", 22, [5, 6.5, 4]);
const estudiante3 = new Estudiante("Marta", 19, []);

mostrarInfoEstudiante(estudiante1);
console.log("- Promedio de Ana: " + calcularPromedio(estudiante1));
console.log("-----------------------------");
mostrarInfoEstudiante(estudiante2);
console.log("- Promedio de Luis: " + calcularPromedio(estudiante2));
console.log("-----------------------------");
mostrarInfoEstudiante(estudiante3);
console.log("- Promedio de Marta (sin notas): " + calcularPromedio(estudiante3));
console.log("-----------------------------");

// Añadimos calificaciones y volvemos a comprobar
agregarCalificacion(estudiante1, 10);
agregarCalificacion(estudiante2, 7);
agregarCalificacion(estudiante3, 8);
agregarCalificacion(estudiante3, 7);

console.log("AÑADIMOS NOTAS:");

mostrarInfoEstudiante(estudiante1);
console.log("- Nuevo promedio de Ana: " + calcularPromedio(estudiante1));
console.log("-----------------------------");
mostrarInfoEstudiante(estudiante2);
console.log("- Nuevo promedio de Luis: " + calcularPromedio(estudiante2));
console.log("-----------------------------");
mostrarInfoEstudiante(estudiante3);
console.log("- Nuevo promedio de Marta: " + calcularPromedio(estudiante3));
