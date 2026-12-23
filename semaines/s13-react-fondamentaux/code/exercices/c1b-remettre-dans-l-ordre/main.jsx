// Provided: starts React and draws the App component in the div "root". Do not change this file.
import { createRoot } from 'react-dom/client';
import { App } from './App.jsx';
import './style.css';

createRoot(document.getElementById('root')).render(<App />);
