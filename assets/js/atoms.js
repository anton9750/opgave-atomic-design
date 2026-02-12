

export function createElement(tag = "div", className = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  return element;
}

export function createParagraph(text = "paragraph", classname ="") {
  const element =document.createElement("p");
  element.textcontent = text;

  if (classname) {element.classname = classname;
  }
  return element;
}

export function createButton(text, className = "") {
  const button = document.createElement("button");
  button.textContent = text;
  button.className = className;
  return button;
}

export function createInput(placeholder = "", className = "") {
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = placeholder;
  input.className = className;
  return input;
}

export function createText(text, tag = "span", className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

