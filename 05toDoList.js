const input = document.getElementById('taskInput');
const ul = document.getElementById('taskList');

// Criar o elemento do contador dinamicamente
const counterDiv = document.createElement('div');
counterDiv.id = 'counter';
document.getElementById('container').appendChild(counterDiv);

// 1. Carregar tarefas salvas ou iniciar array vazio
let tasks = JSON.parse(localStorage.getItem('minhasTarefas')) || [];

// Função para salvar no LocalStorage e atualizar tela
function updateApp() {
  localStorage.setItem('minhasTarefas', JSON.stringify(tasks));
  renderTasks();
}

// Função para renderizar a lista
function renderTasks() {
  ul.innerHTML = '';
  let completedCount = 0;

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    if (task.done) {
      li.classList.add('completed');
      completedCount++;
    }

    // Conteúdo da tarefa
    li.innerHTML = `<span>${task.text}</span>`;
    
    // Clique para alternar concluída/pendente
    li.querySelector('span').onclick = () => {
      tasks[index].done = !tasks[index].done;
      updateApp();
    };

    // Botão de remover
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Excluir';
    removeBtn.classList.add('btn-remove');
    removeBtn.onclick = () => {
      tasks.splice(index, 1);
      updateApp();
    };

    li.appendChild(removeBtn);
    ul.appendChild(li);
  });

  // Atualizar contador
  counterDiv.innerHTML = `
    <span>Total: ${tasks.length}</span>
    <span>Concluídas: ${completedCount}</span>
  `;
}

// Função para adicionar tarefa
function addTask() {
  const text = input.value.trim();
  
  if (text !== '') {
    tasks.push({ text: text, done: false });
    input.value = '';
    input.focus();
    updateApp();
  } else {
    alert("Digite uma tarefa válida!");
  }
}

// Escutar tecla Enter
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

// Renderização inicial
renderTasks();