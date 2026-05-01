let taskname = document.getElementById('taskname');
let btn = document.getElementById('btn');
let output = document.getElementById('output');
let count = document.getElementById('count');

let lists = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  output.innerHTML = '';
  lists.forEach((task, index) => {
    let div = document.createElement('li');
    let button = document.createElement('button');
    div.classList.add('li');
    button.classList.add('button')
    
    button.textContent = 'delete';
    button.addEventListener('click', () => {
      lists.splice(index, 1);
      localStorage.setItem('tasks', JSON.stringify(lists));
      renderTasks();
    });

    // strikethrough when task is clicked
    div.addEventListener('click', () => {
      div.style.textDecoration = 'line-through';
    });

    div.innerText = task;
    div.appendChild(button);
    output.appendChild(div);
  });
}

renderTasks();

btn.addEventListener('click', function() {
  let task = taskname.value;
  if (task === '') {
    alert('input task');
  } else {
    lists.push(task);
    count.innerText= lists.length +  'Tasks';
    taskname.value = '';
    localStorage.setItem('tasks', JSON.stringify(lists));
    renderTasks();
  }
});
let btnn = document.getElementById('clear')
btnn.addEventListener('click', ()=>{ lists = []
  localStorage.setItem('tasks', JSON.stringify(lists));
  output.innerHTML='';
  renderTasks();
});
