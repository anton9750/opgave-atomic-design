export function Button({ text, onClick }) {
  const btn = document.createElement('button');
  btn.textContent = text;
  btn.addEventListener('click', onClick);
  return btn;
}

export function Input({ placeholder }) {
  const input = document.createElement('input');
  input.placeholder = placeholder;
  return input;
}