
document.addEventListener('DOMContentLoaded', ()=>{
  
    const todoInput = document.getElementById('todoInput');
    const addButton = document.getElementById('addTodo');
    const todoList = document.getElementById('todoList');
    
    const todos = JSON.parse(localStorage.getItem('todos')) || [];

    function saveTodos(){
        localStorage.setItem("todos", JSON.stringify(todos))
    }

    function renderTodos(){
        todoList.innerHTML="";

        todos.forEach((todo,index) => {
            const li = document.createElement("li");

            li.className = "flex items-center justify-between bg-gray-50 p-3 rounded-md shodow-sm";
            li.innerHTML = `
            <div class="flex items-center space-x-2">
                <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-500 " ${todo.completed ? 'checked' : ''} data-index="${index}">
                <span class="${todo.completed ? 'line-through text-gray-500' : ''}">${todo.text}</span></div
                <div class="space-x-2">
                <button class=" edit-btn text-blue-700">Edit </button>
                <button class="delete-btn text-red-700">Delete</button>
                </div>
                `;

                const checkbox = li.querySelector('input[type="checkbox"]');
                checkbox.addEventListener('change', ()=> {
                    todo.completed = checkbox.checked;
                    saveTodos();
                    renderTodos();
                })

                const editButton = li.querySelector('.edit-btn');
                editButton.addEventListener('click', () => {
                    const newText = prompt("Edit your todo:", todo.text);
                    if (newText !== null) {
                        todo.text = newText.trim();
                        saveTodos();
                        renderTodos();
                    }
                });

                const deleteButton = li.querySelector('.delete-btn');
                deleteButton.addEventListener('click', () => {
                    todos.splice(index, 1);
                    saveTodos();
                    renderTodos();
                });

            todoList.appendChild(li);

        });
    }

    addButton.addEventListener('click', () => {
        const todoText = todoInput.value.trim();
        if (todoText) {
            todos.push({ text: todoText, completed: false });
            saveTodos();
            renderTodos();
            todoInput.value = '';
            saveTodos();
            renderTodos();
        }
    });

    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addButton.click();
        }
    });

    renderTodos();
})