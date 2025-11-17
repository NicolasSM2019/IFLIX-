import React from 'react';
import '../Components/Rodape.css';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';



function Rodape() {
    return (
        <footer className="rodape">
            <p>&copy; 2025 Cineclube iflix. Todos os direitos reservados.</p>
            <p>
                <Link to="/sobre"  className="linkRodape">Sobre |</Link>
                <Link to="/contato"  className="linkRodape">Contato |</Link>
                <Link to="/privacidade"  className="linkRodape">Política de Privacidade</Link>
            </p>
            <p className='versao'>versão 0.8.1</p>   

             <p className='redesSociais'>
                <Link to="/Instagram" className="linkRedesS"><FaInstagram /></Link>
                <Link to="/Twitter" className="linkRedesS"><FaTwitter /></Link>
                <Link to="/Facebook" className="linkRedesS"><FaFacebook /></Link>
                
            </p>      
        </footer>
    );
}

export default Rodape;
