import React from "react";
import { TodoForm } from "../../ui/TodoForm";
import { useTodos } from "../useTodos";

function NewTodoPage() {
  const { stateUpdaters } = useTodos();
  const { addTodo } = stateUpdaters;
  return (
    <TodoForm
      label="Add new Task"
      placeholder="task name"
      submitText="Add"
      submitEvent={(newText) => addTodo(newText)}
    />
  );
}

export { NewTodoPage };
