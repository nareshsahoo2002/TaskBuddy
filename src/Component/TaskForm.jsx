import { useState } from 'react';
const TaskForm = ({addTask}) => {
  let[task, setTask] = useState("");
  let[priority, setpriority] = useState("Medium");
  let[category, setCategory] = useState("General");

  const handlesubmit = (e)=>
  {
    e.preventDefault();
    addTask({text:task, priority, category, completed:false })
    setTask(" ");
    setpriority("Medium");
    setCategory("General");
  }

  return (
    <div>
      <form className='task-form' onSubmit={handlesubmit}>
         <div id='inp'>
          <input type='text' value={task} placeholder='Enter tha Task' onChange={(e)=>setTask(e.target.value)}></input>
          <button type='submit'>Add task</button>
         </div>
         {/* <h1>{task} {priority} {category}</h1> */}
         <div id='btns'>
           <select value={priority} onChange={(e)=>setpriority(e.target.value)}>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
           </select>

           <select value={category} onChange={(e)=>setCategory(e.target.value)}>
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
