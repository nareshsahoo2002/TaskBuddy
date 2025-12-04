import { useState } from 'react';
const TaskForm = () => {
  let[task, setTask] = useState("");
  let[priority, setpriority] = useState("Medium");
  let[category, setCategory] = useState("General");

  const handlesubmit = ()=>
  {
      addTask({text:task, priority, category, completed:false })
  }

  return (
    <div>
      <form className='task-form' onSubmit={handlesubmit}>
         <div id='inp'>
          <input type='text' placeholder='Enter tha Task' onChange={(e)=>setTask(e.target.value)}></input>
          <button type='submit'>Add task</button>
         </div>
         <h1>{task} {priority} {category}</h1>
         <div id='btns'>
           <select onChange={(e)=>setpriority(e.target.value)}>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
           </select>

           <select onChange={(e)=>setCategory(e.target.value)}>
            <option value="general">General</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
           </select>
         </div>
      </form>
    </div>
  )
}

export default TaskForm
