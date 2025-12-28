import { useState } from "react";
import { CModal, CModalBody, CModalHeader, CModalTitle, CButton, CFormInput, CFormTextarea } from "@coreui/react";

const AddTaskModal = ({ visible, onClose, onAddTask }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleAddTask = () => {
    if (!title.trim()) return; // prevent empty title

    const newTask = {
      id: Date.now(), // unique id
      title,
      desc,
    };

    onAddTask(newTask);

    // Reset inputs
    setTitle("");
    setDesc("");

    onClose();
  };

  return (
    <CModal visible={visible} onClose={onClose} alignment="center">
      <CModalHeader>
        <CModalTitle>Add New Task</CModalTitle>
      </CModalHeader>
      <CModalBody className="d-flex flex-column gap-2">
        <CFormInput
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <CFormTextarea
          placeholder="Task Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <CButton color="primary" onClick={handleAddTask}>
          Add Task
        </CButton>
      </CModalBody>
    </CModal>
  );
};

export default AddTaskModal;
