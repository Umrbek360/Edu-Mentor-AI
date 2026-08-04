import { createRoot } from 'react-dom/client';
import { setAuthTokenGetter } from '@workspace/api-client-react';

import App from './App';

import './index.css';

// Wire up JWT token for all API requests
setAuthTokenGetter(() => localStorage.getItem('edu_token'));

createRoot(document.getElementById('root')!).render(<App />);
