//                  TIPOS DENTRO DO OBJETO
const empresa = {
  //                empresa = OBJECT
  nome: 'gm', //    nome = STRING
  cidade: 'SP',
  ano: 2008,
  specs: {
    //              SPECS = OBJECT
    area: 'auto',
    fat: 45,
  },
};

// console.log(typeof empresa);
// console.log(typeof empresa.nome);
// console.log(typeof empresa.specs);
// console.log(typeof empresa.specs.area);

//                  I) SHALLOW COPY
//                  1. COPIA SIMPLES ==>ALTERA ORIGNAL
const copia = empresa;
copia.nome = 'voks';
console.log(empresa);
console.log(copia);

//                  2.A) SPREAD OPERATOR ==>N// ALTERA ORIGINAL NO 1 NÍVEL
const copia2 = { ...empresa };
copia2.nome = 'ford';
console.log(copia2);
console.log(empresa);

//                  2. B) SPREAD OPERATOR ==> ALTERA 2º NÍVEL!!!!
copia2.specs.area = 'car';
console.log(copia2);
console.log(empresa);

//                  II) DEEP COPY
//                  3. JSON
copiaProfunda = JSON.parse(JSON.stringify(empresa));

copiaProfunda.nome = 'fiat'; //                        N/ ALTERA 1º NÍVEL
console.log(empresa);
console.log('Cópia profunda: ', copiaProfunda);

copiaProfunda.specs.fat = 100; //                        N/ ALTERA 2º NÍVEL
console.log(empresa);
console.log('Cópia profunda: ', copiaProfunda);
