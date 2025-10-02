import React from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { showSuccess, showError } from '@/utils/toast';

const Relatorios = () => {
  const handleExport = (format: string) => {
    // Lógica de exportação real seria implementada aqui.
    // Por enquanto, apenas um console.log e um toast.
    console.log(`Exportando relatório no formato: ${format}`);
    showSuccess(`Relatório exportado como ${format} (simulado)!`);
    // Em uma aplicação real, você faria uma chamada de API para gerar o arquivo
    // ou usaria uma biblioteca cliente para isso.
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full max-w-4xl mb-8">
        <h1 className="text-3xl font-bold text-foreground">Relatórios e Analytics</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleExport('XLS')}>
              Exportar XLS
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleExport('PDF')}>
              Exportar PDF
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleExport('CSV')}>
              Exportar CSV
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <p className="text-lg text-muted-foreground">
        Gere relatórios detalhados sobre a utilização da frota, custos e performance.
      </p>
      {/* Conteúdo futuro para os tipos de relatórios, filtros, etc. */}
    </div>
  );
};

export default Relatorios;