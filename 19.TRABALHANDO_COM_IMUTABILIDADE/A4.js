// ORIGINAL - OBJETO COMPLEXO
const empresa = {
  cidade: 'SP',
  funcionarios: 300,
  equipe: {
    nome: 'Jean', //2º NÍVEL OBJETO
    idade: 39,
  },
};

console.log(typeof empresa.equipe);

// CÓPIA SIMPLES  ==>REFERÊNCIA
const copia = empresa; //SE MUDAR CÓPIA ==> MUDA ORIGINAL
console.log(copia);

// ALTERANDO CÓPIA
copia.cidade = 'RJ';
console.log(empresa);
console.log(copia);

//CÓPIA COM SPREAD OPERATOR =+>COPIA 1º NÍVEL // REFERÊNCAI 2º NÍVEL
const empresa2 = {
  cidade: 'SP', //              1º NÍVEL
  funcionarios: 300,
  equipe: {
    nome: 'Jean', //                2º NÍVEL OBJETO
    idade: 39,
  },
};

const copia2 = { ...empresa2 }; //SPREAD OPERATOR ==> ALTERAÇÃO 1º NÍVEL  ==> N/ MUDA ORIGINAL
console.log(copia2);

copia2.cidade = 'RJ'; //           ALTERAÇÃO DA CÓPIA 1º NIVEL             ==> N/ MUDA ORIGINAL
console.log(copia2.cidade);
console.log(empresa2.cidade);

copia2.equipe.idade = 38; //       ALTERAÇÃO DA CÓPIA 2º NIVEL             ==> MUDA ORIGINAL!!!!
console.log(copia2.equipe.idade);
console.log(empresa2.equipe.idade);

//DEEP COPY   ==>JSON  ==>CÓPIA
const copiaProfunda = JSON.parse(JSON.stringify(empresa2)); // CRIA NOVA CÓPIA não é referência
copiaProfunda.equipe.idade = 52;
console.log(empresa2);
console.log(copiaProfunda);
