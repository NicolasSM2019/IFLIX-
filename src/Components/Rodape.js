import React from 'react';
import '../Components/Rodape.css';
import { Link } from 'react-router-dom';



function Rodape() {
    return (
        <footer className="rodape">
            <p>&copy; 2025 Cineclube iflix. Todos os direitos reservados.</p>
            <p>
                <Link to="/sobre"  className="link">Sobre</Link>
                
                <Link to="/contato"  className="link">Contato</Link>
                <Link to="/privacidade"  className="link">Política de Privacidade</Link>
            </p>
            <p className='versao'>versão 0.7.2</p>         
        </footer>
    );
}

export default Rodape;
