import React from "react";
import "./TodoForm.css";
import { useNavigate } from "react-router-dom";

function TodoForm(props) {
  const navigate = useNavigate();
  const [newTodoValue, setNewTodoValue] = React.useState("");
  const [formError, setFormError] = React.useState(false);
  const todoTextInput = React.useRef(null);

  // React.useEffect(() => {
  //   setNewTodoValue(props.todoText);
  // }, []);

  const onSubmit = (event) => {
    event !== null && event.preventDefault();
    if (newTodoValue.length > 5) {
      props.submitEvent(newTodoValue);
      navigate("/");
    } else {
      setFormError(true);
    }
  };

  const onCancel = () => {
    setNewTodoValue("");
    navigate("/");
  };

  const onChange = (event) => {
    const text = event.target.value;
    if (formError && text.length > 5) {
      setFormError(false);
    }
    setNewTodoValue(text);
  };

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      onSubmit(newTodoValue);
    }
  };

  React.useEffect(() => {
    if (todoTextInput.current) {
      todoTextInput.current.focus();
    }
  }, []);

  return (
    <form onSubmit={onSubmit}>
      <label>{props.label}</label>
      <textarea
        placeholder={props.placeholder}
        ref={todoTextInput}
        value={newTodoValue}
        onChange={onChange}
        onKeyDown={onKeyDown}
      ></textarea>

      <div className="TodoForm-buttonContainer">
        <button
          type="button"
          onClick={onCancel}
          className="TodoForm-button TodoForm-button--cancel"
        >
          Cancel
        </button>
        <button type="submit" className="TodoForm-button TodoForm-button--add">
          {props.submitText}
        </button>
      </div>

      {formError && (
        <div className="TodoForm-formError"> Task name is not valid.</div>
      )}
    </form>
  );
}

export { TodoForm };
