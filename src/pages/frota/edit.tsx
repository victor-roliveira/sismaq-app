import React from 'react';
import MachineForm, { formSchema, MaquinaFormData } from '@/components/frota/machine-form'; // Importando MaquinaFormData
import { getMaquina, updateMaquina } from '@/integrations/supabase/api';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { showError, showSuccess } from '@/utils/toast';
import { Loader2 } from 'lucide-react';
import * as z from 'zod';

const FrotaEdit = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: maquina, isLoading, isError } = useQuery({
    queryKey: ['maquinas', id],
    queryFn: () => getMaquina(id!),
    enabled: !!id,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<MaquinaFormData> }) => updateMaquina(id, data), // Usando Partial<MaquinaFormData>
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maquinas'] });
      showSuccess('Máquina atualizada com sucesso!');
      navigate('/frota');
    },
    onError: (error) => {
      showError(`Erro ao atualizar máquina: ${error.message}`);
    },
  });

  const handleSubmit = (data: MaquinaFormData) => { // Usando MaquinaFormData
    if (id) {
      updateMutation.mutate({ id, data });
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <Loader2 className="h-16 w-16 text-primary animate-spin mb-4" />
        <p className="text-lg text-muted-foreground">Carregando dados da máquina...</p>
      </div>
    );
  }

  if (isError || !maquina) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <p className="text-lg text-destructive">Erro ao carregar máquina ou máquina não encontrada.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <h1 className="text-2xl font-bold text-foreground">Editar Máquina</h1>
      <MachineForm initialData={maquina} onSubmit={handleSubmit} isLoading={updateMutation.isPending} />
    </div>
  );
};

export default FrotaEdit;