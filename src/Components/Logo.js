import React from 'react';

export default function Logo({ tamanho = "grande" }) { 
  
  const corVerde = "#23e509"; 
  const corBranca = "#ffffff";

 let height = 80; // Padrão
  if (tamanho === "pequeno") height = 40;
  if (tamanho === "grande") height = 80;
  if (tamanho === "gigante") height = 150; // <--- CRIE UMA NOVA OPÇÃO
  if (typeof tamanho === 'number') height = tamanho; // <--- OU ACEITE UM NÚMERO

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', userSelect: 'none' }}>
      
      
      <svg 
      
        height={height} 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: `drop-shadow(0 0 5px ${corVerde})` }} 
      >
        <rect x="5" y="5" width="90" height="90" rx="20" stroke={corVerde} strokeWidth="8" fill="rgba(0,0,0,0.5)" />
        <path d="M80 50L35 80L35 20L80 50Z" fill={corVerde} opacity="0.2" />
        <rect x="32" y="30" width="12" height="40" rx="2" fill={corBranca} />
        <path d="M52 30H72C74.2 30 76 31.8 76 34V36C76 38.2 74.2 40 72 40H52V48H68C70.2 48 72 49.8 72 52V54C72 56.2 70.2 58 68 58H52V68C52 70.2 50.2 72 48 72H48C45.8 72 44 70.2 44 68V32C44 30.9 44.9 30 46 30H52Z" fill={corBranca}/>
      </svg>

      
      {tamanho && (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          
          <span style={{ 
            fontFamily: 'Arial, sans-serif', 
            fontSize: `${height * 0.25}px`, 
            color: corBranca, 
            letterSpacing: '4px', 
            fontWeight: 'bold',
            textTransform: 'uppercase',
            marginBottom: '5px' 
          }}>
            CineClube
          </span>
          
          <span style={{ 
            fontFamily: 'Impact, sans-serif', 
            fontSize: `${height * 0.6}px`, 
            color: corVerde, 
            letterSpacing: '2px',
            lineHeight: '1', 
            textShadow: `0 0 10px ${corVerde}80`
          }}>
            IFLIX
          </span>
        </div>
      )}
    </div>
  );
}