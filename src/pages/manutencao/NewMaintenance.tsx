import React from 'react';
import MaintenanceForm, { MaintenanceFormData } from '@/components/manutencao/MaintenanceForm';
import { createManutencao } from '@/integrations/supabase/api';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { showError, showSuccess } from '@/utils/toast';
import { Loader2 } from 'lucide-react';
import { MaintenanceApiFormData } from '@/types/api-forms'; // Importar o novo tipo

const NewMaintenance = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createManutencao,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['manutencoes'] });
      showSuccess('Manutenção adicionada com sucesso!');
      navigate('/manutencao');
    },
    onError: (error) => {
      showError(`Erro ao adicionar manutenção: ${error.message}`);
    },
  });

  const handleSubmit = (data: MaintenanceFormData) => {
    const apiData: MaintenanceApiFormData = {
      ...data,
      data_agendada: data.data_agendada.toISOString(), // Converter Date para string ISO
      // usuario_responsavel_id agora vem do formulário e é obrigatório no Zod.
    };
    createMutation.mutate(apiData);
  };

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <h1 className="text-2xl font-bold text-foreground">Nova Manutenção</h1>
      <MaintenanceForm onSubmit={handleSubmit} isLoading={createMutation.isPending} />
    </div>
  );
};

export default NewMaintenance;