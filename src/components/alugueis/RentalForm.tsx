import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { Maquina, AlocacaoMaquina, TipoAluguelOptions, StatusAlocacaoMaquinaOptions, Operador, Projeto } from '@/types';
import { useQuery } from '@tanstack/react-query';
import { getMaquinas, getOperadores, getProjetos } from '@/integrations/supabase/api';

const _formSchema = z.object({
  maquina_id: z.string().min(1, 'Máquina é obrigatória'),
  tipo_aluguel: z.enum(TipoAluguelOptions, { message: 'Tipo de aluguel é obrigatório' }).default('Aluguel Recebido'),
  cliente_nome: z.string().min(1, 'Nome do cliente é obrigatório'),
  data_inicio: z.date({ required_error: 'Data de início é obrigatória' }),
  data_fim: z.date().optional(),
  valor_diario: z.coerce.number().min(0, 'Valor diário não pode ser negativo'),
  valor_total: z.coerce.number().min(0, 'Valor total não pode ser negativo').optional(),
  numero_contrato: z.string().optional(),
  status: z.enum(StatusAlocacaoMaquinaOptions, { message: 'Status é obrigatório' }).default('ativa'),
  projeto_id: z.string().min(1, 'Projeto é obrigatório'),
  observacoes: z.string().optional(),
  operador_id: z.string().min(1, 'Operador é obrigatório'),
});

export type RentalFormData = z.infer<typeof _formSchema>;
export const formSchema = _formSchema;

interface RentalFormProps {
  initialData?: AlocacaoMaquina;
  onSubmit: (data: RentalFormData) => void;
  isLoading?: boolean;
}

const RentalForm: React.FC<RentalFormProps> = ({ initialData, onSubmit, isLoading }) => {
  const form = useForm<RentalFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData ? {
      maquina_id: initialData.maquina_id,
      tipo_aluguel: initialData.tipo_aluguel || 'Aluguel Recebido',
      cliente_nome: initialData.cliente_nome || '',
      data_inicio: new Date(initialData.data_inicio),
      data_fim: initialData.data_fim ? new Date(initialData.data_fim) : undefined,
      valor_diario: initialData.valor_diario || 0,
      valor_total: initialData.valor_total || 0,
      numero_contrato: initialData.numero_contrato || '',
      status: initialData.status,
      projeto_id: initialData.projeto_id || '',
      observacoes: initialData.observacoes || '',
      operador_id: initialData.operador_id || '',
    } : {
      maquina_id: '',
      tipo_aluguel: 'Aluguel Recebido',
      cliente_nome: '',
      data_inicio: new Date(),
      data_fim: undefined,
      valor_diario: 0,
      valor_total: 0,
      numero_contrato: '',
      status: 'ativa',
      projeto_id: '',
      observacoes: '',
      operador_id: '',
    },
  });

  const { data: maquinas, isLoading: isLoadingMaquinas } = useQuery<Maquina[] | null>({
    queryKey: ['maquinas'],
    queryFn: getMaquinas,
  });

  const { data: operadores, isLoading: isLoadingOperadores } = useQuery<Operador[] | null>({
    queryKey: ['operadores'],
    queryFn: getOperadores,
  });

  const { data: projetos, isLoading: isLoadingProjetos } = useQuery<Projeto[] | null>({
    queryKey: ['projetos'],
    queryFn: getProjetos,
  });

  // Efeito para calcular valor_total automaticamente
  React.useEffect(() => {
    const valorDiario = form.watch('valor_diario');
    const dataInicio = form.watch('data_inicio');
    const dataFim = form.watch('data_fim');

    if (valorDiario !== undefined && dataInicio && dataFim) {
      const diffTime = Math.abs(dataFim.getTime() - dataInicio.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      form.setValue('valor_total', parseFloat((valorDiario * diffDays).toFixed(2)));
    } else if (valorDiario !== undefined && dataInicio && !dataFim) {
      // Se não há data fim, o valor total é o valor diário (para contratos ativos sem fim definido)
      form.setValue('valor_total', parseFloat(valorDiario.toFixed(2)));
    } else {
      form.setValue('valor_total', 0);
    }
  }, [form.watch('valor_diario'), form.watch('data_inicio'), form.watch('data_fim')]);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{initialData ? 'Editar Contrato de Aluguel' : 'Novo Contrato de Aluguel'}</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="maquina_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Máquina</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a máquina" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoadingMaquinas ? (
                        <SelectItem value="loading" disabled>Carregando máquinas...</SelectItem>
                      ) : (
                        maquinas?.map((maquina) => (
                          <SelectItem key={maquina.id} value={maquina.id}>
                            {maquina.marca} {maquina.modelo} ({maquina.numero_serie})
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tipo_aluguel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Aluguel</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {TipoAluguelOptions.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cliente_nome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cliente</FormLabel>
                  <FormControl>
                    <Input placeholder="Nome da empresa/pessoa" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="data_inicio"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Data de Início</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          <span>
                            {field.value ? (
                              format(field.value, "dd/MM/yyyy")
                            ) : (
                              <span>Selecione uma data</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </span>
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="data_fim"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Data de Fim</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          <span>
                            {field.value ? (
                              format(field.value, "dd/MM/yyyy")
                            ) : (
                              <span>Selecione uma data</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </span>
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="valor_diario"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Valor Diário (R$)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" placeholder="0.00" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="valor_total"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Valor Total (R$)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" placeholder="0.00" {...field} readOnly /> {/* Read-only */}
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="numero_contrato"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Número do Contrato</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: CTR2024001" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {StatusAlocacaoMaquinaOptions.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="projeto_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Projeto/Obra</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o projeto" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoadingProjetos ? (
                        <SelectItem value="loading" disabled>Carregando projetos...</SelectItem>
                      ) : (
                        projetos?.map((projeto) => (
                          <SelectItem key={projeto.id} value={projeto.id}>
                            {projeto.nome} ({projeto.cliente})
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="operador_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Operador</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o operador" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoadingOperadores ? (
                        <SelectItem value="loading" disabled>Carregando operadores...</SelectItem>
                      ) : (
                        operadores?.map((operador) => (
                          <SelectItem key={operador.id} value={operador.id}>
                            {operador.nome} ({operador.cpf})
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="observacoes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observações</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Condições especiais, termos do contrato, etc." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Salvando...' : 'Salvar Contrato'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default RentalForm;