
const TaskList = ({tasks, updateTask, deleteTask}) => {
  const toggleComplete = (index) => () => {
    const updatedTask = {...tasks[index], completed: !tasks[index].completed};
    updateTask(updatedTask, index);
  }
  return (
    <ul className="task-list">
      {tasks.length === 0 ? (

<p>No tasks available. Add some tasks!</p>

):(
      tasks.map((task, index) =>(
       <li key={index} className= {task.completed ? 'completed': ''}>
          <div>
            <span>{task.text}</span>
            <small>{task.priority} , {task.category} </small>
          </div>
          <div>
            <button onClick={toggleComplete(index)}>
              {task.completed ? "Undo" : "completed"}
            </button>
            <button onClick={()=>deleteTask(index)}>delete</button>
          </div>
        </li>
      ))
      )}
    </ul>
  )
}

export default TaskList
