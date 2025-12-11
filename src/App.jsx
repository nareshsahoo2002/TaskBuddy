import { useEffect, useState } from 'react';
import ProgressTracker from './Component/ProgressTracker.jsx';
import TaskForm from './Component/TaskForm.jsx';
import TaskList from './Component/TaskList.jsx';
import './Style.css';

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
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i != index))
  }

  const clearTasks = () => {
    setTasks([]);
  }
  return (
    <div>
      <header>
      <h1>Welcome to TaskManager</h1>
      <p><i>Your Friendly Task Manager</i></p>
      </header>
      <TaskForm addTask = {addTask}/>
      <TaskList tasks = {tasks}
      updateTask = {updateTask}
      deleteTask = {deleteTask}/>
      <ProgressTracker tasks = {tasks}/>
      {tasks.length>0 && <button className='clear-btn' onClick={clearTasks}>Clear All Task</button>}
      
    </div>
  )
}

export default App
