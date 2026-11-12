// Javascript : Módulo - Imutabilidade
// Requisitos:
// Crie uma aplicação onde você pode:
// 1. Adicionar um novo contato com nome e telefone.
// 2. Atualizar o telefone de um contato existente.
// 3. Remover um contato pelo nome.
// O sistema deve garantir que as operações sejam feitas mantendo a
// imutabilidade dos dados.
// Exemplos de Entrada e Saída:
// 1. Adicionar Contato
// ○ Entrada:
// addContact([{ name: 'Ana', phone: '1234-5678' }],
// 'Pedro', '8765-4321')
// ○ Saída: [{ name: 'Ana', phone: '1234-5678' }, { name:
// 'Pedro', phone: '8765-4321' }]
const dados1 = [
  {
    nome: 'Jean',
    tel: 2728328323,
    id: 1,
  },
  {
    nome: 'Ana',
    tel: 18492323,
    id: 2,
  },
  {
    nome: 'Jordan',
    tel: 32232,
    id: 3,
  },
];

//PARTE 1  Adicionar um novo contato com nome e telefone.
const novaLista = [
  ...dados1,
  {
    nome: 'Debora',
    tel: 32232,
    id: 4,
  },
];
console.log('lista copiada com novo contato', novaLista);
console.log('FIM PARTE 1 - ADD CONTATO');

//PARTE 2 -  Atualizar o telefone de um contato existente.
const updateContact = (lista, id, novoTel) => {
  return lista.map((item) => (item.id === id ? { ...item, tel: novoTel } : item));
};

const listaAtualizada = updateContact(dados1, 3, '1197263232'); //armazena resultado de updateContact
console.log('lista atualizada x', listaAtualizada);

console.log('FIM PARTE 2 - UPDADE CONTATO');
//PARTE 3 -  Remover um contato pelo nome.
const removeContact = (lista, name) => {
  return lista.filter((item) => item.nome !== name);
};

const listaNameRemovido = removeContact(dados1, 'Ana');
console.log('lista com nome removido', listaNameRemovido);

console.log('TEST CHATGPT - ENCADEMANETO---------------------------------------');
// console.log('TEST CHATGPT - ENCADEMANETO---------------------------------------');
//      1. Criar contato
const testAdd = (lista, contato) => {
  return [...lista, contato];
};
const listaComNovoUser = testAdd(dados1, {
  nome: 'novo User',
  tel: 9999,
  id: 100,
});

console.log('lista com novo contato', listaComNovoUser);

//       2. atualiza contato
const testUpdade = updateContact(listaComNovoUser, 1, 97625323); //     CHAMA CONST ANTERIOR (não a lista Original)
console.log('lista com tel atualizado', testUpdade);

//      3. remove contato

const testRemove = removeContact(testUpdade, 'Ana'); //                 CHAMA CONST ANTERIOR (não a lista Original)
console.log('lista com contato removido', testRemove);

console.log('FIM DESAFIO 1 EX------------------------------------------------------------------');

// Desafio 2: Biblioteca de Livros
// Requisitos:
// Crie uma aplicação onde você pode:
// 1. Adicionar um novo livro com título, autor e status "disponível"
// por padrão.
// 2. Atualizar o status de um livro existente (ex.: de "disponível"
// para "emprestado").
// 3. Remover um livro pelo título.
// O sistema deve garantir que as operações sejam feitas mantendo a
// imutabilidade dos dados.
const livros = [
  {
    title: 'JavaScript Avançado',
    author: 'Fulano',
    status: 'disponível',
  },
  {
    title: 'Clean Code',
    author: 'Robert Martin',
    status: 'emprestado',
  },
  {
    title: 'O Hobbit',
    author: 'Tolkien',
    status: 'disponível',
  },
];

//PARTE 1 - ADD LIVRO
const addLivro = (lista, novoLivro) => {
  return [...lista, novoLivro];
};

console.log('Lista copiada c/ novo livro ', addLivro(livros, { title: 'Le Trésor', author: 'who knows', status: 'disponível' }));

console.log('FIM PARTE 1 (ADD LIVRO');

//PARTE 2 - ATUALIZAR STATUS
const updateStatusLivro = (lista, titulo, novoStatus) => {
  return lista.map((livro) => (livro.title === titulo ? { ...livro, status: novoStatus } : livro));
};
const guardaNovoStatusLivro = updateStatusLivro(livros, 'Clean Code', 'disponivel');
console.log('Lista com status atualziado', guardaNovoStatusLivro);

console.log('FIM PARTE 1 (ATUALIZAR LIVRO');

//PARTE 3 - REMOVER LIVRO

const removeBook = (lista, nomeLivro) => {
  return lista.filter((item) => item.title !== nomeLivro);
};

// console.log(removeBook(livros, 'Clean Code'));    // 1)   PRINT + chamando a função diretamente

const guardaListaComLivroRemovido = removeBook(livros, 'Clean Code'); //   2)A Aqui usamos uma VAR para armazenar o resultado da função criada
console.log('Lista com livro removido', guardaListaComLivroRemovido); //   2)B Aqui print A

console.log('FIM DESAFIO 2------------------------------------------------------------------');

//TESTE 2 CHAGPT
const livros2 = [
  {
    title: 'JavaScript Avançado',
    author: 'Fulano',
    status: 'disponível',
  },
  {
    title: 'Clean Code',
    author: 'Robert Martin',
    status: 'emprestado',
  },
  {
    title: 'O Hobbit',
    author: 'Tolkien',
    status: 'disponível',
  },
];
console.log('-----------------------------------------------USANDO SOME() para evitar criar livro repetido ==>SOME retorna TRUE or FALSE');
//                                                          USANDO SOME() para evitar criar livro repetido    ==>SOME retorna TRUE or FALSE
const addLivro2 = (lista, novoLivro) => {
  // VERIFICA SE LIVRO EXISTE
  const existe = lista.some((item) => item.title === novoLivro.title);

  // DECIDE O QUE RETORNAR (TERNÁRIO)
  return existe ? lista : [...lista, novoLivro];
};

console.log(
  addLivro2(livros2, {
    title: 'Clean Code',
    author: 'HBO',
    status: 'disponível',
  })
);
