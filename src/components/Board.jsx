import { CRow, CCol } from "@coreui/react";
import Column from "./Column";

const Board = ({ tasks, onMoveTask, onDeleteTask }) => {
  return (
    <CRow className="g-4 px-4 flex-grow-1">
      <CCol>
        <Column
          title="To Do"
          columnKey="todo"
          tasks={tasks.todo}
          onMoveTask={onMoveTask}
          onDeleteTask={onDeleteTask}
        />
      </CCol>

      <CCol>
        <Column
          title="In Progress"
          columnKey="progress"
          tasks={tasks.progress}
          onMoveTask={onMoveTask}
          onDeleteTask={onDeleteTask}
        />
      </CCol>

      <CCol>
        <Column
          title="Done"
          columnKey="done"
          tasks={tasks.done}
          onMoveTask={onMoveTask}
          onDeleteTask={onDeleteTask}
        />
      </CCol>
    </CRow>
  );
};

export default Board;
