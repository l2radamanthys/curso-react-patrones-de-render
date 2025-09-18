import React from "react";
import { TodoForm } from "../../ui/TodoForm";
import { useLocation, useParams } from "react-router-dom";
import { useTodos } from "../useTodos";

function EditTodoPage() {
  const location = useLocation();
  const params = useParams();
  const todoId = Number(params.id);
  const { state, stateUpdaters } = useTodos();
  const { updateTodo } = stateUpdaters;
  const { loading, getTodo } = state;

  let todoText;
  if (location.state?.todo) {
    todoText = location.state.todo.text;
  } else if (loading) {
    return <p>Loading...</p>;
  } else {
    todoText = getTodo(todoId).text;
  }

  return (
    <TodoForm
      label="Edit Task"
      placeholder="task name"
      defaultTodoText={todoText}
      submitText="Edit"
      submitEvent={(newText) => updateTodo(todoId, newText)}
    />
  );
}

export { EditTodoPage };
