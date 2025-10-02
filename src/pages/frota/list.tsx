import React, { useState } from 'react';
import { PlusCircle, Loader2, Table, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { DataTable } from '@/components/ui/data-table';
import { createColumns } from '@/components/frota/columns';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMaquinas, deleteMaquina } from '@/integrations/supabase/api';
import { showError, showSuccess } from '@/utils/toast';
import MachineOverviewCards from '@/components/frota/MachineOverviewCards';
import MachineCardGrid from '@/components/frota/MachineCardGrid'; // Importando o novo componente de grid
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

type ViewMode = 'table' | 'grid';

const FrotaList = () => {
  const queryClient = useQueryClient();
  const [viewMode, setViewMode] = useState<ViewMode>('table'); // Estado para o modo de visualização

  const { data: maquinas, isLoading, isError } = useQuery({
    queryKey: ['maquinas'],
    queryFn: getMaquinas,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteMaquina,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maquinas'] });
      showSuccess('Máquina excluída com sucesso!');
    },
    onError: (error) => {
      showError(`Erro ao excluir máquina: ${error.message}`);
    },
  });

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const columns = createColumns({ onDelete: handleDelete });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <Loader2 className="h-16 w-16 text-primary animate-spin mb-4" />
        <p className="text-lg text-muted-foreground">Carregando máquinas...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <p className="text-lg text-destructive">Erro ao carregar máquinas.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Gestão de Frota</h1>
          <p className="text-sm text-muted-foreground">Visualize e gerencie todas as suas máquinas</p>
        </div>
        <div className="flex gap-2">
          <ToggleGroup type="single" value={viewMode} onValueChange={(value: ViewMode) => value && setViewMode(value)} className="hidden sm:flex">
            <ToggleGroupItem value="table" aria-label="Visualizar como tabela">
              <Table className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="grid" aria-label="Visualizar como cartões">
              <LayoutGrid className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>
          <Button asChild className="bg-brand-green text-primary-foreground hover:bg-brand-green/90 w-full sm:w-auto">
            <Link to="/frota/nova">
              <PlusCircle className="mr-2 h-4 w-4" />
              Adicionar Máquina
            </Link>
          </Button>
        </div>
      </div>

      <MachineOverviewCards />

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Lista de Máquinas</CardTitle>
        </CardHeader>
        <CardContent>
          {viewMode === 'table' ? (
            <DataTable columns={columns} data={maquinas || []} />
          ) : (
            <MachineCardGrid maquinas={maquinas || []} onDelete={handleDelete} />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FrotaList;