import React from 'react';

const OrdensServico = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
      <h1 className="text-3xl font-bold mb-4 text-foreground">Ordens de Serviço</h1>
      <p className="text-lg text-muted-foreground">
        Acompanhe o workflow das ordens de serviço.
      </p>
      {/* Conteúdo futuro para o Kanban board, detalhes da OS, etc. */}
    </div>
  );
};

export default OrdensServico;