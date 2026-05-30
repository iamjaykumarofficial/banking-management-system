import 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './app/store';   // ✅ named import
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';   // ✅ not main.css

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);