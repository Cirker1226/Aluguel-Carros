import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import base from './styles/base.module.css';

// O CSS Module so entra no site quando usamos alguma classe dele
document.body.className = base.corpo;

createRoot(document.getElementById('root')).render(<App />);
