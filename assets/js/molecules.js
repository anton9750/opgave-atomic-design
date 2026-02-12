

import { createElement, createButton, createInput, createText } from "./atoms.js";



export function createHeader() {
  const header = createElement("header", "app-header");
  const title = createText("Todo App", "h1", "app-title");

  header.appendChild(title);
  return header;
}



export function createFooter() {
  const footer = createElement("footer", "app-footer");
  const text = createText("footer", "p", "footer-text");

  footer.appendChild(text);
  return footer;
}



export function createTodoInput() {
  const wrapper = createElement("div", "todo-input");

  const input = createInput("Add a new todo...", "todo-input__field");
  const button = createButton("Add", "todo-input__button");

  wrapper.appendChild(input);
  wrapper.appendChild(button);

  return wrapper;
}



export function createTodoItem(todo) {
  const item = createElement("li", "todo-item");

  if (todo.completed) {
    item.classList.add("todo-item--completed");
  }

  const text = createText(todo.text, "span", "todo-item__text");
  const deleteButton = createButton("Delete", "todo-item__delete");

  item.appendChild(text);
  item.appendChild(deleteButton);

  return item;
}
