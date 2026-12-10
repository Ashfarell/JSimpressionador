import { users } from './dbAcessos.js';
export function deleteUser(email) {
  let indice = users.findIndex((item) => item.email === email);
  console.log(`Vamos deletar o usuário ${users.filter((item) => item.email.toLocaleLowerCase() === email).map((item) => item.email)}`);
  //                ***Se user não existir ==> findIndex() pode retornar -1.
  if (indice !== -1) {
    users.splice(indice, 1);
    console.log('Nova lista de usuários', users);
  }

  return indice;
}

// console.log(deleteUser('jean@jean.com'));
