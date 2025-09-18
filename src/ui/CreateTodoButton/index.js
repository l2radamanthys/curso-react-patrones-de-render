import "./CreateTodoButton.css";

function CreateTodoButton({ onClick }) {
  return (
    <button className="CreateTodoButton" onClick={onClick}>
      Add Task
    </button>
  );
}

export { CreateTodoButton };
