import { useState } from 'react'
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskliSt';
import TaskCounter from './components/TaskCounter';
import './App.css'

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    if (filter === 'completed') return task.completed;
    if (filter === 'active') return !task.completed;
    return true;
  });

  return (
      <div className="app">
        <h1>Task Manager</h1>
        <TaskForm onAddTask={addTask} />
        <TaskCounter tasks={tasks} filter={filter} setFilter={setFilter} />
        {filteredTasks.length === 0 ? (
          <p>No tasks yet!</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        )}
      </div>
  );
}

export default App
