import { CButton } from "@coreui/react";

const Navbar = ({ onOpenModal }) => {
  return (
    <nav className="navbar">
      <div className="left">Kanban</div>
      <div className="right">
        <CButton color="primary" onClick={onOpenModal}>
          Add New Task
        </CButton>
      </div>
    </nav>
  );
};

export default Navbar;
