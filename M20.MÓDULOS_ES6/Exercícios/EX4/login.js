export function verificarAcesso2(lista, nome, senha) {
  let verificar = lista.some((item) => item.nome.toLocaleLowerCase() === nome.toLocaleLowerCase() && item.senha === senha);
  return verificar;
}
