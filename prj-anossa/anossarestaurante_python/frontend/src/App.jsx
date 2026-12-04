import React, { useEffect, useRef } from 'react';
import markup from './legacyMarkup.js';
import './estilos.css';

function carregarScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Não foi possível carregar ${src}`));
    document.body.appendChild(script);
  });
}

export default function App() {
  const conteudoRef = useRef(null);

  useEffect(() => {
    let ativo = true;
    async function iniciar() {
      try {
        await carregarScript('/legacy/cardapios.js');
        await carregarScript('/legacy/script.js');
        if (ativo && typeof window.inicializarAnossa === 'function') {
          await window.inicializarAnossa();
        }
      } catch (erro) {
        console.error(erro);
        const aviso = document.createElement('p');
        aviso.className = 'erro-carregamento';
        aviso.textContent = 'Não foi possível carregar a aplicação. Atualize a página.';
        conteudoRef.current?.prepend(aviso);
      }
    }
    iniciar();
    return () => { ativo = false; };
  }, []);

  return (
    <main className="react-app" ref={conteudoRef}>
      <div dangerouslySetInnerHTML={{ __html: markup }} />
    </main>
  );
}
