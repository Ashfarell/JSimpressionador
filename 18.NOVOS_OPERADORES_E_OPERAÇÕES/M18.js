const pessoa = {
  nome: 'Jean',
  idade: 38,
  cidade: 'SP',
  mae: {
    nome: 'Ester', //Novo objeto
    idade: 61,
    cidade: 'tre',
    estado: ' x ',
  },
};

// console.log(pessoa.mae.nome);

if (pessoa.mae.estado) {
  console.log(pessoa.mae.estado);
} else {
  console.log(pessoa.mae.nome);
}

if (pessoa.mae && pessoa.mae && pessoa.mae.nome) {
  console.log(pessoa.mae.nome);
} else {
  console.log('Não existe');
}

console.log(' A2 - Encadeamento Opcional - Optional Chaining');
// A2 - Encadeamento Opcional - Optional Chaining
console.log(pessoa?.mae?.nome); //Optional Chaining

// A3  Operador de Coalescência Nul
console.log('A3 - Operador de Coalescência Nul');
const numeroOperadores = null;

const participantes = numeroOperadores ? numeroOperadores : 0; //ternario  ==>Verifica se valor é null ou undefined
console.log(participantes);

const numeroOperadores1 = 20;

const participantes1 = numeroOperadores1 ?? 0; //Operador de Coalescência Nula - Verifica se valor é null ou undefined
console.log(participantes1);

// 4. Parâmetros Rest
