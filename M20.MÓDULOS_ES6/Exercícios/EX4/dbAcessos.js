export const users = [
  { nome: 'Jean', email: 'jean@jean.com', senha: 123456, origem: 'FAKE' },
  { nome: 'Igor', email: 'igor@igor.com', senha: 12334, origem: 'FAKE' },
  { nome: 'Maria', email: 'maria@maria.com', senha: 2323232, origem: 'FAKE' },
  { nome: 'Dan', email: 'dan@dan.com', senha: 2332, origem: 'FAKE' },
];

//                      VERIFICAR LOGIN - Solução com for
function validarLogin(lista, user, senha) {
  let checkUser = false;

  //1º FOR percorre nome
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].nome === user && lista[i].senha === senha) {
      checkUser = true;
      break;
    }
  }
  // console.log(checkUser);
  return checkUser;
}
// console.log(validarLogin(users, 'Maria', 2323232));

//                            VERIFICAR LOGIN - Solução com some()
let verificarAcesso = users.some((item) => item.nome.toLocaleLowerCase() === 'dan'.toLocaleLowerCase() && item.senha === 2332);
// console.log(verificarAcesso);

//                            VERIFICAR LOGIN - Solução com some() REUTILIZÁVEL
export function verificarAcesso2(lista, nome, senha) {
  let verificar = lista.some((item) => item.nome.toLocaleLowerCase() === nome.toLocaleLowerCase() && item.senha === senha);
  return verificar;
}

// console.log(verificarAcesso2(users, 'maria', 2323232));
