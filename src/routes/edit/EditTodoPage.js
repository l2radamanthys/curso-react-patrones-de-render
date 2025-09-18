import React from "react";
import { TodoForm } from "../../ui/TodoForm";
import { useParams } from "react-router-dom";
import { useTodos } from "../useTodos";

function EditTodoPage() {
  const params = useParams();
  const todoId = Number(params.id);
  const { stateUpdaters } = useTodos();
  const { updateTodo } = stateUpdaters;
  return (
    <TodoForm
      label="Edit Task"
      placeholder="task name"
      submitText="Edit"
      submitEvent={(newText) => updateTodo(todoId, newText)}
    />
  );
}

export { EditTodoPage };
