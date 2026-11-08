console.log('EX1- PARÂMETROS REST');
// console.log('PARÂMETROS REST')
function somar(...parcelas) {
  return parcelas.reduce((acc, item) => acc + item, 0);
}

console.log(somar(10, 5, 28, 35));
console.log(somar(10, 8));

console.log('EXEMPLO 2 - Mesclando REST + reduce + template string');
// EXEMPLO 2 - console.log('Mesclando REST + reduce + template string');
function resultadoMédia(nome, sobrenome, ...notas) {
  return `O aluno ${nome} ${sobrenome} teve a nota ${notas.reduce((acc, item) => acc + item, 0) / 3}`;
}
console.log(resultadoMédia('Jean', 'Hark', 8, 9, 10));

function somarManual(a, b, c, d) {
  return a + b + c + d;
}
