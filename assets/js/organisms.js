// organisms.js
import { SearchBar } from './molecules.js';
import { Button } from './atoms.js';

export function Header({ onSearch, onLogin }) {
  const header = document.createElement('header');
  const search = SearchBar({ onSearch });
  const loginBtn = Button({ text: 'Login', onClick: onLogin });

  header.append(search, loginBtn);
  return header;
}