// Exercício 1: Você está desenvolvendo uma aplicação que exibe informações de clientes. Cada
// cliente pode ter uma lista de endereços, e você precisa extrair as cidades de todos os
// endereços. Use encadeamento opcional, operador de coalescência nula e os métodos map e
// filter para criar uma lista com as cidades
const clientes = [
  {
    nome: 'Ana',
    enderecos: [
      { cidade: 'São Paulo' },
      {
        cidade: 'Campinas',
      },
    ],
  },
  { nome: 'Pedro', enderecos: [{ cidade: 'Rio de Janeiro' }] },
  { nome: 'Maria', enderecos: [] },
];

const filtrar = clientes.filter((p) => p.enderecos).map((p) => p.enderecos);
console.log(filtrar[0][0].cidade);
console.log(
  'EX1 A)solução com MAP + FILTER + FUNÇÃO/FOR-----------------------------------------------------------------------------------------------------------'
);

// ('EX1 A)solução com MAP + FILTER + FUNÇÃO/FOR-----------------------------------------------------------------------------------------------------------');

const test2 = filtrar.map((p) => p);
// console.log(test2);

function percorrer(lista) {
  let novoArray = [];
  for (let i = 0; i < lista.length; i++) {
    for (let j = 0; j < lista.length; j++) {
      if (lista[i][j] !== undefined) {
        novoArray.push(lista[i][j].cidade);
      }
    }
  }
  return novoArray;
}
console.log(percorrer(filtrar));

console.log(
  'EX1 B)solução com MAP + FILTER + encadeamento opcional + operador de coalescência  --MAP DENTRO DE MAP-----------------------------------------------------------------------------------------------------------'
);
//   'EX1 B)solução com MAP + FILTER + encadeamento opcional + operador de coalescência  --MAP DENTRO DE MAP-----------------------------------------------------------------------------------------------------------'
// );

const filtrar2 = clientes
  .filter((p) => p.enderecos)
  .map((p) =>
    p.enderecos?.map((endereco) => {
      return endereco.cidade ?? 'sem endereço';
    })
  );
console.log(filtrar2);

console.log('FIM EX1-----------------------------------------------------------------------------');
// Exercício 2: Você está desenvolvendo uma aplicação para filtrar produtos em estoque com
// base na disponibilidade. Alguns produtos podem não ter um valor definido para a quantidade em estoque.
// Use o operador de coalescência nula e o método filter para obter uma lista de produtos com quantidade em estoque maior que 0
const produtos = [
  { nome: 'Camiseta', quantidade: 10 },
  { nome: 'Calça', quantidade: null },
  { nome: 'Tênis', quantidade: 5 },
  { nome: 'Jaqueta', quantidade: 0 },
];

console.log('EX2 A) SOLUÇÃO APENAS COM FILTER ---------------------------------------------------------------------------------');
// console.log('EX2 A) SOLUÇÃO APENAS COM FILTER ---------------------------------------------------------------------------------');

const filtrarProdutos = produtos.filter((p) => p.quantidade > 0);
console.log(filtrarProdutos);

console.log(
  'EX2 B) SOLUÇÃO COM FILTER + OPERADOR COALESCÊNCIA NULA ---------------------------------------------------------------------------------'
);

const filtrarProdutos2 = produtos.filter((p) => {
  return (p.quantidade ?? 0) > 0; //?? 0 ==>  1º) ELIMINA null antes de fazer a comparação de quantidade    -- 2º) Após eliminar null faz a comparação de quantidade
});
console.log(filtrarProdutos2);

console.log('FIM EX2-----------------------------------------------------------------------------');

// Exercício 3: Você está criando uma função para calcular o total de vendas de uma série de
// transações. Use parâmetros rest para aceitar uma lista de valores e o método reduce para somar todos os valores.

console.log(
  'EX3 A)PARÂMETROS REST COM REDUCE-------------------------------------------------------------------------------------------------'
);
// console.log('EX3 A)PARÂMETROS REST COM REDUCE-------------------------------------------------------------------------------------------------');
function calcularVendas(...parametros) {
  return parametros.reduce((acc, item) => acc + item, 0);
}

console.log(calcularVendas(1, 2, 10, 20, 30));
console.log(calcularVendas());

console.log('FIM EX3-----------------------------------------------------------------------------');

// Exercício 4: Você está desenvolvendo uma aplicação de catálogo e precisa atualizar uma lista
// de produtos adicionando uma nova propriedade emEstoque com o valor true. Use o operador
// spread e o método map para criar uma nova lista com essa propriedade adicionada.
const produtos4 = [
  { nome: 'Camiseta', preco: 50 },
  { nome: 'Calça', preco: 100 },
  { nome: 'Tênis', preco: 150 },
];

console.log('EX4 A) CRIANDO CÓPIA COM MAP ==> CRIANDO PROPRIEDADES COM MAP   -- USANDO SPREAD PARA CRIAR CÓPIA INDEPENDENTE');
//                                                                  console.log('EX4 A) CRIANDO CÓPIA COM MAP ==> CRIANDO PROPRIEDADES COM MAP   -- USANDO SPREAD PARA CRIAR CÓPIA INDEPENDENTE');
//                                                                   CRIANDO CÓPIA COM MAP
let copia = produtos4.map((produto) => ({
  ...produto,
  precoOk: produto.preco > 0, //                                  CRIANDO PROPRIEDADE C/ CONDIÇÃO  - C/ MAP
  emEstoque: true, //                                             CRIANDO PROPRIEDADE P/ TODOS    - C/ MAP
}));

copia[0].nome = 'short';
console.log(copia);
console.log(produtos4);

console.log('FIM EX4-----------------------------------------------------------------------------');

// Exercício 5: Você está criando uma função para analisar uma lista de vendas e encontrar a
// média de vendas para um determinado mês. Use destructuring para extrair os valores e
// combine filter e reduce para calcular a média.

const vendas = [
  { vendedor: 'Ana', valor: 1000, mes: 'Agosto' },
  {
    vendedor: 'Pedro',
    valor: 1500,
    mes: 'Agosto',
  },
  { vendedor: 'Maria', valor: 1200, mes: 'Julho' },
];

console.log('EX5 A) CALCULANDO A MÉDIA APENAS COM REDUCE ------------------------------------------------------------------');
// console.log('EX5 A) CALCULANDO A MÉDIA APENAS COM REDUCE -------------------------------------------------------------------')
const calcularB = vendas.reduce((acc, item) => acc + item.valor, 0);
console.log(calcularB / vendas.length);

////////////////////////////////////////////////////TESTE DESTRUCTURING
console.log('EX5 B) CALCULANDO A MÉDIA APENAS COM FUNÇÃO/ FOR ------------------------------------------------------------------');
// console.log('EX5 B) CALCULANDO A MÉDIA APENAS COM FUNÇÃO/ FOR ------------------------------------------------------------------');
function mediaComFuncao(lista) {
  let soma = 0;
  for (let i = 0; i < lista.length; i++) {
    soma += lista[i].valor;
  }
  return soma / lista.length;
}
console.log(mediaComFuncao(vendas));

console.log(
  'EX5 C) CALCULANDO A MÉDIA COM REDUCE + REST + DESTRUCTURING   --ERRADO POIS NÃO USA FILTER------------------------------------------------------------------'
);
// console.log('EX5 C) CALCULANDO A MÉDIA COM REDUCE + REST + DESTRUCTURING  --ERRADO POIS NÃO USA FILTER-------------------------------------------------------------------');

const [um, dois, tres] = vendas; //Destructuring p/ pegar ARRAY   ==> cria um OBJETO????
console.log(um.vendedor);
console.log(dois.vendedor);
console.log(tres.vendedor);

function mediaTeste(...parametros) {
  return parametros.reduce((acc, parametros) => acc + parametros);
}
const media = mediaTeste(um.valor, dois.valor, tres.valor) / 3;
console.log(media);

const [primeiro, segundo, terceiro] = vendas; //1) Destructuring p/ criar três variáveis que recebem referências aos objetos que já existem dentro do array vendas
console.log(primeiro.valor);

const { vendedor: vendedor, valor: valor, mes: mes } = primeiro; //2) SEPARANDO OBJETO 1 DO ARRAY CRIADO COM DESTRUCTURING
console.log(mes);

const { vendedor: vendedor2, valor: valor2, mes: mes2 } = segundo; //2) SEPARANDO OBJETO 2 DO ARRAY CRIADO COM DESTRUCTURING
console.log(mes2);

const { vendedor: vendedor3, valor: valor3, mes: mes3 } = terceiro; //2) SEPARANDO OBJETO 3 DO ARRAY CRIADO COM DESTRUCTURING
console.log(mes3);

console.log(
  'EX5 D) CALCULANDO A MÉDIA COM REDUCE + FILTER + DESTRUCTURING   CORRETO!------------------------------------------------------------------'
);
// 'EX5 D) CALCULANDO A MÉDIA COM REDUCE + FILTER + DESTRUCTURING   CORRETO!------------------------------------------------------------------')
const filtrarVendasMesA = vendas.filter(({ mes }) => mes === 'Agosto'); //p foi substituído por { mes }.
// console.log(filtrarVendasMesA);
const somarMesEscolhidoA = filtrarVendasMesA.reduce((acc, { valor }) => acc + valor, 0); //item foi substituído por valor
console.log(somarMesEscolhidoA / filtrarVendasMesA.length);

console.log('ALTERNATIVA USANDO FILTER + REDUCE A)------------------------------------------------------------------');
// console.log('ALTERNATIVA USANDO FILTER + REDUCE A)------------------------------------------------------------------');
const filtrarVendasMesB = vendas.filter((p) => p.mes === 'Agosto');

const somarMesEscolhidoB = filtrarVendasMesB.reduce((acc, item) => acc + item.valor, 0);
console.log(somarMesEscolhidoB / filtrarVendasMesB.length);

console.log('ALTERNATIVA USANDO FILTER + REDUCE B)------------------------------------------------------------------');
// console.log('ALTERNATIVA USANDO FILTER + REDUCE B)------------------------------------------------------------------');
const filtrarSomarVendasE = vendas.filter((p) => p.mes === 'Agosto').reduce((acc, item) => acc + item.valor, 0);
console.log(filtrarSomarVendasE / 2);
