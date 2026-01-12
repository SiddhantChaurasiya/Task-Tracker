import TaskItem from "./TaskItem";

const TaskList = ({ tasks, toggleTaskStatus }) => {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTaskStatus={toggleTaskStatus}
        />
      ))}
    </ul>
  );
};

export default TaskList;
