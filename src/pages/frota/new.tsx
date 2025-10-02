import React from 'react';
import MachineForm, { formSchema, MaquinaFormData } from '@/components/frota/machine-form'; // Importando MaquinaFormData
import { createMaquina } from '@/integrations/supabase/api';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { showError, showSuccess } from '@/utils/toast';
import { Loader2 } from 'lucide-react';
import * as z from 'zod';

const FrotaNew = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createMaquina,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maquinas'] });
      showSuccess('Máquina adicionada com sucesso!');
      navigate('/frota');
    },
    onError: (error) => {
      showError(`Erro ao adicionar máquina: ${error.message}`);
    },
  });

  const handleSubmit = (data: MaquinaFormData) => { // Usando MaquinaFormData
    createMutation.mutate(data);
  };

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <h1 className="text-2xl font-bold text-foreground">Adicionar Nova Máquina</h1>
      <MachineForm onSubmit={handleSubmit} isLoading={createMutation.isPending} />
    </div>
  );
};

export default FrotaNew;