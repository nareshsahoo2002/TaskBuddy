import { useState } from 'react'
import ProgressTracker from './Component/ProgressTracker.jsx'
import TaskForm from './Component/TaskForm.jsx'
import TaskList from './Component/TaskList.jsx'
const App = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) =>{
    setTasks(task);
  }
  return (
    <div>
      <header>
      <h1>Welcome to TaskBuddy</h1>
      <p><i>Your Friendly Task Manager</i></p>
      </header>
      <TaskForm addTask = {addTask}/>
      <TaskList/>
      <ProgressTracker/>
      <button>Clear All Task</button>
    </div>
  )
}

export default App
