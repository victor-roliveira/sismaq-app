import React from 'react';

const Estoque = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
      <h1 className="text-3xl font-bold mb-4 text-foreground">Gestão de Estoque</h1>
      <p className="text-lg text-muted-foreground">
        Controle o inventário de peças e suprimentos.
      </p>
      {/* Conteúdo futuro para a lista de peças, movimentações, etc. */}
    </div>
  );
};

export default Estoque;