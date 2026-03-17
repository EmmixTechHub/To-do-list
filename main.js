let taskname = document.getElementById('taskname');
let button = document.getElementById('button');
let output = document.getElementById('output');
let lists = [];

button.addEventListener('click', function() {
  let task = taskname.value;
  
  if (task === '') {
    alert('input task');
  } else {
    alert('task added');
    lists.push(task);
    taskname.value = '';  // clears input box
    output.innerHTML = '';
    
    for (let task of lists) {
      output.innerHTML += task + '<hr>' + '<br>';
    }
  }
});