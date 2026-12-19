function revertir (cadena) {
  return cadena.split("").reverse().join("");

  // Esta función toma una cadena como entrada
  // .split("") la divide en un array de caracteres
  // .reverse() invierte el orden de los caracteres
  // .join("") une los caracteres de nuevo en una cadena
}

console.log(revertir("Hola mundo"));
