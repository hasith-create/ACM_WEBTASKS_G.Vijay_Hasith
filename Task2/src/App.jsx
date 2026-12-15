import { useState } from 'react';
import TaskCard from './components/TaskCard';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      subject: 'Discrete Math',
      topic: 'Consistent Statements',
      goal: 'Solve 15 problems',
      status: false,
      completion: false,
    },
    {
      id: 2,
      subject: 'OOPS',
      topic: 'Introduction to java',
      goal: 'Revise notes',
      status: true,
      completion: true,
    },
  ]);

  // DELETE: Removes the task matching the clicked id
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // UPDATE (Toggle Status): Flips Completed / Pending for that id
  const toggleStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: !task.status } : task
      )
    );
  };

  return (
    <div className="app-container">
      <h1>Study Planner</h1>

      <div className="tasklist">
        {tasks.length === 0 && (
          <p>No study tasks yet. Add one to get started!</p>
        )}
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={deleteTask}
            onToggleStatus={toggleStatus}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
