import React from 'react';
import FuelingForm, { FuelingFormData } from '@/components/abastecimento/FuelingForm';
import { createAbastecimento } from '@/integrations/supabase/api';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { showError, showSuccess } from '@/utils/toast';
import { Loader2 } from 'lucide-react';
import { FuelingApiFormData } from '@/types/api-forms'; // Importar o novo tipo

const NewFueling = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createAbastecimento,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['abastecimentos'] });
      showSuccess('Abastecimento adicionado com sucesso!');
      navigate('/abastecimento');
    },
    onError: (error) => {
      showError(`Erro ao adicionar abastecimento: ${error.message}`);
    },
  });

  const handleSubmit = (data: FuelingFormData) => {
    const apiData: FuelingApiFormData = {
      ...data,
      data: data.data.toISOString(), // Converter Date para string ISO
    };
    createMutation.mutate(apiData);
  };

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <h1 className="text-2xl font-bold text-foreground">Novo Abastecimento</h1>
      <FuelingForm onSubmit={handleSubmit} isLoading={createMutation.isPending} />
    </div>
  );
};

export default NewFueling;