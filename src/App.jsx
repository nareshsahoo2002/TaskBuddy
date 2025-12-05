import { useEffect, useState } from 'react'
import ProgressTracker from './Component/ProgressTracker.jsx'
import TaskForm from './Component/TaskForm.jsx'
import TaskList from './Component/TaskList.jsx'
const App = () => {
  const [tasks, setTasks] = useState([]);
  useEffect(()=>{
    localStorage.setItem("tasks", JSON.stringify(tasks));
  })

  const addTask = (task) =>{
    setTasks([...tasks,task]);
  }
  const updateTask = (updatedTask, index) => {
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }
  const deleteTask = () => {

  }
  return (
    <div>
      <header>
      <h1>Welcome to TaskBuddy</h1>
      <p><i>Your Friendly Task Manager</i></p>
      </header>
      <TaskForm addTask = {addTask}/>
      <TaskList tasks = {tasks}
      updateTask = {updateTask}
      deleteTask = {deleteTask}/>
      <ProgressTracker/>
      <button>Clear All Task</button>
    </div>
  )
}

export default App
