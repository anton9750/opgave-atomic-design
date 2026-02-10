import { Button, Input } from './atoms.js';

export function SearchBar({ onSearch }) {
  const container = document.createElement('div');
  const input = Input({ placeholder: 'Search...' });
  const btn = Button({ text: 'Go', onClick: () => onSearch(input.value) });

  container.append(input, btn);
  return container;
}