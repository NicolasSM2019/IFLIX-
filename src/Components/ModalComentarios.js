// Arquivo: src/Components/ModalComentarios.js

import React, { useState } from 'react';
import './ModalComentarios.css'; // (Garanta que este .css existe em /Components)

function ModalComentarios({ isOpen, onClose, onSubmit }) {
  
  const [texto, setTexto] = useState(''); // O estado para o texto

  if (!isOpen) {
    return null; 
  }

  const handleSalvar = () => {
    if (texto.trim()) { 
      onSubmit(texto);
      setTexto(''); 
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        <h3>Escreva seu comentário</h3>
        
        <textarea
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="O que você achou do filme?"
        />
        
        <div className="modal-actions">
          <button onClick={onClose} className="btn-cancelar">Cancelar</button>
          <button onClick={handleSalvar} className="btn-salvar">Salvar</button>
        </div>
      </div>
    </div>
  );
}

export default ModalComentarios;