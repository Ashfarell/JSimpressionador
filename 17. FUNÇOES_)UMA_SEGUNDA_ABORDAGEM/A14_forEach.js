// Sintaxe array.forEach((elemento) => {instrução})
// Sintaxe array.forEach((elemento, index, array) => {instrução})

const alunos = [
  { nome: 'Alice', nota: 8 },
  { nome: 'Bob', nota: 9.5 },
  { nome: 'Charlie', nota: 8.8 },
  { nome: 'David', nota: 7.5 },
  { nome: 'Evelyn', nota: 9 },
];

//Primeiro Loop encontrar a maior nota

let maior = 0;
alunos.forEach((lista) => {
  if (maior >= lista.nota) {
    maior = maior;
  } else {
    maior = lista.nota;
  }
});
console.log(maior);
