function esPar(numero) {
    if (numero % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

let esPar2 = (numero) => numero % 2 === 0;

console.log(esPar(4));
console.log(esPar(7));
console.log(esPar(20));
console.log(esPar(15));
