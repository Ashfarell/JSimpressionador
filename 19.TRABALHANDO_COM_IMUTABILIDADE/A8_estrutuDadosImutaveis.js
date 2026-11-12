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

//FILTRAR
const lista = [10, 5, 2, 5];
const filtrar = lista.filter((p) => p !== 2);
console.log(filtrar);

//TRANSFORMAR + TERNÁRIO
const transformar = lista.map((p) => (p === 5 ? 20 : p));
console.log(transformar);

const listaProdutos = [
  {
    nome: 'calça',
    preco: 10,
    estoque: 100,
  },
  {
    nome: 'tenis',
    preco: 20,
    estoque: 170,
  },
  {
    nome: 'note',
    preco: 100,
    estoque: 10,
  },
];

//ADD NOVO PRODUTO EM ARRAY COM OBJETO
const novoProduto = { nome: 'mouse', preco: 50, estoque: 20, id: 1234 };
const novaListaProduto = { ...listaProdutos, novoProduto };
console.log(novaListaProduto);
