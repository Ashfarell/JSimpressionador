const pacotes = [
  { destino: 'Paris', preco: 3500, vagasDisponiveis: true },
  { destino: 'Nova York', preco: 4200, vagasDisponiveis: false },
  { destino: 'Rio de Janeiro', preco: 1500, vagasDisponiveis: true },
];

// Exercício 1: Você possui uma lista de pacotes de viagem que contém informações sobre o
// destino e o preço. Utilize o forEach para percorrer essa lista e exibir no terminal o nome de
// cada destino acompanhado do seu respectivo preço.

pacotes.forEach((item) => {
  console.log(`${item.destino} R$${item.preco.toFixed(2)}`);
});

//TESTE forEach + Condicional
pacotes.forEach((item) => {
  if (item.vagasDisponiveis) {
    console.log(`${item.destino} R$${item.preco.toFixed(2)}`);
  }
});

console.log('FIM EX1------------------------------------------------------------------------------------------------------------');

// Exercício 2: Você precisa informar a disponibilidade de vagas para cada pacote. Para isso,
// utilize o forEach para percorrer a mesma lista e exibir no terminal o nome de cada destino,
// seguido da informação de se há vagas disponíveis ou se estão esgotadas.

pacotes.forEach((item) => {
  if (item.vagasDisponiveis) {
    console.log(`Destino: ${item.destino} - Disponível`);
  } else {
    console.log(`Destino: ${item.destino}: Vagas esgotadas`);
  }
});

console.log('FIM EX2------------------------------------------------------------------------------------------------------------');

// Exercício 3: Conte quantos destinos têm vagas disponíveis. Utilize o forEach para verificar a disponibilidade de cada pacote e armazene a contagem.
// Exiba no terminal o total de destinos e quais destinos possuem vagas disponíveis.

let dispo = 0;
let destinoDispo = [];
pacotes.forEach((item) => {
  if (item.vagasDisponiveis) {
    dispo++;
    destinoDispo.push(item.destino);
  }
});
console.log(`O total de destinos disponível é ${dispo}. Os destinos disponíveis são: ${destinoDispo}`);

console.log('FIM EX3------------------------------------------------------------------------------------------------------------');

const medicamentos = [
  { nome: 'Paracetamol', estoque: 150, preco: 5.99 },
  { nome: 'Amoxicilina', estoque: 80, preco: 9.5 },
  { nome: 'Ibuprofeno', estoque: 0, preco: 7.8 },
];

// Exercício 4: Atualizando Estoque de Produtos
// ❖ Estruture sua página HTML com uma lista não ordenada onde os medicamentos serão exibidos.
// ❖ Utilize o forEach para iterar sobre o array de medicamentos.
// ❖ Para cada medicamento, adicione um item à lista que mostre o nome do medicamento e a quantidade em estoque.

// P/ CRIAR HTML
let espacoMedicamentos = document.querySelector('.espacoMedicamentos');

console.log('EX4 A)Sem criar Array----------------------------------------------------------------------------------------------');
//        Criando HTML
let div1 = document.createElement('div');
div1.id = 'minhaDiv1';
let textoEx4 = document.createElement('p');

textoEx4.textContent = 'Exercício4';
textoEx4.id = 'textoEx4';
div1.appendChild(textoEx4);

//        forEach
medicamentos.forEach((item) => {
  console.log(`Medicamento: ${item.nome} - Estoque: ${item.estoque}`);

  espacoMedicamentos.appendChild(div1);
  let test1 = document.createElement('p');
  test1.textContent = `Medicamento: ${item.nome} - Estoque: ${item.estoque}`;
  div1.appendChild(test1);
});

console.log('EX4 B)Com criar Array----------------------------------------------------------------------------------------------');
let listaMedicamentos = [];
medicamentos.forEach((item) => {
  listaMedicamentos.push('Nome: ' + item.nome + ' - Estoque: ' + item.estoque);
});
console.log(listaMedicamentos);

console.log('FIM EX4------------------------------------------------------------------------------------------------------------');
// Exercício 5: Exibindo Preços dos Medicamentos
// ❖ Adicione uma nova lista não ordenada à sua página HTML para exibir os preços.
// ❖ Utilize o forEach para percorrer o array de medicamentos novamente.
// ❖ Para cada medicamento, adicione um item à nova lista que mostre o nome do medicamento e seu preço.
console.log('EX5 A)Sem criar Array----------------------------------------------------------------------------------------------');

//      Criando HTML
let div2 = document.createElement('div');
let textoEx5 = document.createElement('p');
textoEx5.textContent = 'Exercício5';
textoEx5.id = 'textoEx5';
div2.appendChild(textoEx5);
//          forEach
medicamentos.forEach((item) => {
  console.log('Nome: ' + item.nome + ' - Preço ' + 'R$' + item.preco);

  div2.id = 'minhaDiv2';
  espacoMedicamentos.appendChild(div2);
  let test2 = document.createElement('p');
  test2.textContent = 'Nome: ' + item.nome + ' - Preço ' + 'R$' + item.preco;
  div2.appendChild(test2);
});

console.log('EX5 B)Com criar Array----------------------------------------------------------------------------------------------');

let medicamentosPreco = [];
medicamentos.forEach((item) => {
  medicamentosPreco.push('Nome: ' + item.nome + ' - Preço: ' + 'R$' + item.preco);
});
console.log(medicamentosPreco);

console.log('FIM EX5------------------------------------------------------------------------------------------------------------');

// Exercício 6: Exibindo Medicamentos em falta
// ❖ Crie um espaço na sua página HTML onde os nomes dos medicamentos em falta serão exibidos.
// ❖ Utilize o forEach para iterar sobre o array de medicamentos.
// ❖ Para cada medicamento, verifique se o estoque está zerado e, se estiver, armazene o nome do medicamento.
// ❖ No final, exiba a quantidade de medicamentos em falta e liste seus nomes na interface

let contarMedicamentosEmFaltaA = 0;
console.log('EX6 A) Sem array------------------------------------------------------------------------------------------------------------');

//        Criando HTML
let div3 = document.createElement('div');
div3.id = 'minhaDiv3';
espacoMedicamentos.appendChild(div3);
let textoEx6 = document.createElement('p');
textoEx6.textContent = 'Exercício6';
textoEx6.id = 'textoEx6';
div3.appendChild(textoEx6);
//      forEach
medicamentos.forEach((item) => {
  if (item.estoque <= 0) {
    contarMedicamentosEmFaltaA++;
  }
});

console.log('Total de medicamentos em falta: ' + contarMedicamentosEmFaltaA);
let test3 = document.createElement('p');
test3.textContent = 'Total de medicamentos em falta: ' + contarMedicamentosEmFaltaA;
div3.append(test3);

console.log('EX6 B) com array------------------------------------------------------------------------------------------------------------');
let medicamentosEmFaltaB = [];
let totalMedicamentosEmFalta = 0;
medicamentos.forEach((item) => {
  if (item.estoque <= 0) {
    medicamentosEmFaltaB.push('Nome: ' + item.nome + ' ' + 'Quantidade: ' + item.estoque);
    totalMedicamentosEmFalta++;
  }
});
console.log(medicamentosEmFaltaB + ' - Total de medicamentos em falta: ' + totalMedicamentosEmFalta);

console.log(
  'EX6 C) com array + calcular tt sem VAR------------------------------------------------------------------------------------------------------------'
);
let medicamentosEmFaltaC = [];

medicamentos.forEach((item) => {
  if (item.estoque <= 0) {
    medicamentosEmFaltaC.push('Nome: ' + item.nome + ' ' + 'Quantidade: ' + item.estoque);
  }
});
console.log(medicamentosEmFaltaC + ' - Total de medicamentos em falta: ' + medicamentosEmFaltaC.length);

console.log('FIM EX6------------------------------------------------------------------------------------------------------------');
