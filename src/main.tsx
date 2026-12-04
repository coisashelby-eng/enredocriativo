import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {initTracking} from './utils/tracking';

initTracking();

createRoot(document.getElementById('root')!).render(<App />);
