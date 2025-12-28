const TaskCard = ({ task, columnKey, onDelete }) => {
  // When drag starts
  const handleDragStart = (e) => {
    e.dataTransfer.setData("task", JSON.stringify(task));
    e.dataTransfer.setData("fromColumn", columnKey);
  };

  return (
    <div
      className="task"
      draggable
      onDragStart={handleDragStart}
    >
      <h2>{task.title}</h2>
      <p>{task.desc}</p>

      <button onClick={() => onDelete(columnKey, task.id)}>
        Delete
      </button>
    </div>
  );
};

export default TaskCard;
