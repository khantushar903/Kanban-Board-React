import { useState } from "react";
import Navbar from "../components/Navbar";
import Board from "../components/Board";
import AddTaskModal from "../components/AddTaskModal";
import useLocalStorage from "../hooks/useLocalStorage";
import initialTasks from "../data/initialTasks";
import "../assets/styles/kanban.css";

const Kanban = () => {
  // Task state with localStorage persistence
  const [tasks, setTasks] = useLocalStorage("tasks", initialTasks);

  // Modal visibility state
  const [isModalVisible, setIsModalVisible] = useState(false);

  // Add new task (always to "todo")
  const addTask = (task) => {
    setTasks((prev) => ({
      ...prev,
      todo: [...prev.todo, task],
    }));
  };

  // Delete task from a column
  const deleteTask = (column, taskId) => {
    setTasks((prev) => ({
      ...prev,
      [column]: prev[column].filter((task) => task.id !== taskId),
    }));
  };

  // Move task from one column to another (drag & drop)
  const moveTask = (from, to, task) => {
    setTasks((prev) => ({
      ...prev,
      [from]: prev[from].filter((t) => t.id !== task.id),
      [to]: [...prev[to], task],
    }));
  };

  // Open/close modal
  const openModal = () => setIsModalVisible(true);
  const closeModal = () => setIsModalVisible(false);

  return (
    <>
      {/* Top Navbar */}
      <Navbar onOpenModal={openModal} />

      {/* Board with columns and tasks */}
      <Board
        tasks={tasks}
        onMoveTask={moveTask}
        onDeleteTask={deleteTask}
      />

      {/* Modal for adding new task */}
      <AddTaskModal
        visible={isModalVisible}
        onClose={closeModal}
        onAddTask={addTask}
      />
    </>
  );
};

export default Kanban;
