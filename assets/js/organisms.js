

import { createElement } from "./atoms.js";
import {
  createHeader,
  createFooter,
  createTodoInput,
  createTodoItem
} from "./molecules.js";



export function createApp() {

  const app = createElement("div", "app");


  const header = createHeader();


  const main = createElement("main", "app-main");

  const todoSection = createElement("section", "todo-section");

  const todoInput = createTodoInput();

  const todoList = createElement("ul", "todo-list");


  const todos = [
    { text: "Finish homework",},
    { text: "Buy groceries",},
    { text: "Go for a run",},
    { text: "Clean the room",}
  ];

  todos.forEach(todo => {
    const item = createTodoItem(todo);
    todoList.appendChild(item);
  });

  todoSection.appendChild(todoInput);
  todoSection.appendChild(todoList);


  const footer = createFooter();


  main.appendChild(todoSection);

  app.appendChild(header);
  app.appendChild(main);
  app.appendChild(footer);

  return app;
}
