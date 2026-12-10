import { users } from './dbAcessos.js';
import { verificarAcesso2 } from './login.js';
import { cadastrarNovoUser } from './addUser.js';
import { deleteUser } from './deleteUser.js';

let mainDIv = document.getElementById('mainDIv');
let formulario = document.getElementById('formulario');
let campoUser = document.getElementById('campoUser');
// let campoEmail = document.getElementById('campoEmail');
let campoSenha = document.getElementById('campoSenha');
let enviar = document.getElementById('enviar');
let resultados = document.getElementById('resultados');
let formularioCadastro = document.getElementById('formularioCadastro');
let divNovoUser = document.getElementById('divNovoUser');

//              FORM P/ LOGIN
formulario.addEventListener('submit', function (event) {
  //        LIMPAR CAMPO DE RESULTADO
  resultados.innerHTML = '';
  event.preventDefault();
  let user = campoUser.value.trim();
  let senha = Number(campoSenha.value.trim()); //Transofmar em NUMBER

  //        CHECK CAMPOS VAZIOS
  if (user === '' || campoSenha.value.trim() === '') {
    alert('Por favor preencha os campos ');
    campoUser.value = '';
    campoSenha.value = '';
    return;
  }

  //        LIMPAR CAMPOS DE BUSCAR
  campoUser.value = '';
  campoSenha.value = '';

  //          CHECK ACESSOS  ==>dbAcessos
  if (verificarAcesso2(users, user, senha)) {
    formularioCadastro.innerHTML = ''; //       APAGA CAMPO P/ CRIAR NOVO USER
    console.log('Acesso ok');
    let AreaLogin = document.createElement('div');
    AreaLogin.classList.add('areaLogin');
    resultados.appendChild(AreaLogin);
    let msgBoasVindas = document.createElement('p');
    msgBoasVindas.textContent = `Bem vindo ${user}!`;
    AreaLogin.appendChild(msgBoasVindas);
    let mostrarEmail = document.createElement('p');
    AreaLogin.appendChild(mostrarEmail);
    //                      MOSTRAR EMAIL DO USER LOGADO (FILTER +MAP) OU FIND()
    // mostrarEmail.textContent = `Email: ${users.filter((item) => item.nome.toLocaleLowerCase() === user).map((item) => item.email)}`;
    let usuarioLogado = users.find((item) => item.nome.toLocaleLowerCase() === user);
    let userApagar = usuarioLogado.email;
    console.log(userApagar);
    mostrarEmail.textContent = `Email: ${usuarioLogado.email}`;

    //            BOTÕES P/ APAGAR + ATUALIZAR USER
    let deletarUser = document.createElement('button');
    AreaLogin.appendChild(deletarUser);
    let updadteUser = document.createElement('button');
    AreaLogin.appendChild(updadteUser);

    deletarUser.textContent = 'Deletar usuário';
    deletarUser.type = 'button';
    updadteUser.textContent = 'Atualizar usuário';
    updadteUser.type = 'button';
    //                          EVENTO BOTÃO P/ DELETAR USER
    deletarUser.addEventListener('click', function (event) {
      deleteUser(userApagar);
      event.preventDefault();
    });

    //                          EVENTO BOTÃO P/ atualizar USER
    updadteUser.addEventListener('click', function (event) {});
  } else {
    console.log('NOK');
    let msgErroLogin = document.createElement('p');
    msgErroLogin.textContent = 'Dados incorretos. Por favor, verifique novamente.';
    msgErroLogin.id = 'msgErroLogin';
    resultados.appendChild(msgErroLogin);
  }
});

//          FORM P/ NOVO USER
formularioCadastro.addEventListener('submit', function (event) {
  event.preventDefault();
  let espacoNovoUser = document.createElement('div');
  divNovoUser.appendChild(espacoNovoUser);
  //        campo nome
  let labelNome = document.createElement('label');
  labelNome.textContent = 'Nome:';
  let nome = document.createElement('input');
  nome.placeholder = 'Digite seu nome';
  espacoNovoUser.appendChild(labelNome);
  espacoNovoUser.appendChild(nome);
  //          campo senha
  let labelSenha = document.createElement('label');
  labelSenha.textContent = 'Senha:';
  let senha = document.createElement('input');
  senha.placeholder = 'Digite sua senha';
  espacoNovoUser.appendChild(labelSenha);
  espacoNovoUser.appendChild(senha);
  //        campo confirmar Senha
  let labelConfirmarSenha = document.createElement('label');
  labelConfirmarSenha.textContent = 'Senha';
  let confirmarSenha = document.createElement('input');
  confirmarSenha.placeholder = 'Confique sua senha';
  espacoNovoUser.appendChild(labelConfirmarSenha);
  espacoNovoUser.appendChild(confirmarSenha);
  //        botão enviar cadastro
  let botaoCadastrar = document.createElement('button');
  botaoCadastrar.type = 'button'; //                    ==> N/ GERA SUBMIT
  botaoCadastrar.textContent = 'Confirmar dados';
  espacoNovoUser.appendChild(botaoCadastrar);

  //      VERIFICAR DADOS PREENCHIDOS PELO USER  ==> EVENTO BOTÃO
  botaoCadastrar.addEventListener('click', function (event) {
    event.preventDefault();
    if (nome.value.trim() === '' || senha.value.trim() === '' || confirmarSenha.value.trim() === '') {
      let msgErroCadastro = document.createElement('p');
      espacoNovoUser.appendChild(msgErroCadastro);
      msgErroCadastro.textContent = 'Por favor preencha todos os campos';
      msgErroCadastro.id = 'msgErroCadastro';
      alert('Por favor preencha todos os campos');
      return;
    }
    //VERIFICAR SE SENHAS SÃO IGUAIS
    if (senha.value !== confirmarSenha.value) {
      let senhasDiferentes = document.createElement('p');
      senhasDiferentes.textContent = 'As senhas devem ser iguais';
      senhasDiferentes.id = 'senhasDiferentes';
      espacoNovoUser.appendChild(senhasDiferentes);
      return;
    } else {
      let cadastroRealizado = document.createElement('p');
      cadastroRealizado.textContent = 'Cadastro realizado com sucesso';
      espacoNovoUser.appendChild(cadastroRealizado);

      cadastrarNovoUser(nome.value.trim(), senha.value);
    }
  });
});

console.log(verificarAcesso2(users, 'dan', 2332));
