const tasks = [
  { id: 10, task: 'fazer compras', status: 'pending', level: 'easy' },
  { id: 20, task: 'estudar JavaScript', status: 'completed', level: 'hard' },
  { id: 30, task: 'lavar roupa', status: 'pending', level: 'easy' },
  { id: 40, task: 'organizar escritório', status: 'pending', level: 'medium' },
  { id: 50, task: 'ler 20 páginas', status: 'completed', level: 'medium' },
];
// EX01 — Criar uma cópia
// Básico
// Crie uma variável novaLista que seja uma cópia independente do array tasks, utilizando spread.
// Objetivo: entender a diferença entre o array original e a nova referência.

const novaLista = [...tasks, { id: 60, task: 'pescar 100 peixes', status: 'completed', level: 'medium' }];
console.log('cópia com spread', novaLista);

console.log(
  'FIM EX1     CÓPIA COM SPREAD  - CRIANDO CÓPIA DO ARRAY E CRIANDO UM NOVO OBJETO (60)----------------------------------------------------------------------------'
);
// console.log('FIM EX1     CÓPIA COM SPREAD  - CRIANDO CÓPIA DO ARRAY E CRIANDO UM NOVO OBJETO (60)----------------------------------------------------------------------------');

// EX02 — Adicionar uma tarefa
// Básico
// Crie uma função adicionarTarefa(lista, novaTarefa).
// Ela deverá receber uma lista e um novo objeto, retornando um novo array com a tarefa adicionada.
// Objetivo: spread + parâmetros + objetos.
const adicionarTarefa = (lista, novaTarefa) => {
  return [...lista, novaTarefa];
};

const novaTask = adicionarTarefa(tasks, { id: 70, task: 'is pescar', status: 'completed', level: 'medium' }); //armazena o resultado da ARROW FUNCTION em novaTask
console.log(novaTask);

console.log('FIM EX2  - ARROW FUNCTION QUE RECEBE 2 PARÂMETROS + CRIA CÓPIA COM NOVO OBJETO');
// console.log('FIM EX2  - ARROW FUNCTION QUE RECEBE 2 PARÂMETROS + CRIA CÓPIA COM NOVO OBJETO');

// EX03 — Excluir uma tarefa
// Intermediário
// Crie uma função removerTarefa(lista, id).
// Ela deverá receber um array e um ID, retornando uma nova lista sem a tarefa correspondente.
// Objetivo: filter + parâmetros.
const removerTarefa = (lista, id) => {
  return lista.filter((p) => p.id !== id); //  Retorna id !== de 10
};

const eliminarItemPorId = removerTarefa(tasks, 10);
console.log(eliminarItemPorId);

console.log('FIM EX3 -  ARROW FUNCTION QUE RECEBE 2 PARÂMETROS E USA FILTER PARA ELIMINAR ITEM');

// EX04 — Completar uma tarefa
// Intermediário
// Crie uma função completarTarefa(lista, id).
// Ela deverá localizar a tarefa pelo ID e alterar seu status para 'completed', sem modificar o objeto original.
// Objetivo: map + ternário + spread de objeto.

const completarTarefa = (lista, id) => {
  return lista.map((tarefa) => (tarefa.id === id ? { ...tarefa, status: 'completed' } : tarefa));
};

const idTarefaConcluida = completarTarefa(tasks, 10);
console.log(idTarefaConcluida);

console.log('FIM EX4 - CRIANDO ARROW FUNCTION COM 2 PARÂMETROS// AQUI A CÓPIA DO ARRAY É FEITO COM MAP');
// console.log('FIM EX4 - CRIANDO ARROW FUNCTION COM 2 PARÂMETROS// AQUI A CÓPIA DO ARRAY É FEIT COM MAP');

// EX05 — Alterar a prioridade
// Intermediário
// Crie uma função alterarNivel(lista, id, novoNivel).
// Ela deverá localizar uma tarefa e alterar seu level, mantendo todas as outras propriedades.
// Objetivo: spread de objeto + múltiplos parâmetros.

const alterarNivel = (lista, id, novoNivel) => {
  return lista.map((item) => (item.id === id ? { ...item, level: novoNivel } : item));
};

const nivelTarefa = alterarNivel(tasks, 10, 'hard');
console.log(nivelTarefa);

console.log('FIM EX5 - CRIANDO ARROW FUNCTION COM 2 PARÂMETROS// AQUI A CÓPIA DO ARRAY É FEITO COM MAP');
// console.log('FIM EX5 - CRIANDO ARROW FUNCTION COM 2 PARÂMETROS// AQUI A CÓPIA DO ARRAY É FEITO COM MAP');

// EX06 — Filtrar tarefas
// Intermediário
// Crie funções para retornar:
// - Somente tarefas pendentes.
// - Somente tarefas concluídas.
// - Somente tarefas com nível hard.
// Objetivo: filter.

const filtrarLista = (lista, status, status2, level) => {
  return lista.filter((item) => (item.status === status || item.status === status2, item.level === level));
};

const paramFiltroLista = filtrarLista(tasks, 'pending', 'completed', 'hard');
console.log(paramFiltroLista);

console.log('FIM EX6 - CRIANDO ARROW FUNCTION QUE RECEBE 4 PARÂMETROS E UTILIZA FILTER PARA FILTRAR LISTA');
// console.log('FIM EX6 - CRIANDO ARROW FUNCTION QUE RECEBE 4 PARÂMETROS E UTILIZA FILTER PARA FILTRAR LISTA');

// EX07 — Desafio final
// Desafio
// Crie uma sequência que:
// 1. Adicione uma tarefa.
// 2. Altere o nível de outra.
// 3. Complete uma tarefa.
// 4. Exclua uma tarefa.
// Ao final, imprima a lista resultante e confira se tasks continua intacto.

// 1. Adicionar tarefa
const addFinal = adicionarTarefa(tasks, { id: 70, task: 'programar', status: 'completed', level: 'medium' });

// 2. Alterar nível
//TRANSFORMANDO COM MAP SEM USAR FILTER
const alterarNivelB = (lista, level) => {
  return lista.map((item) => ({ ...item, level: level }));
};
const test = alterarNivelB(tasks, 'hard');
console.log(test);
// 3. Completar tarefa
const completarTarefaB = (lista, status) => {
  return lista.map((item) => ({ ...item, status: status }));
};

const executarCompletarTarefaB = completarTarefaB(tasks, 'completed');
console.log(executarCompletarTarefaB);

// 4. Remover tarefa
const removerTarefaB = (lista, id) => {
  return lista.filter((item) => item.id !== id);
};

const executarRemoverTarefaB = removerTarefaB(tasks, 20);
console.log(executarRemoverTarefaB);
