import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

const rootElement = document.getElementById('root');

if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>,
    );
} else {
    console.error("Failed to find the root element to mount the React application.");
    document.body.innerHTML = '<div style="color: red; padding: 20px; font-family: sans-serif;"><h1>Erro de Inicialização</h1><p>Não foi possível encontrar o elemento #root no DOM.</p></div>';
}
