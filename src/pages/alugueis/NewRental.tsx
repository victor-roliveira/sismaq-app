import React from 'react';
import RentalForm, { RentalFormData } from '@/components/alugueis/RentalForm';
import { createAlocacaoMaquina } from '@/integrations/supabase/api';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { showError, showSuccess } from '@/utils/toast';
import { Loader2 } from 'lucide-react';
import { RentalApiFormData } from '@/types/api-forms'; // Importar o novo tipo

const NewRental = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createAlocacaoMaquina,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alocacoes_maquina'] });
      showSuccess('Contrato de aluguel adicionado com sucesso!');
      navigate('/alugueis');
    },
    onError: (error) => {
      showError(`Erro ao adicionar contrato de aluguel: ${error.message}`);
    },
  });

  const handleSubmit = (data: RentalFormData) => {
    const apiData: RentalApiFormData = {
      ...data,
      data_inicio: data.data_inicio.toISOString(), // Converter Date para string ISO
      data_fim: data.data_fim ? data.data_fim.toISOString() : undefined, // Converter Date para string ISO
      // operador_id e projeto_id agora vêm do formulário e são obrigatórios no Zod.
    };
    createMutation.mutate(apiData);
  };

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <h1 className="text-2xl font-bold text-foreground">Novo Contrato de Aluguel</h1>
      <RentalForm onSubmit={handleSubmit} isLoading={createMutation.isPending} />
    </div>
  );
};

export default NewRental;