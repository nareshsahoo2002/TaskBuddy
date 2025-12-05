
const TaskList = ({tasks, updateTask, deleteTask}) => {
  const toggleComplete = (index) => () => {
    const updatedTask = {...tasks[index], completed: !tasks[index].completed};
    updateTask(updatedTask, index);
  }
  return (
    <ul>
      {tasks.map((task, index) =>(
        <li key={index}>
          <div>
            <span>{task.text}</span>
            <small>{task.priority} , {task.category} </small>
          </div>
          <div>
            <button onClick={toggleComplete(index)}>
              {task.completed ? "Undo" : "completed"}
            </button>
            <button>delete</button>
          </div>

        </li>
      )
      )}
    </ul>
  )
}

export default TaskList
