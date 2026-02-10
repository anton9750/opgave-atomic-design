import { Header } from './organisms.js';

function startApp() {
  const root = document.getElementById('root');
  const header = Header({
    onSearch: (query) => console.log('Searching for', query),
    onLogin: () => console.log('Login clicked')
  });

  root.append(header);
}

startApp();