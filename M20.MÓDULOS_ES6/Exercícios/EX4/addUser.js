import { users } from './dbAcessos.js';

export function cadastrarNovoUser(nome, senha) {
  //   alert('Por favor preencha os campos abaixo');
  console.log('Nome recebido:', nome);
  console.log('Senha recebida:', senha);
  let novoUser = {
    nome,
    email: `${nome}${nome}.com`,
    senha,
    origem: 'Criado',
  };
  users.push(novoUser);
  //   console.log(users);

  console.log('Usuário criado:', novoUser);
  console.log('Array atualizado:', users);
}
