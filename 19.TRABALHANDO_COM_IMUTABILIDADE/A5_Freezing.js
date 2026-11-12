// SHALLOW FREEZE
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

Object.freeze(empresa); //              CONGELA 1º NÍVEL OBJETO
empresa.nome = 'fiat'; //                ALTERAÇÃO 1º NÍVEL ==>SEM ALTERAÇÃO
console.log('Objeto congelado, ', empresa);
empresa.specs.area = 'car'; //           ALTERAÇÃO 2º NÍVEL ==> ALTERA!!!
console.log('Objeto congelado, ', empresa);

empresa.cidade = 'RJ';
console.log('Objeto congelado, ', empresa);

//DEEEP FREEZING            ==>FEITO COM FUNÇÃO
