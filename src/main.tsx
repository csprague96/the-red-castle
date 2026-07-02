import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/theme.css';
import './styles/crt.css';

// Dev-only console access to the engine — handy for playtesting:
//   __redcastle.actions.executeSentence('use', {id:'rake', name:'rake', source:'scene'})
if (import.meta.env.DEV) {
  Promise.all([import('./engine/store'), import('./engine/effects')]).then(
    ([store, actions]) => {
      (window as unknown as Record<string, unknown>).__redcastle = {
        useGame: store.useGame,
        actions,
      };
    },
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
