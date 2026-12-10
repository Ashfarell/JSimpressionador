//Usando 1. CommonJS

function somar(a, b) {
  return a + b;
}
console.log(somar(5, 10));

module.exports = somar;    //Exportando com CommonJS
