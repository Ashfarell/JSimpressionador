const lista = [5, 2, 10, 25];

//CRIANDO CÓPIA
const copia = [...lista, 100];
console.log(lista);
console.log(copia);

//ATUALIZANDO CÓPA
copia[0] = 200;
console.log(lista);
console.log(copia);

copia.push(150);
console.log('lista original ', lista);
console.log('lista com push ', copia);

copia.pop();
console.log(copia);

//FILTER
const filtrar = lista.filter((p) => p !== 25);
console.log('lista original ', lista);
console.log('lista filtrada ', filtrar);

//MAP
const transformar = lista.map((p) => p * 2);
console.log('lista original ', lista);
console.log('lista transformada com map ', transformar);

const transformar2 = lista.map((p) => (p === 5 ? 10 : p));
console.log(transformar2);

//  OBJETO COMPLEXO
const objeto = [
  { nome: 'notebook', id: Math.random().toFixed(2), preco: 100 },
  { nome: 'mouse', id: Math.random().toFixed(2), preco: 55 },
  { nome: 'tela', id: Math.random().toFixed(2), preco: 83 },
];
console.log(objeto);

//  Criando cópia
const [...novaLista] = objeto; //          ==> CÓPIA
console.log('objeto original ', objeto);
console.log('lista copiada ', novaLista);

//  Add item
const novoObjeto = { nome: 'cabo', id: Math.random().toFixed(2), preco: 85 }; // ==> NOVO ITEM

const listaAtualizada = [...objeto, novoObjeto]; // ==> CRIANDO NOVA LISTA E ADD NOVO ITEM
console.log('lista com novo item ', listaAtualizada);

//OBJETO COMPLEXO 2
const objeto2 = [
  { nome: 'carro', id: 2, preco: 100 },
  { nome: 'moto', id: 3, preco: 55 },
  { nome: 'caminhão', id: 4, preco: 83 },
];
const removerFilter = objeto2.filter((p) => p.id !== 4);
console.log('lista c/ produto removido', removerFilter);
