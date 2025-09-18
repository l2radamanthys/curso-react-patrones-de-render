import React from "react";
import { TodoForm } from "../../ui/TodoForm";
import { useParams } from "react-router-dom";

function EditTodoPage() {
  const { id } = useParams();
  return (
    <TodoForm
      label="Edit Task"
      placeholder="task name"
      submitText="Edit"
      submitEvent={() => console.log("llamar a updateTodo")}
    />
  );
}

export { EditTodoPage };
