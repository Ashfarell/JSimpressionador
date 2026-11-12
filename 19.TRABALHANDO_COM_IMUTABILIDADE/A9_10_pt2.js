const tasks = [
  { task: 'fazer compra', id: 10, status: 'incomplete' },
  { task: 'lavar roupa', id: 7, status: 'incomplete' },
  { task: 'reforma casa', id: 13, status: 'complete' },
];

// Exemplo 1 - CRIAR NOVO OBJETO COM NOVA PROPRIEDADE DENTRO DA FUNÇÃO
//              Usamos RETURN na arrow function pq usamos {}
const novaLista = (tasks) => {
  return [...tasks, { task: 'cozinhar', id: 10, status: 'completed' }];
};

console.log('lista original ', tasks);
console.log('nova lista ', novaLista(tasks));

//Exemplo 2 - CRIAR NOVO OBJETO COM NOVA PROPRIEDADE DENTRO DA FUNÇÃO
//              Não usamos RETURN na arrow function pq n/ usamos {}

//novaListaB (arrow function) é criada e recebe 2 PARÂMETROS   + newTask
const novaListaB = (lista, novaTarefa) => [...lista, { task: novaTarefa, id: Math.random(), status: 'completed', level: 'hard' }];

const newTask = novaListaB(tasks, 'ir nadar'); //executamos novaListaB e passamos seus ARGUMENTOS!!!
console.log('lista criada novaListaB', newTask);

//verificar ID igual??           -- completeTask (arrow function) recebe 2 parâmetros + completedTask
const completeTask = (lista, id) => {
  return lista.map((task) => (task.id === id ? { ...task, status: 'completed' } : task));
};

const completedTask = completeTask(tasks, 10);
console.log('completedTask', completedTask);

// EX CHATGPT
