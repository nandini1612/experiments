import { useState } from 'react';

function Todo() {

  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {

    if (task.trim() !== '') {

      setTasks([...tasks, task]);

      setTask('');
    }
  };

  const deleteTask = (index) => {

    const updatedTasks = tasks.filter((_, i) => i !== index);

    setTasks(updatedTasks);
  };

  return (
    <div className="card">

      <h2>Todo App using Hooks</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
        Add Task
      </button>

      <ul>

        {tasks.map((t, index) => (

          <li key={index}>

            {t}

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default Todo;