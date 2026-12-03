import { createRoot } from 'react-dom/client';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource-variable/dm-sans';
import './styles/global.css';
import './styles/responsive.css';
import App from './App';

createRoot(document.getElementById('root')).render(<App />);
