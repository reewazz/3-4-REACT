import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@mantine/core/styles.css';
import './index.css'
import App from './App'
import { BrowserRouter } from 'react-router-dom'
import { MantineProvider } from '@mantine/core';
import { CounterProvider } from './context/CounterContext';
import { AuthProvider } from './context/AuthContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
<MantineProvider>
  <AuthProvider>
  <CounterProvider>
      <BrowserRouter>
   <App/>
   </BrowserRouter>
   </CounterProvider>
   </AuthProvider>
   </MantineProvider>

  </StrictMode>,
)
