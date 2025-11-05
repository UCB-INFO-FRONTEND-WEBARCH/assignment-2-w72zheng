import { useState } from 'react'
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskCounter from './components/TaskCounter';
import './App.css'

import menuIcon from './assets/menu_icon.png';
import searchIcon from './assets/search_icon.png';
import checkIcon from './assets/check_icon.png';
import inboxIcon from './assets/inbox_icon.png';
import calendarIcon from './assets/calendar_icon.png';
import upcomingIcon from './assets/upcoming_icon.png';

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

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;

  return (
    <>
      {/* A1 Header */}
      <header id="main-header">
        <div className="header-left">
          <img src={menuIcon} alt="Menu" className="menu-icon" />
          <div className="search-container">
            <span className="search-icon">
              <img src={searchIcon} alt="Search" />
            </span>
            <input type="text" placeholder="Quick Find" className="quick-find" />
          </div>
        </div>
        <div className="header-right">
          <img src={checkIcon} alt="Check" className="check-icon" />
          <span className="task-counter">{completedTasks}/{totalTasks}</span>
        </div>
      </header>

      <div className="container">
        {/*A1 Navbar */}
        <nav id="navbar">
          <ul>
            <li>
              <img src={inboxIcon} alt="Inbox" className="inbox-icon" />
              Inbox
              <span className="nav-count">{tasks.filter(t => !t.completed).length}</span>
            </li>
            <li>
              <img src={calendarIcon} alt="Today" className="calendar-icon" />
              Today
              <span className="nav-count">{tasks.filter(t => !t.completed).length}</span>
            </li>
            <li>
              <img src={upcomingIcon} alt="Upcoming" className="upcoming-icon" />
              Upcoming
            </li>
          </ul>
        </nav>

        {/* A1 Main Content */}
        <main id="main-content">
          <h1>Inbox</h1>
          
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
        </main>
      </div>
    </>
  );
}

export default App