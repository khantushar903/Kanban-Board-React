import { useState } from "react";
import TaskCard from "./TaskCard";

const Column = ({
  title,
  columnKey,
  tasks,
  onMoveTask,
  onDeleteTask,
}) => {
  const [isHover, setIsHover] = useState(false);

  // Allow drop
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // When a task is dropped
  const handleDrop = (e) => {
    e.preventDefault();

    const task = JSON.parse(e.dataTransfer.getData("task"));
    const fromColumn = e.dataTransfer.getData("fromColumn");

    if (fromColumn !== columnKey) {
      onMoveTask(fromColumn, columnKey, task);
    }

    setIsHover(false);
  };

  return (
    <div
      className={`task-coloum ${isHover ? "hover-over" : ""}`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragEnter={() => setIsHover(true)}
      onDragLeave={() => setIsHover(false)}
    >
      {/* Column Header */}
      <div className="heading">
        <div className="left">{title}</div>
        <div className="right-count">{tasks.length}</div>
      </div>

      {/* Tasks */}
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          columnKey={columnKey}
          onDelete={onDeleteTask}
        />
      ))}
    </div>
  );
};

export default Column;
