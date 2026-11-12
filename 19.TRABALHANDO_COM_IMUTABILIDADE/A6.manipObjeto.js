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

//CÓPIA SIMPLES
const { ...copia } = empresa;
copia.nome = 'fiat';
console.log(empresa);

//CÓPIA ADD PROPRIEDADE (apenas cópia)
const updateEmpresa = { ...empresa, sede: 'sampa' }; //apenas add na CÓPIA
console.log(empresa);
console.log(updateEmpresa);

//REVENDO PROPRIEDADE  (apenas cópia)
const { ano, ...empresaSemAno } = updateEmpresa; //prop a remover antes da “,’
console.log(empresaSemAno);
console.log(updateEmpresa);

empresaSemAno.cidade = 'rj';
console.log(empresaSemAno);

console.log(updateEmpresa);

//ATUALIZAR PROPRIEDADE  (apenas cópia)
const updadeCompanyName = { ...empresa, nome: 'Crhis' };
console.log(updadeCompanyName);
console.log(empresa);

//exemplo 2
const equipe = {
  nome: 'team6',
  tamanho: 12,
  pais: 'US',
};
console.log(equipe);

//REVENDO PROPRIEDADE  (apenas cópia)
const { pais, ...removePropEquip } = equipe;
console.log(equipe);
console.log(removePropEquip);

const updateNomeEquipe = { ...equipe, nome: 'sealTeamSix' };
console.log(equipe);
console.log(updateNomeEquipe);

const produto = {
  nome: 'tenis',
  preco: 200,
  estoque: 50,
};
//CRIANDO CÓPIA + MODIFICANDO PRODUTO COM ASSIGN
const modifProdutoAssign = Object.assign({}, produto, {
  nome: 'calca', //                             {} ⇒cria objeto vazio
  nota: 10, //                  NOVA PROPRIEDADE
});
console.log('Cópia com assign', modifProdutoAssign);
console.log('Produto original', produto);
