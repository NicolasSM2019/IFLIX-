//arquivos
import ReactDOM from 'react-dom/client';
import './index.css';
import MainRoutes from './routes';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';


const root = ReactDOM.createRoot(document.getElementById('root'));


root.render(
    
    <BrowserRouter>
      <AuthProvider >
        <MainRoutes />
      </AuthProvider>
    </BrowserRouter>

);
