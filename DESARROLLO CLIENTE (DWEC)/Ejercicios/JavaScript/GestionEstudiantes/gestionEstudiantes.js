// 1. Función constructora del objeto Estudiante
function Estudiante(nombre, edad, calificaciones) { // función constructora: crea objetos Estudiante con new; recibe 3 parámetros
  this.nombre = nombre; // this: el objeto que se está creando; guarda el nombre como propiedad
  this.edad = edad; // this: guarda la edad como propiedad
  this.calificaciones = calificaciones; // this: guarda el array de calificaciones como propiedad
} // fin de la función constructora Estudiante

// 2. Muestra la información del estudiante en la consola
function mostrarInfoEstudiante(estudiante) { // función con un parámetro: el objeto estudiante
  console.log("Nombre: " + estudiante.nombre); // console.log(): imprime en consola; + concatena texto; estudiante.nombre accede a la propiedad
  console.log("Edad: " + estudiante.edad); // console.log(): imprime la edad concatenada con +
  console.log("Calificaciones: " + estudiante.calificaciones.join(", ")); // .join(", "): une los elementos del array en un texto separados por coma
} // fin de la función mostrarInfoEstudiante

// 3. Devuelve el promedio de las calificaciones
function calcularPromedio(estudiante) { // función que recibe un estudiante y devuelve su promedio
  // Si no hay calificaciones devolvemos 0 para no dividir entre 0
  if (estudiante.calificaciones.length === 0) { // if: .length = número de elementos del array; === compara si es 0
    return 0; // return: devuelve 0 y termina la función
  } // fin del if de sin calificaciones
  // reduce suma todas las notas y luego dividimos entre el número de notas
  const suma = estudiante.calificaciones.reduce(function (total, nota) { // const: constante; .reduce(): acumula el array en un valor; total = acumulador, nota = elemento actual
    return total + nota; // devuelve el acumulador más la nota actual
  }, 0); // fin del reduce; 0 es el valor inicial del acumulador
  return suma / estudiante.calificaciones.length; // return: devuelve suma dividida entre .length (número de notas)
} // fin de la función calcularPromedio

// 4. Añade una nueva calificación al estudiante
function agregarCalificacion(estudiante, nuevaCalificacion) { // función con dos parámetros: el estudiante y la nota nueva
  estudiante.calificaciones.push(nuevaCalificacion); // .push(): añade un elemento al final del array (NO VISTO EN APUNTES)
} // fin de la función agregarCalificacion

// 5. Crear varios estudiantes y probar las funciones
const estudiante1 = new Estudiante("Ana", 20, [7, 8, 9]); // const; new: crea un objeto con la función constructora; [7, 8, 9] es un array
const estudiante2 = new Estudiante("Luis", 22, [5, 6.5, 4]); // new Estudiante(...): crea otro objeto con un array de notas
const estudiante3 = new Estudiante("Marta", 19, []); // new Estudiante(...): [] es un array vacío (sin notas)

mostrarInfoEstudiante(estudiante1); // llamada a la función para mostrar los datos de Ana
console.log("Promedio de Ana: " + calcularPromedio(estudiante1)); // console.log(): imprime texto + el resultado de llamar a calcularPromedio

mostrarInfoEstudiante(estudiante2); // llamada a la función para mostrar los datos de Luis
console.log("Promedio de Luis: " + calcularPromedio(estudiante2)); // console.log(): imprime el promedio de Luis

mostrarInfoEstudiante(estudiante3); // llamada a la función para mostrar los datos de Marta
console.log("Promedio de Marta (sin notas): " + calcularPromedio(estudiante3)); // console.log(): imprime el promedio de Marta (0 por no tener notas)

// Añadimos calificaciones y volvemos a comprobar
agregarCalificacion(estudiante1, 10); // llamada a la función: añade la nota 10 a Ana
agregarCalificacion(estudiante3, 8); // llamada a la función: añade la nota 8 a Marta
console.log("Después de añadir notas:"); // console.log(): imprime un texto fijo
mostrarInfoEstudiante(estudiante1); // muestra los datos de Ana actualizados
console.log("Nuevo promedio de Ana: " + calcularPromedio(estudiante1)); // console.log(): imprime el nuevo promedio de Ana
mostrarInfoEstudiante(estudiante3); // muestra los datos de Marta actualizados
console.log("Nuevo promedio de Marta: " + calcularPromedio(estudiante3)); // console.log(): imprime el nuevo promedio de Marta
