document.addEventListener('DOMContentLoaded', function() {
    // Grades Calculator
    const gradesInput = document.getElementById('grades');
    const btnCalc = document.getElementById('btn-calc');
    const gradesResult = document.getElementById('grades-result');

    btnCalc.addEventListener('click', function() {
        const input = gradesInput.value.trim();
        if (!input) {
            gradesResult.textContent = 'Пожалуйста, введите оценки';
            gradesResult.style.color = 'red';
            return;
        }

        const gradesArray = input.split(/[\s,]+/).map(grade => parseFloat(grade));
        const validGrades = gradesArray.filter(grade => !isNaN(grade) && grade >= 1 && grade <= 5);

        if (validGrades.length === 0) {
            gradesResult.textContent = 'Пожалуйста, введите допустимые оценки (1-5)';
            gradesResult.style.color = 'red';
            return;
        }

        const sum = validGrades.reduce((total, grade) => total + grade, 0);
        const average = sum / validGrades.length;

        gradesResult.textContent = `Средняя оценка: ${average.toFixed(2)}`;
        gradesResult.style.color = 'green';
    });

    // Temperature Converter
    const tempValue = document.getElementById('temp-value');
    const btnConvert = document.getElementById('btn-convert');
    const tempResult = document.getElementById('temp-result');
    const tempDirRadios = document.querySelectorAll('input[name="temp-dir"]');

    btnConvert.addEventListener('click', function() {
        const temp = parseFloat(tempValue.value);
        if (isNaN(temp)) {
            tempResult.textContent = 'Пожалуйста, введите температуру';
            tempResult.style.color = 'red';
            return;
        }

        const conversionType = document.querySelector('input[name="temp-dir"]:checked').value;
        let result;

        if (conversionType === 'CtoF') {
            result = temp * 9/5 + 32;
            tempResult.textContent = `${temp}°C = ${result.toFixed(1)}°F`;
        } else {
            result = (temp - 32) * 5/9;
            tempResult.textContent = `${temp}°F = ${result.toFixed(1)}°C`;
        }

        tempResult.style.color = 'green';
    });

    // ToDo List
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    // Load todos from localStorage on page load
    loadTodos();

    addBtn.addEventListener('click', function() {
        const taskText = todoInput.value.trim();
        if (taskText) {
            addTodoItem(taskText, false);
            todoInput.value = '';
            saveTodos();
        }
    });

    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addBtn.click();
        }
    });

    function addTodoItem(text, completed = false) {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (completed) {
            li.classList.add('completed');
        }

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = completed;
        checkbox.addEventListener('change', function() {
            li.classList.toggle('completed');
            saveTodos();
        });

        const label = document.createElement('label');
        label.textContent = text;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', function() {
            todoList.removeChild(li);
            saveTodos();
        });

        li.appendChild(checkbox);
        li.appendChild(label);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    }

    function saveTodos() {
        const todos = [];
        const todoItems = todoList.querySelectorAll('.todo-item');
        
        todoItems.forEach(item => {
            const text = item.querySelector('label').textContent;
            const completed = item.classList.contains('completed');
            todos.push({ text, completed });
        });
        
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function loadTodos() {
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
            const todos = JSON.parse(savedTodos);
            todos.forEach(todo => {
                addTodoItem(todo.text, todo.completed);
            });
        }
    }
});