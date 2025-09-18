import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "./home/HomePage";
import { EditTodoPage } from "./edit/EditTodoPage";
import { NewTodoPage } from "./new/NewTodoPage";
import { Error404Page } from "./error404/Error404Page";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/new" element={<NewTodoPage />} />
        <Route path="/edit/:id" element={<EditTodoPage />} />
        <Route path="*" element={<Error404Page />} />
      </Routes>
    </HashRouter>
  );
}

export { App };
