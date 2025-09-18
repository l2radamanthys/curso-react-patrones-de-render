import React from "react";
import { TodoForm } from "../../ui/TodoForm";

function NewTodoPage({ addTodo }) {
  return (
    <TodoForm
      label="Add new Task"
      placeholder="task name"
      submitText="Add"
      submitEvent={() => console.log("llamar a add todo")}
    />
  );
}

export { NewTodoPage };
