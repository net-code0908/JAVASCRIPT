let input = document.getElementById('taskInput');
let taskList = document.getElementById('taskList');

// ====== FUNCTION: ADD TASK ======
function addTask() {
    let taskText = input.value.trim();   // remove spaces before/after
    if (taskText === "") return;         // stop if empty

    // create <li>
    let li = document.createElement('li');

    // span holds task text
    span = document.createElement('span');
    span.textContent = taskText;
    span.onclick = () => {
        li.classList.toggle('completed');  // toggle strike-through
    };

    // delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = "X";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => li.remove();

    // put span and button inside li
    li.appendChild(span);
    li.appendChild(delBtn);

    // add li into <ul>
    taskList.appendChild(li);

    // clear input
    input.value = "";
}