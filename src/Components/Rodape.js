import React from 'react';
import '../Components/Rodape.css';



function Rodape() {
    return (
        <footer className="rodape">
            <p>&copy; 2025 Cineclube iflix. Todos os direitos reservados.</p>
            <p>
                <a href="/sobre">Sobre</a> | <a href="/contato">Contato</a> | <a href="/privacidade">Política de Privacidade</a>
            </p>
            <p className='versao'>versão 0.7.1</p>         
        </footer>
    );
}

export default Rodape;
