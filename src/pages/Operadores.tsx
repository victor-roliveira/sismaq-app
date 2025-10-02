import React from 'react';

const Operadores = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
      <h1 className="text-3xl font-bold mb-4 text-foreground">Gestão de Operadores</h1>
      <p className="text-lg text-muted-foreground">
        Gerencie os operadores, suas habilitações e treinamentos.
      </p>
      {/* Conteúdo futuro para a lista de operadores, CRUD, etc. */}
    </div>
  );
};

export default Operadores;