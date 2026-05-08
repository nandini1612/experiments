// Basic Types
let userName: string = "John Doe";
let age: number = 25;
let isActive: boolean = true;
let hobbies: string[] = ["reading", "coding", "gaming"];
let mixedArray: (string | number)[] = ["hello", 42, "world"];

// Interface
interface User {
    id: number;
    name: string;
    email: string;
    age?: number; // Optional property
}

// Class
class Student implements User {
    id: number;
    name: string;
    email: string;
    age?: number;
    private grades: number[] = [];

    constructor(id: number, name: string, email: string, age?: number) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.age = age;
    }

    addGrade(grade: number): void {
        if (grade >= 0 && grade <= 100) {
            this.grades.push(grade);
        }
    }

    getAverage(): number {
        if (this.grades.length === 0) return 0;
        const sum = this.grades.reduce((a, b) => a + b, 0);
        return sum / this.grades.length;
    }

    getInfo(): string {
        return `${this.name} (${this.email}) - Average: ${this.getAverage().toFixed(2)}`;
    }
}

// Generic Function
function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

// Enum
enum Status {
    Active = "ACTIVE",
    Inactive = "INACTIVE",
    Pending = "PENDING"
}

// Type Alias
type Point = {
    x: number;
    y: number;
};

// Union Types
function formatId(id: string | number): string {
    return `ID: ${id}`;
}

// DOM Manipulation with TypeScript
class TodoApp {
    private todos: string[] = [];
    private todoList: HTMLUListElement;
    private todoInput: HTMLInputElement;
    private addButton: HTMLButtonElement;

    constructor() {
        this.todoList = document.getElementById('todoList') as HTMLUListElement;
        this.todoInput = document.getElementById('todoInput') as HTMLInputElement;
        this.addButton = document.getElementById('addBtn') as HTMLButtonElement;

        this.addButton.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e: KeyboardEvent) => {
            if (e.key === 'Enter') this.addTodo();
        });
    }

    private addTodo(): void {
        const todoText = this.todoInput.value.trim();
        if (todoText) {
            this.todos.push(todoText);
            this.renderTodos();
            this.todoInput.value = '';
        }
    }

    private renderTodos(): void {
        this.todoList.innerHTML = '';
        this.todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.textContent = todo;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = () => this.deleteTodo(index);
            
            li.appendChild(deleteBtn);
            this.todoList.appendChild(li);
        });
    }

    private deleteTodo(index: number): void {
        this.todos.splice(index, 1);
        this.renderTodos();
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();

    // Demo: Create and display student
    const student = new Student(1, "Alice Smith", "alice@example.com", 20);
    student.addGrade(85);
    student.addGrade(92);
    student.addGrade(88);

    const output = document.getElementById('output');
    if (output) {
        output.innerHTML = `
            <h3>TypeScript Demo Output</h3>
            <p><strong>Student Info:</strong> ${student.getInfo()}</p>
            <p><strong>First Hobby:</strong> ${getFirstElement(hobbies)}</p>
            <p><strong>Status:</strong> ${Status.Active}</p>
            <p><strong>Formatted ID:</strong> ${formatId(12345)}</p>
        `;
    }
});