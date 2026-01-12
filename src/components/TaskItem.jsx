const TaskItem = ({ task, toggleTaskStatus }) => {
  return (
    <li className={task.completed ? "completed" : ""}>
      <span>{task.text}</span>
      <button className="button" onClick={() => toggleTaskStatus(task.id)}>
        {task.completed ? "Completed" : "Pending"}
      </button>
    </li>
  );
};

export default TaskItem;
