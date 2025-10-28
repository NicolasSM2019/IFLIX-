import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext'; // Importa o hook customizado

const ProtectedRoute = () => {
    const { currentUser, loading } = useAuth(); 

    if (loading) {
        return <div style={{ color: 'white', textAlign: 'center', marginTop: '100px' }}>
                  Verificando autenticação...
               </div>; 
    }

    // Se o usuário estiver autenticado, renderiza a rota filha
    if (currentUser) {
        return <Outlet />;
    } 
    
    return <Navigate to="/" replace />;
};

export default ProtectedRoute;