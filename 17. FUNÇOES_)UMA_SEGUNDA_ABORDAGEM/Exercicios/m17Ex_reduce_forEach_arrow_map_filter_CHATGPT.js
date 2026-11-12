//      Bloco 1 — Funções e Arrow Functions
// Exercícios 1–4 · Parâmetros, retornos e lógica básica.
// 4 exercícios

//      Bloco 2 — map(), filter() e forEach() e Arrow Functions
// Exercícios 5–9 · Transformar, selecionar e percorrer.
// 5 exercícios
// + Bateria 2 — Objetos e métodos

//      Bloco 3 — reduce()
// Exercícios 10–14 · Somar, contar, acumular e criar objetos.
// 5 exercícios

//      Bloco 4 — Desafios mistos
// Exercícios 15–20 · Combinar métodos e resolver problemas.
// 6 exercícios

//START BLOCO 1 ----------------------------------------------------------------------------------------------
// Exercício 1 de 20 — Somar valores de vendas
// Nível 1
// Função tradicional
// for

// Dados
// Use este array:
const vendas = [
  { produto: 'Camisa', valor: 80 },
  { produto: 'Calça', valor: 120 },
  { produto: 'Tênis', valor: 250 },
  { produto: 'Meias', valor: 30 },
];

// Seu objetivo
// Crie uma função chamada somarVendas que receba o array vendas e retorne a soma de todos os valores.

console.log('EX1 A) FUNÇÃO-------------------------------------------------------------------------------------------');
function somarVendas(lista) {
  let soma = 0;
  for (let i = 0; i < lista.length; i++) {
    soma += lista[i].valor;
  }
  return soma;
}
console.log(somarVendas(vendas));

console.log('EX1 B) FOREACH-------------------------------------------------------------------------------------------');

let total = 0; //                            DECLARADA FORA !!!!
vendas.forEach((lista) => {
  total += lista.valor;
});
console.log(total);

console.log('EX1 B) REDUCE------------------------------------------------------------------------------------------');
const somarVendasReduce = vendas.reduce((acc, n) => acc + n.valor, 0);
console.log(somarVendasReduce);

console.log('FIM EX1-----------------------------------------------------------------------------------------------------');

// Exercício 2 — Filtrando vendas por valor
// // // Objetivo: praticar funções tradicionais, arrow functions e o método filter().
// Parte A — Função tradicional
// Crie uma função chamada filtrarVendasAltas que receba dois parâmetros:
// - lista: o array de vendas.
// - valorMinimo: o valor mínimo para filtrar as vendas.
// A função deve retornar um novo array contendo apenas as vendas cujo valor seja maior que valorMinimo.
console.log('EX2 A)FUNÇÃO TRADICIONAL sem FILTER---------------------------------------------------------------------------------------');
function filtrarVendasAltas(lista, valor) {
  let novaLista = [];
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].valor > valor) {
      novaLista.push(lista[i]);
    }
  }
  return novaLista;
}
console.log(filtrarVendasAltas(vendas, 100));

console.log('EX2 A)FUNÇÃO TRADICIONAL + FILTER---------------------------------------------------------------------------------------');
function filtrarVendasAltasB(lista, minimo) {
  const novaLista = lista.filter((p) => p.valor > minimo); //               FILTER
  return novaLista;
}
console.log(filtrarVendasAltasB(vendas, 100));

console.log('EX2 C) ARROW FUNCTION - TRADICIONAL---------------------------------------------------------------------------------------');

function filtrarVendasAltasArrow(lista, minimo) {
  return lista.filter((item) => item.valor > minimo);
}
console.log(filtrarVendasAltasArrow(vendas, 100));

console.log(
  'EX2 D) ARROW FUNCTION - ATRIBUÍDA À UMA CONST-----------------------------------------------------------------------------------'
);
const filtrarVendasAltasArroD = (lista, minimo) => {
  return lista.filter((item) => item.valor > minimo);
};

console.log(filtrarVendasAltasArroD(vendas, 100));

console.log(
  'DESAFIO EXTRA: ARROW FUNCTION sem chave e SEM return  (COM retorno implícito)--------------------------------------------------------------------------------------------------'
);
// Consegue simplificá-la retirando as chaves {} e o return, sem alterar a lógica?
const filtrarVendasAltasArroE = (lista, minimo) => lista.filter((item) => item.valor > minimo);

console.log(filtrarVendasAltasArroE(vendas, 100));

console.log('FIM EX2-----------------------------------------------------------------------------------------------------');

// Exercício 3 — Calculadora de operações
// Crie uma função chamada calcularOperacao que receba três parâmetros:
// - a: primeiro número.
// - b: segundo número.
// - operacao: operação matemática desejada.

console.log('EX3 - A) FUNCÃO TRADICIONAL-----------------------------------------------------------------------');
function calcularOperacao(a, b, ops) {
  if (ops === '+') {
    return a + b;
  } else if (ops === '-') {
    return a - b;
  } else if (ops === '*') {
    return a * b;
  } else if (ops === '/' && b === 0) {
    return `Não é possível dividir por ${b}`;
  } else if (ops === '/') {
    return a / b;
  } else {
    return `Operador inválido`;
  }
}
console.log(calcularOperacao(20, 10, '/'));

console.log('EX3 - B) ARROW FUNCTION-----------------------------------------------------------------------');
const calcularOperacaoArrow = (a, b, ops) => {
  if (ops === '+') {
    return a + b;
  } else if (ops === '-') {
    return a - b;
  } else if (ops === '*') {
    return a * b;
  } else if (ops === '/' && b === 0) {
    return `Não é possível dividir por ${b}`;
  } else if (ops === '/') {
    return a / b;
  }
};

console.log(calcularOperacaoArrow(10, 0, '/'));

console.log(
  'EX3 - C) ARROW FUNCTION sem chave e SEM return  (COM retorno implícito)----------------------------------------------------------------------'
);
const calcularOperacaoArrowC = (a, b, ops) =>
  ops === '+'
    ? a + b
    : ops === '-'
      ? a - b
      : ops === '*'
        ? a * b
        : ops === '/' && b === 0
          ? `Não é possível dividir por ${b}`
          : ops === '/'
            ? a / b
            : undefined;

console.log(calcularOperacaoArrowC(10, 0, '/'));

console.log('FIM EX3-----------------------------------------------------------------------------------------------------');

// Vamos para o EX4 — Funções com parâmetros e return. Ainda vamos consolidar o que você já conhece, sem introduzir vários conceitos novos.
// EX4 — Calculando a média
// Imagine que queremos calcular a média de três notas de um aluno.
// Sua missão — Parte A
// Crie uma função tradicional chamada calcularMedia que:
// Receba três parâmetros: nota1, nota2 e nota3.  / Some as três notas. / Divida o resultado por 3. / Retorne a média usando return.

console.log('EX4 A)Função simples com QTD fixa----------------------------------------------------------------------------');
function calcularMedia(a, b, c) {
  return `A média é ${(a + b + c) / 3}`;
}
console.log(calcularMedia(8, 9, 7));

console.log('EX4 B)Função simples com QTD variável----------------------------------------------------------------------------');
function calcularMediaA(a, b, c, alunos) {
  return `A média é ${((a + b + c) / alunos).toFixed(2)}`;
}

console.log(calcularMediaA(8, 9, 7, 3));

console.log('EX4 C)Arrow function CONST - qtd FIXA----------------------------------------------------------------------------');
const calcularMediaArrow = (a, b, c) => {
  return `A média com Arrow Function é ${(a + b + c) / 3}`;
};
console.log(calcularMediaArrow(8, 9, 7));

console.log('EX4 D)Arrow function CONST - qtd VAR----------------------------------------------------------------------------');
const calcularMediaArrowA = (a, b, c, alunos) => {
  return `A média com Arrow Function A é ${(a + b + c) / alunos}`;
};
console.log(calcularMediaArrowA(8, 9, 7, 3));

console.log(
  'EX4 E)Arrow function Sem chave e SEM return  (COM retorno implícito)--------------------------------------------------------------------------'
);
const calcularMediaArrowImplicito = (a, b, c, alunos) => (a + b + c) / alunos;
console.log('A média é de ' + calcularMediaArrowImplicito(8, 9, 7, 3));

console.log('FIM EX4-----------------------------------------------------------------------------------------------------');

console.log('FIM BLOCO 1-----------------------------------------------------------------------------------------------------');

// EX5 — Aplicando map()
// Considere este array:
const produtos = [
  { nome: 'Camisa', preco: 80 },
  { nome: 'Calça', preco: 120 },
  { nome: 'Tênis', preco: 250 },
];
// Sua missão: criar uma função chamada aplicarDesconto que receba o array e um percentual de desconto e retorne um novo array com os nomes dos produtos e seus preços após o desconto.

//                                        FUNÇÃO RETORNANDO STRING (ERRADO)
console.log(
  'EX5 A) Função com for  -Modificando ARRAY EXISTENTE + adicionando strings ao array (ERRADO!!!!)------------------------------------------------------------------------------'
);
function aplicarDesconto(lista, desconto) {
  let novosprodutos = [];
  for (let i = 0; i < lista.length; i++) {
    novosprodutos.push('Nome: ' + lista[i].nome + ' ' + `${lista[i].preco - (lista[i].preco * desconto) / 100}`);
  }
  return novosprodutos;
}
console.log(aplicarDesconto(produtos, 10));

//                                        FUNÇÃO RETORNANDO OBJETO (CERTO)
console.log(
  'EX5 B) Função com for  -Criando novo ARRAY (n/ alterando o original) -CORRETO!!!!!------------------------------------------------------------------------------'
);

function aplicarDescontoB(lista, desconto) {
  let novosProdutos = [];

  for (let i = 0; i < lista.length; i++) {
    // 1. Criar um novo objeto com o nome do produto atual e o preço
    // 2. Adicionar esse objeto ao array novosprodutos usando push().
    const novoObjeto = { nome: lista[i].nome, preco: lista[i].preco * (1 - desconto / 100) }; //  CRIANDO OBJETO COM A FUNÇÃO
    novosProdutos.push(novoObjeto);
  }
  return novosProdutos;
}
console.log(aplicarDescontoB(produtos, 10));

//                                          ARROW RETORNANDO STRING (ERRADO)
console.log('EX5 C) ARROW FUNCTION- RETORNA STRING (ERRADO!!!)---------------------------------------------------------------------------');
const novosProdutosArrow = (lista, desconto) => lista.map((p) => `Nome: ${p.nome}, Preço: ${p.preco * (1 - desconto / 100)}`);
console.log(novosProdutosArrow(produtos, 10));

//                                        ARROW RETORNANDO OBJETO (CERTO)
console.log('EX5 D) ARROW FUNCTION- RETORNA OBJETO (CORRETO!!!)-------------------------------------------------------------------------');
const novosProdutosArrowD = (lista, desconto) => lista.map((p) => ({ nome: p.nome, preco: p.preco * (1 - desconto / 100) }));
console.log(novosProdutosArrowD(produtos, 10));

//                                         MAP RETORNANDO STRING (ERRADO)
console.log('EX5 E) MAP   ==>RETORNA STRING (ERRADO!!!)-----------------------------------------------------------------------------');
const novosProdutosMap = produtos.map((p) => `nome: ${p.nome} , preço: ${p.preco * 0.9}`);
console.log(novosProdutosMap);

//                                        MAP RETORNANDO OBJETO (CERTO)
console.log(
  'EX5 F) ARROW + MAP   ==>RETORNA OBJETO (CORRETO!!!)--Usando MAP para retornar OBJETO---------------------------------------------------------------------------'
);
const aplicarDescontoMapE = (lista, desconto) => lista.map((p) => ({ nome: p.nome, preco: p.preco * (1 - desconto / 100) }));
console.log(aplicarDescontoMapE(produtos, 10));

//          BLOCO 2 -- Bateria 2 — Objetos e métodos
// Bateria 2 — Objetos e métodos

// Bloco 1 — Criar e transformar objetos
// Criar objetos, arrays novos e calcular valores.

// Bloco 2 — Diferentes estruturas
// Resolver o mesmo problema com for, funções e Arrow Functions.

// Bloco 3 — map(), filter() e forEach()
// Entender o que cada método recebe e retorna.

// Bloco 4 — Desafios mistos
// Combinar os conceitos sem receber a estrutura pronta.

// EX1 — Transformando objetos
// Considere este array:

console.log('--------------------------------------------------------------------------------------------BLOCO 1 - BATERIA 2');
console.log('--------------------------------------------------------------------------------EX1)------------CRIANDO OBJETO COM FUNÇÃO');
const produtosB1B2 = [
  { nome: 'Monitor', preco: 900 },
  { nome: 'Mouse', preco: 100 },
  { nome: 'Teclado', preco: 250 },
];

function aplicarDesconto(lista, desconto) {
  let novosProdutos = [];
  for (let i = 0; i < lista.length; i++) {
    const novoObjeto = { nome: lista[i].nome, preco: lista[i].preco * (1 - desconto / 100) };
    novosProdutos.push(novoObjeto);
  }
  return novosProdutos;
}
console.log(aplicarDesconto(produtosB1B2, 10));

console.log('FIM EX1------------------------------------------------------------------------------------------------------------');

// EX2 — Agora vamos mudar apenas uma coisa
// Vamos usar o mesmo array, mas queremos criar uma função que devolva apenas os nomes dos produtos.
console.log('------------------------------------------------------EX2 A)------------PEGANDO NOMES COM MAP');
// console.log('------------------------------------------------------EX2 A)------------PEGANDO NOMES COM MAP');
const obterNomes = produtosB1B2.map((p) => p.nome);
console.log(obterNomes);

console.log('------------------------------------------------------EX2 B)------------PEGANDO NOMES COM ARROW + MAP');
// console.log('------------------------------------------------------EX2 B)------------PEGANDO NOMES COM ARROW + MAP');

const obterNomesA = (lista) => lista.map((p) => p.nome);
console.log(obterNomesA(produtosB1B2));

console.log('------------------------------------------------------EX2 C)------------PEGANDO NOMES COM FUNÇÃO + MAP');
// console.log('------------------------------------------------------EX2 C)------------PEGANDO NOMES COM FUNÇÃO + MAP');

function obterNomesB(lista) {
  return lista.map((p) => p.nome);
}
console.log(obterNomesB(produtosB1B2));

console.log('FIM EX2------------------------------------------------------------------------------------------------------------');

// EX3 — Filtrar produtos por preço
// Agora queremos retornar somente os produtos que custam mais de R$ 200, mantendo os objetos completos.
console.log('------------------------------------------------------EX3 A)-----------FILTRANDO COM  -FUNÇÃO SIMPLES');
// console.log('------------------------------------------------------EX3 A)--------FILTRANDO COM FUNÇÃO SIMPLES');
function FiltrarProdutosPreco(lista) {
  const novaLista = [];
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].preco > 200) {
      novaLista.push(lista[i]);
    }
  }
  return novaLista;
}
console.log(FiltrarProdutosPreco(produtosB1B2));

console.log('------------------------------------------------------EX3 B)------------FILTRANDO COM  FILTER ');
// console.log('------------------------------------------------------EX3 B)------------FILTRANDO COM FILTER ');
const FiltrarProdutosPrecoB = produtosB1B2.filter((p) => p.preco > 200);
console.log(FiltrarProdutosPrecoB);

console.log('------------------------------------------------------EX3 C)------------FILTRANDO COM  ARROW + FILTER ');
// console.log('------------------------------------------------------EX3 C)------------FILTRANDO COM  ARROW ');
const FiltrarProdutosPrecoC = (lista) => lista.filter((p) => p.preco > 200);
console.log(FiltrarProdutosPrecoC(produtosB1B2));

console.log('FIM EX2------------------------------------------------------------------------------------------------------------');

console.log('FIM EX3------------------------------------------------------------------------------------------------------------');

// EX4 — Combinar filter() + map()
console.log('------------------------------------------------------EX4 A)------------FILTER + MAP  -Usando map para RETORNAR OBJETO ');
// console.log('------------------------------------------------------EX4 A)------------FILTER + MAP  -Usando map para RETORNAR OBJETO ');
const filtrarEx4 = produtosB1B2.filter((p) => p.preco > 200).map((p) => ({ nome: p.nome, preco: p.preco * (1 - 10 / 100) }));
console.log(filtrarEx4);

console.log('FIM EX4-----------------------------------------------------------------------------------------------------------');

// Próximo desafio — EX5
// Crie uma função chamada obterProdutosBaratos que:
// - Receba uma lista de produtos como parâmetro.
// - Utilize filter() para selecionar produtos com preço menor que R$ 500.
// - Utilize map() para retornar apenas os nomes desses produtos.
// - Retorne o resultado.
console.log('------------------------------------------------------EX5 A)------------FUNÇÃO + FILTER + MAP   ');
// console.log('------------------------------------------------------EX5 A)------------FUNÇÃO + FILTER + MAP   ');
function obterProdutosBaratos(lista) {
  return lista.filter((p) => p.preco < 500).map((p) => p.nome);
}
console.log(obterProdutosBaratos(produtosB1B2));

console.log('------------------------------------------------------EX5 B)------------FUNÇÃO + FILTER + MAP - map para CRIAR OBJETO   ');
// console.log('------------------------------------------------------EX5 B)------------FUNÇÃO + FILTER + MAP - map para CRIAR OBJETO   ');
function obterProdutosBaratosB(lista) {
  return lista.filter((p) => p.preco < 500).map((p) => ({ nome: p.nome, preco: p.preco }));
}
console.log(obterProdutosBaratosB(produtosB1B2));

console.log('FIM EX5------------------------------------------------------------------------------------------------------------');

// EX6 — Filtrar, transformar e calcular
// Sua missão: criar uma função chamada calcularValorComDesconto que:
// 1. Receba uma lista de produtos.
// 2. Use filter() para selecionar produtos com preço maior que R$ 200.
// 3. Use map() para criar novos objetos com o nome e o preço após um desconto de 15%.
// 4. Retorne o resultado.
console.log('EX6 A)----------------------------------------------------------------FUNÇÃO + FILTER + MAP -Map para criar OBJETO');
// console.log('EX6 ----------------------------------------------------------------FUNÇÃO + FILTER + MAP -Map para criar OBJETO');
function calcularValorComDesconto(lista) {
  return lista.filter((p) => p.preco > 200).map((p) => ({ nome: p.nome, preco: p.preco * (1 - 15 / 100) }));
}
console.log(calcularValorComDesconto(produtosB1B2));

console.log('EX6 B)----------------------------------------------------------------ARROW + FILTER + MAP -Map para criar OBJETO');
// console.log('EX6 B)----------------------------------------------------------------ARROW + FILTER + MAP -Map para criar OBJETO')
const calcularValorComDescontoB = (lista) =>
  lista.filter((p) => p.preco > 200).map((p) => ({ nome: p.nome, preco: p.preco * (1 - 15 / 100) }));
console.log(calcularValorComDescontoB(produtosB1B2));

console.log('FIM EX6------------------------------------------------------------------------------------------------------------');

// EX7 — Relatório de produtos
// Sua missão: crie uma função exibirProdutosCaros(lista) que:
// 1. Receba a lista de produtos.
// 2. Utilize filter() para selecionar produtos com preço acima de R$ 200.
// 3. Utilize forEach() para exibir no console uma frase para cada produto, neste formato:
// Produto: Monitor | Preço: R$ 900
// Produto: Teclado | Preço: R$ 250
console.log('EX7 A)----------------------------------------------------------------FOREACH + FILTER para Exibir strings no console');

function exibirProdutosCaros(lista) {
  const filtrado = lista.filter((p) => p.preco > 200);
  filtrado.forEach((item) => {
    console.log(`Produto: ${item.nome} | Preço: ${item.preco}`);
  });
}
exibirProdutosCaros(produtosB1B2);

console.log('EX7 B)----------------------------------------------------------------FOREACH + FILTER para Retornar uma strin');
function exibirProdutosCarosB(lista) {
  const filtrado = lista.filter((p) => p.preco > 200);
  filtrado.forEach((item) => {
    console.log(`Produto: ${item.nome} | Preço: ${item.preco}`);
  });
}
exibirProdutosCarosB(produtosB1B2);

console.log('EX7 C)----------------------------------------------------------------FOREACH + FILTER para Retornar ARRAY de OBJETOS');
// console.log('EX7 C)----------------------------------------------------------------FOREACH + FILTER para retornar ARRAY de OBJETOS');
function exibirProdutosCarosC(lista) {
  let novaLista = [];
  const filtrado = lista.filter((p) => p.preco > 200);
  filtrado.forEach((item) => {
    novaLista.push({ nome: item.nome, preco: item.preco });
  });
  return novaLista;
}
console.log(exibirProdutosCarosC(produtosB1B2));

console.log('FIM EX7------------------------------------------------------------------------------------------------------------');

// EX8 — filter() + map() vs. forEach()
// Até agora, você usou filter() para selecionar produtos e forEach() para percorrer os resultados. Agora vamos praticar como transformar os produtos selecionados em uma nova lista usando map().
// Crie uma função chamada obterNomesProdutosCaros(lista) que:
// 1. Receba a lista de produtos.
// 2. Selecione apenas os produtos com preço acima de 200.
// 3. Transforme os produtos selecionados em uma lista contendo somente os nomes.
console.log(
  'EX8 A)                                                                                FUNÇÃO + FILTER + MAP para filtrar e selecionar nomes'
);
// 'EX8 A)                                                                                FUNÇÃO + FILTER + MAP para filtrar e selecionar nomes');
// 4. Retorne essa nova lista.
function obterNomesProdutosCaros(lista) {
  return lista.filter((p) => p.preco > 200).map((p) => p.nome);
}
console.log(obterNomesProdutosCaros(produtosB1B2));

console.log(
  'EX8 B)                                                                                FUNÇÃO + FILTER + FOREACH para filtrar e selecionar nomes'
);
// 'EX8 B)                                                                                FUNÇÃO + FILTER + FOREACH para filtrar e selecionar nomes')
function obterNomesProdutosCarosB(lista) {
  lista
    .filter((p) => p.preco > 200)
    .forEach((item) => {
      console.log(item.nome);
    });
}
obterNomesProdutosCarosB(produtosB1B2);

console.log('FIM EX8------------------------------------------------------------------------------------------------------------');
// Próximo passo — EX9 🚀
// Vamos aproveitar o que você aprendeu e mudar apenas um detalhe.

// Crie uma função calcularTotalProdutosCaros(lista) que:
// 1. Selecione os produtos com preço acima de R$ 200.
// 2. Calcule a soma dos preços desses produtos.
// 3. Retorne o total.

console.log(
  'EX9   A) -------------------------------------------------------------------------------FUNÇÃO TRADICIONAL para somar e acumular valor'
);
// console.log('EX9   A) -------------------------------------------------------------------------------FUNÇÃO TRADICIONAL para somar e acumular valor');
function calcularTotalProdutosCaros(lista) {
  let soma = 0;
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].preco > 200) {
      soma += lista[i].preco;
    }
  }
  return soma;
}
console.log(calcularTotalProdutosCaros(produtosB1B2));

console.log(
  'EX9   B) -------------------------------------------------------------------------------ARROW FUNCTION + FILTER para somar e acumular valor'
);
// console.log('EX9   B) -------------------------------------------------------------------------------ARROW FUNCTION + FILTER + FOREACH para somar e acumular valor');
const calcularTotalProdutosCarosArrow = (lista) => {
  let total = 0;
  lista
    .filter((p) => p.preco > 200)
    .forEach((item) => {
      total += item.preco;
    });
  return total;
};
console.log(calcularTotalProdutosCarosArrow(produtosB1B2));

console.log(
  'EX9   C) -------------------------------------------------------------------------------FILTER + REDUCE para somar e acumular valor'
);
const calcularTotalProdutosCarosReduce = produtosB1B2.filter((p) => p.preco > 200).reduce((acc, item) => acc + item.preco, 0);
console.log(calcularTotalProdutosCarosReduce);

console.log(
  'EX9   D) -------------------------------------------------------------------------------FUNÇÃO + FILTER+ REDUCE para somar e acumular valor'
);
function calcularTotalProdutosCarosD(lista) {
  return lista.filter((p) => p.preco > 200).reduce((acc, item) => acc + item.preco, 0);
}
console.log(calcularTotalProdutosCarosD(produtosB1B2));

console.log(
  'EX9   E -------------------------------------------------------------------------------FUNÇÃO + REDUCE para somar e acumular valor'
);

function calcularTotalProdutosCarosE(lista) {
  let novaLista = [];
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].preco > 200) {
      novaLista.push(lista[i]);
    }
  }
  return novaLista.reduce((acc, item) => acc + item.preco, 0);
}

console.group(calcularTotalProdutosCarosE(produtosB1B2));

console.log('FIM EX9------------------------------------------------------------------------------------------------------------');

// EX10 — filter() + map() + reduce() 🚀
// Desafio: crie uma função chamada calcularTotalComDesconto(lista) que:
// 1. Selecione somente produtos com preço acima de R$ 200.
// 2. Aplique um desconto de 10% sobre o preço desses produtos.
// 3. Some os preços já com desconto.
// 4. Retorne o total.

function calcularTotalComDesconto(lista) {
  return lista
    .filter((p) => p.preco > 200)
    .map((p) => p.preco * 0.9) //                map transformou OBJETOS em números
    .reduce((acc, preco) => acc + preco, 0); //  por isso aqui usamos 'PRECO' e não 'ITEM'
}
console.log(calcularTotalComDesconto(produtosB1B2));

console.log('FIM EX10------------------------------------------------------------------------------------------------------------');

// EX11 — próximo desafio
// Agora quero mudar uma coisinha: em vez de retornar apenas o total, vamos retornar um objeto contendo:
// - A quantidade de produtos selecionados.
// - O valor total depois do desconto.
// - O nome dos produtos selecionados.

console.log('EX11 A)EX11 — Alternativa A com VARIÁVEIS-------------------------------------------------------------------------');
// console.log('EX11 A)EX11 — Alternativa A com VARIÁVEIS-------------------------------------------------------------------------')
function transformarObjeto(lista) {
  return lista.filter((p) => p.preco > 200).map((p) => ({ nome: p.nome, preco: p.preco * 0.9 })); //Map está criando OBJETO, não string   => ({)}
}
// console.log(transformarObjeto(produtosB1B2));

const transfObjeto = produtosB1B2.filter((p) => p.preco > 200).map((p) => ({ nome: p.nome, preco: p.preco * 0.9 }));
console.log(transfObjeto);

const quantidadeEx11 = transfObjeto.length;
console.log(quantidadeEx11);

const totalEx11 = transfObjeto.reduce((acc, item) => acc + item.preco, 0);
console.log(totalEx11);

const produtosEx11 = transfObjeto.map((p) => p.nome);

const resumoEx11 = `Quantidade: ${quantidadeEx11}, total: ${totalEx11}, produtos: ${produtosEx11}`; //SOLUÇÃO CRIA ARRAY!!!!! NÃO UM OBJETO!!!
console.log(resumoEx11);

console.log(
  'EX11 B)EX11 — Alternativa A SEM VARIÁVEIS                                      ==>REDUCE P/ CRIAR OBJETO INTEIRO-------------------------------------------------------------------------'
);
// console.log('EX11 B)EX11 — Alternativa A SEM VARIÁVEIS                         ==>REDUCE P/ CRIAR OBJETO INTEIRO-------------------------------------------------------------------------');

const filtrar11B = produtosB1B2.filter((p) => p.preco > 200).map((p) => ({ nome: p.nome, preco: p.preco * 0.9 })); //Map está criando OBJETO, não string   => ({)}
console.log(filtrar11B);

const novoObjeto11B = filtrar11B.reduce(
  (acc, item) => ({ quantidade: acc.quantidade + 1, total: acc.total + item.preco, produtos: [...acc.produtos, item.nome] }), //USANDO SPREAD + REDUCE =>({}
  {
    quantidade: 0,
    total: 0,
    produtos: [],
  }
);
console.log(novoObjeto11B);

console.log('FIM EX11------------------------------------------------------------------------------------------------------------');

// // Nova série — EX12 a EX16
// EX12 — Construindo um objeto com reduce()
// Nível 1 — Aquecimento
// Crie uma função chamada resumoVendasNovembro() que:
// 1. Utilize filter() para selecionar somente as vendas de Novembro.
// 2. Utilize map() para transformar cada venda em um objeto contendo:
//    - vendedor
//    - faturamento (preço × quantidade)
// 3. Utilize reduce() para construir um objeto final:

const vendas12 = [
  { vendedor: 'Jean', produto: 'Monitor', preco: 900, quantidade: 2, mes: 'Novembro' },
  { vendedor: 'Igor', produto: 'Mouse', preco: 100, quantidade: 5, mes: 'Outubro' },
  { vendedor: 'Jade', produto: 'Teclado', preco: 250, quantidade: 3, mes: 'Novembro' },
  { vendedor: 'Jean', produto: 'Headset', preco: 300, quantidade: 2, mes: 'Novembro' },
  { vendedor: 'Igor', produto: 'Webcam', preco: 200, quantidade: 4, mes: 'Outubro' },
];

console.log('EX12 A) Usando                     FILTER + MAP + REDUCE P/ CRIAR OBJETO-------------------');
// console.log('EX12 A) Usando                     FILTER + MAP + REDUCE P/ CRIAR OBJETO-------------------');
function resumoVendasNovembro(lista) {
  return lista
    .filter((p) => p.mes === 'Novembro')
    .map((p) => ({ vendedor: p.vendedor, faturamento: p.preco * p.quantidade, quantidade: p.quantidade })) // MAP CRIA OBJETO => ({})
    .reduce(
      (acc, item) => ({
        quantidadeVendas: acc.quantidadeVendas + 1, //                          REDUCE CRIA OBJETO
        faturamentoTotal: acc.faturamentoTotal + item.faturamento,
        quantidadeProdutos: acc.quantidadeProdutos + item.quantidade,
        vendedores: [...acc.vendedores, item.vendedor],
      }),
      {
        quantidadeVendas: 0,
        faturamentoTotal: 0,
        quantidadeProdutos: 0,
        vendedores: [],
      }
    );
}
console.log(resumoVendasNovembro(vendas12));

console.log('FIM EX12------------------------------------------------------------------------------------------------------------');
// EX13 — Resumo de vendas por vendedor
// Sua missão é criar uma função chamada resumoPorVendedor(lista) que retorne um objeto agrupando o faturamento por vendedor.

// Resultado esperado:
// {
//   Jean: 2400,
//   Igor: 1300,
//   Jade: 750
// }
console.log('EX13 -           A) SOLUÇÃO COM FUNÇÃO/ FOR-----------------------------------------------------------');
// console.log('EX13 -           A) SOLUÇÃO COM FUNÇÃO/ FOR-----------------------------------------------------------')
function resumoPorVendedorA(lista) {
  let novoArray = [];
  let vendedoresProcessados = []; //            P/ EVITAR REPETIR PUSH DE UM VENDEDOR JÁ EXISTENTE

  // 1º  LOOP
  for (let i = 0; i < lista.length; i++) {
    let nome = lista[i].vendedor;
    let total = 0;

    // VERIFICA SE VENDEDOR JÁ EXITE; SE SIM ==> N/ FAZ NADA
    if (vendedoresProcessados.includes(nome)) {
    } else {
      // 2º LOOP
      for (let j = 0; j < lista.length; j++) {
        if (lista[j].vendedor === nome) {
          total += lista[j].preco * lista[j].quantidade;
        }
      }
      //PUSH FORA DO 2 FOR PARA N/ REPETIR OS NOMES

      novoArray.push(`Nome: ${nome}, Total: ${total}`);
      vendedoresProcessados.push(nome);
    }
  }
  return novoArray;
  // return vendedoresProcessados;
}
console.log(resumoPorVendedorA(vendas12));

console.log(
  'EX13 -           B) SOLUÇÃO COM FILTER + MAP + REDUCE  + CRIAR OBJETO-----------------------------------------------------------'
);
// console.log( 'EX13 -           B) SOLUÇÃO COM FILTER + MAP + REDUCE  + CRIAR OBJETO-----------------------------------------------------------');

const resumoPorVendedorB = vendas12
  .filter((p) => p.vendedor)
  .map((p) => ({ nome: p.vendedor, total: p.preco * p.quantidade }))
  .reduce((acc, item) => ({ ...acc, [item.nome]: (acc[item.nome] ?? 0) + item.total }), {}); //...acc ==>copia as propriedades existentes para um novo objeto.
//                                                                                                      ({}) ==>cria novo objeto com ARROW FUNCTION
//                                                                                                      [item.nome] → utiliza o nome do vendedor como nome da propriedade.
//                                                                                                      acc[item.nome] ?? 0) + item.total → calcula o novo valor dessa propriedade.
//                                                                                                      ?? Se o valor à esquerda for null ou undefined, utilize o valor à direita.
//                                                                                                      Se o vendedor já existir, pega o valor que ele possui.
//                                                                                                      Se ainda não existir, utiliza zero como valor inicial.

console.log(resumoPorVendedorB);

console.log('FIM EX13------------------------------------------------------------------------------------------------------------');
// EX14 — Somar valores por categoria
// Temos este array:
// Queremos obter:
// {
//   Eletrônicos: 1250,
//   Móveis: 1200
// }
const vendas14 = [
  { produto: 'Monitor', categoria: 'Eletrônicos', valor: 900 },
  { produto: 'Mouse', categoria: 'Eletrônicos', valor: 100 },
  { produto: 'Cadeira', categoria: 'Móveis', valor: 700 },
  { produto: 'Teclado', categoria: 'Eletrônicos', valor: 250 },
  { produto: 'Mesa', categoria: 'Móveis', valor: 500 },
];

console.log('EX14 A)  --------------------------------------------------------------------------SOLUÇÃO COM FUNÇÃO + FOR + INCLUDES');
// console.log('EX14 A)   --------------------------------------------------------------------------SOLUÇÃO COM FUNÇÃO + FOR + INCLUDES');
function resumoPorCategoria(lista) {
  let novoArray = [];
  let catProcessadas = [];

  //1º LOOP
  for (let i = 0; i < lista.length; i++) {
    let total = 0;
    let cat = lista[i].categoria;

    //Verificando se CATEGORIA já existe
    if (catProcessadas.includes(cat)) {
    } else {
      // 2º LOOP
      for (let j = 0; j < lista.length; j++) {
        if (lista[j].categoria === cat) {
          total += lista[j].valor;
        }
      }
      novoArray.push(`${cat}: ${total}`);
      catProcessadas.push(cat);
    }
  }
  return novoArray;
}
console.log(resumoPorCategoria(vendas14));

console.log(
  'EX14 -           B) SOLUÇÃO COM FILTER + MAP + REDUCE  + CRIAR OBJETO-----------------------------------------------------------'
);
// console.log( 'EX14 -           B) SOLUÇÃO COM FILTER + MAP + REDUCE  + CRIAR OBJETO-----------------------------------------------------------');
const resumoCat = vendas14
  .filter((p) => p.categoria)
  .map((p) => ({ categoria: p.categoria, valor: p.valor }))
  .reduce((acc, item) => ({ ...acc, [item.categoria]: (acc[item.categoria] ?? 0) + item.valor }), {}); //{} cria objeto vazio
//                                                                                              acc, ==>Copie todas as propriedades que já existem no acumulador para o novo objeto
console.log(resumoCat);

console.log('FIM EX14------------------------------------------------------------------------------------------------------------');

// EX15 — Faturamento por vendedor
// Imagine que temos este array:
const vendas15 = [
  { vendedor: 'Jean', produto: 'Monitor', preco: 900, quantidade: 2 },
  { vendedor: 'Igor', produto: 'Mouse', preco: 100, quantidade: 5 },
  { vendedor: 'Jade', produto: 'Teclado', preco: 250, quantidade: 3 },
  { vendedor: 'Jean', produto: 'Headset', preco: 300, quantidade: 2 },
  { vendedor: 'Igor', produto: 'Webcam', preco: 200, quantidade: 4 },
  { vendedor: 'Jade', produto: 'Mouse', preco: 100, quantidade: 6 },
  { vendedor: 'Jean', produto: 'Cadeira', preco: 700, quantidade: 1 },
];
// Nossa missão: criar uma função resumoPorVendedor(lista) que retorne:
// [
//   { vendedor: 'Jean', faturamento: 2800 },
//   { vendedor: 'Igor', faturamento: 1300 },
//   { vendedor: 'Jade', faturamento: 1350 }
// ]
console.log('EX15 A)  --------------------------------------------------------------------------SOLUÇÃO COM FUNÇÃO + FOR + INCLUDES');
// console.log('EX15 A)  --------------------------------------------------------------------------SOLUÇÃO COM FUNÇÃO + FOR + INCLUDES');
function resumoPorVendedor(lista) {
  let novoArray = [];
  let vendedoresProcessados = [];

  // 1º LOOP
  for (let i = 0; i < lista.length; i++) {
    let nome = lista[i].vendedor;
    let total = 0;

    // VERIFICANDO SE VENDEDOR JÁ FOI PROCESSADO
    if (vendedoresProcessados.includes(nome)) {
    } else {
      // 2º LOOP
      for (let j = 0; j < lista.length; j++) {
        if (nome === lista[j].vendedor) {
          total += lista[j].preco * lista[j].quantidade;
        }
      }
      novoArray.push(`Vendedor: ${nome}, faturamento: R$${total.toFixed(2)}`);
      vendedoresProcessados.push(nome);
    }
  }
  return novoArray;
  // return vendedoresProcessados;
}
console.log(resumoPorVendedor(vendas15));

console.log(
  'EX15 -           B) SOLUÇÃO COM FILTER + MAP + REDUCE  + CRIAR OBJETO-----------------------------------------------------------'
);
// console.log('EX15 -           B) SOLUÇÃO COM FILTER + MAP + REDUCE  + CRIAR OBJETO-----------------------------------------------------------');
const resumoPorVendedor15B = vendas15
  .filter((p) => p.vendedor)
  .map((p) => ({ nome: p.vendedor, faturamento: p.preco * p.quantidade }))
  .reduce((acc, item) => [ ...acc,{ Vendedor:[item.nome], faturamento: (acc[item.nome] ?? 10) + item.faturamento }], {});
console.log(resumoPorVendedor15B);
