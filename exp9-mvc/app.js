// MODEL
class TodoModel {
    constructor() {
        this.todos = JSON.parse(localStorage.getItem('todos')) || [];
    }

    addTodo(text) {
        const todo = {
            id: Date.now(),
            text: text,
            completed: false
        };
        this.todos.push(todo);
        this.save();
        return todo;
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.save();
    }

    toggleTodo(id) {
        const todo = this.todos.find(todo => todo.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.save();
        }
    }

    getTodos(filter = 'all') {
        switch(filter) {
            case 'active':
                return this.todos.filter(todo => !todo.completed);
            case 'completed':
                return this.todos.filter(todo => todo.completed);
            default:
                return this.todos;
        }
    }

    getStats() {
        return {
            total: this.todos.length,
            active: this.todos.filter(t => !t.completed).length,
            completed: this.todos.filter(t => t.completed).length
        };
    }

    save() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }
}

// VIEW
class TodoView {
    constructor() {
        this.todoList = document.getElementById('todoList');
        this.todoInput = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.totalTasks = document.getElementById('totalTasks');
        this.activeTasks = document.getElementById('activeTasks');
        this.completedTasks = document.getElementById('completedTasks');
    }

    renderTodos(todos) {
        this.todoList.innerHTML = '';
        todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} data-id="${todo.id}">
                <span class="todo-text">${todo.text}</span>
                <button class="delete-btn" data-id="${todo.id}">Delete</button>
            `;
            this.todoList.appendChild(li);
        });
    }

    renderStats(stats) {
        this.totalTasks.textContent = `Total: ${stats.total}`;
        this.activeTasks.textContent = `Active: ${stats.active}`;
        this.completedTasks.textContent = `Completed: ${stats.completed}`;
    }

    getTodoInput() {
        return this.todoInput.value.trim();
    }

    clearInput() {
        this.todoInput.value = '';
    }

    setActiveFilter(filter) {
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
    }
}

// CONTROLLER
class TodoController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.currentFilter = 'all';

        // Bind events
        this.view.addBtn.addEventListener('click', () => this.handleAddTodo());
        this.view.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleAddTodo();
        });

        this.view.todoList.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) {
                this.handleDeleteTodo(parseInt(e.target.dataset.id));
            } else if (e.target.classList.contains('todo-checkbox')) {
                this.handleToggleTodo(parseInt(e.target.dataset.id));
            }
        });

        this.view.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentFilter = btn.dataset.filter;
                this.view.setActiveFilter(this.currentFilter);
                this.updateView();
            });
        });

        // Initial render
        this.updateView();
    }

    handleAddTodo() {
        const text = this.view.getTodoInput();
        if (text) {
            this.model.addTodo(text);
            this.view.clearInput();
            this.updateView();
        }
    }

    handleDeleteTodo(id) {
        this.model.deleteTodo(id);
        this.updateView();
    }

    handleToggleTodo(id) {
        this.model.toggleTodo(id);
        this.updateView();
    }

    updateView() {
        const todos = this.model.getTodos(this.currentFilter);
        const stats = this.model.getStats();
        this.view.renderTodos(todos);
        this.view.renderStats(stats);
    }
}

// Initialize the app
const app = new TodoController(new TodoModel(), new TodoView());