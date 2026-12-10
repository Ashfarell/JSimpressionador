// //       A) VERSÃO COMMON JS
// function somar(a, b) {
//   return a + b;
// }

// function subtrair(a, b) {
//   return a - b;
// }

// function multiplicar(a, b) {
//   return a * b;
// }

// module.exports = { somar, subtrair };

// if (process.env.NODE_ENV === 'development') {
//   module.exports.multiplicar = multiplicar;
// }

//                B) VERSÃO ES MODULES
// function somar(a, b) {
//   return a + b;
// }

// function subtrair(a, b) {
//   return a - b;
// }

// function multiplicar(a, b) {
//   return a * b;
// }

// const math = { somar, subtrair }; //OBJETO que tem como PROPRIEDADE as FUNÇÕES

// if (process.env.NODE_ENV === 'development') {
//   math.multiplicar = multiplicar;
// }

// export { math };

//EX3
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}
