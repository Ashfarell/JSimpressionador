// 5. O operador Spread (espalhamento)
// >Gerar uma cópia do item
// >Alteração da cópia não altera o original!
// >Alterar a original ou cópia não altera a outra

console.log('EXEMPLO 1');
let lista = [5, 8, 20, 35, 42, 18];

let copiaA = [...lista]; //Usando OPERADOR SPREAD ==>CÓPIA

console.log(lista);
console.log(copiaA);

copiaA[0] = 100; //       ALTERAÇÃO DA CÓPIA NÃO ALTERA O ORIGINAL
console.log(lista);
console.log(copiaA);

let copiaB = lista; //  CÓPIA DO ORIGINAL
console.log(copiaB);

copiaB[0] = 200; //     ALTERAR A CÓPIA ALTERA O ORIGINAL
console.log(lista);
console.log(copiaB);
console.log(copiaA);

console.log('EXEMPLO 2');
let objeto = {
  nome: 'Jean',
  idade: 38,
};

let objetoA = { ...objeto, cidade: 'SP' };

console.log(objeto);
console.log(objetoA);
