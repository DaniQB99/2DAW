// Funcion con {}, usando function
function numeroMayor(a, b) {
  if (a > b) {
    return a;
  } else  {
    return b;
  }
}

console.log(numeroMayor(5, 10));
console.log(numeroMayor(20, 4));


// Funcion sin {}, usando arrow function
let resta = (a, b) => a - b;
console.log(resta(5, 10));

