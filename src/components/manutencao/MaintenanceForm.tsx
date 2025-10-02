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
import { Maquina, Manutencao, TipoManutencaoOptions, StatusManutencaoOptions, Usuario } from '@/types';
import { useQuery } from '@tanstack/react-query';
import { getMaquinas, getUsuarios } from '@/integrations/supabase/api';

const _formSchema = z.object({
  maquina_id: z.string().min(1, 'Máquina é obrigatória'),
  usuario_responsavel_id: z.string().min(1, 'Usuário responsável é obrigatório'),
  data_agendada: z.date({ required_error: 'Data da manutenção é obrigatória' }),
  tipo: z.enum(TipoManutencaoOptions, { message: 'Tipo de manutenção é obrigatório' }).default('Preventiva'),
  tipo_servico: z.string().min(1, 'Tipo de serviço é obrigatório'),
  custo_total: z.coerce.number().min(0, 'Custo não pode ser negativo').optional(),
  status: z.enum(StatusManutencaoOptions, { message: 'Status é obrigatório' }).default('agendada'),
  horimetro_atual: z.coerce.number().min(0, 'Horímetro não pode ser negativo').optional(),
  proxima_manutencao_horimetro: z.coerce.number().min(0, 'Horímetro não pode ser negativo').optional(),
  responsavel_execucao: z.string().optional(),
  pecas_utilizadas: z.string().optional(),
  observacoes: z.string().optional(),
});

export type MaintenanceFormData = z.infer<typeof _formSchema>;
export const formSchema = _formSchema;

interface MaintenanceFormProps {
  initialData?: Manutencao;
  onSubmit: (data: MaintenanceFormData) => void;
  isLoading?: boolean;
}

const MaintenanceForm: React.FC<MaintenanceFormProps> = ({ initialData, onSubmit, isLoading }) => {
  const form = useForm<MaintenanceFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData ? {
      maquina_id: initialData.maquina_id,
      usuario_responsavel_id: initialData.usuario_responsavel_id,
      data_agendada: new Date(initialData.data_agendada),
      tipo: initialData.tipo,
      tipo_servico: initialData.tipo_servico || '',
      custo_total: initialData.custo_total || 0,
      status: initialData.status,
      horimetro_atual: initialData.horimetro_atual || 0,
      proxima_manutencao_horimetro: initialData.proxima_manutencao_horimetro || 0,
      responsavel_execucao: initialData.responsavel_execucao || '',
      pecas_utilizadas: initialData.pecas_utilizadas || '',
      observacoes: initialData.observacoes || '',
    } : {
      maquina_id: '',
      usuario_responsavel_id: '',
      data_agendada: new Date(),
      tipo: 'Preventiva',
      tipo_servico: '',
      custo_total: 0,
      status: 'agendada',
      horimetro_atual: 0,
      proxima_manutencao_horimetro: 0,
      responsavel_execucao: '',
      pecas_utilizadas: '',
      observacoes: '',
    },
  });

  const { data: maquinas, isLoading: isLoadingMaquinas } = useQuery<Maquina[] | null>({
    queryKey: ['maquinas'],
    queryFn: getMaquinas,
  });

  const { data: usuarios, isLoading: isLoadingUsuarios } = useQuery<Usuario[] | null>({
    queryKey: ['usuarios'],
    queryFn: getUsuarios,
  });

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{initialData ? 'Editar Manutenção' : 'Nova Manutenção'}</CardTitle>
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
              name="usuario_responsavel_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Usuário Responsável</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o usuário responsável" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {isLoadingUsuarios ? (
                        <SelectItem value="loading" disabled>Carregando usuários...</SelectItem>
                      ) : (
                        usuarios?.map((usuario) => (
                          <SelectItem key={usuario.id} value={usuario.id}>
                            {usuario.nome} ({usuario.email})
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
              name="data_agendada"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Data da Manutenção</FormLabel>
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
              name="tipo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Manutenção</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {TipoManutencaoOptions.map((type) => (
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
              name="tipo_servico"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Serviço</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Troca de óleo, Revisão geral" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="custo_total"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Custo Total (R$)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" placeholder="0.00" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} />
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
                      {StatusManutencaoOptions.map((status) => (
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
              name="horimetro_atual"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Horímetro no Serviço</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="0" {...field} onChange={e => field.onChange(parseInt(e.target.value))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="proxima_manutencao_horimetro"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Próxima Manutenção (horas)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="0" {...field} onChange={e => field.onChange(parseInt(e.target.value))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="responsavel_execucao"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Responsável pela Execução</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: João Silva - Mecânico" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="pecas_utilizadas"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Peças Utilizadas</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Liste as peças e materiais utilizados..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="observacoes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observações Técnicas</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Detalhes adicionais sobre a manutenção..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Salvando...' : 'Salvar Manutenção'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default MaintenanceForm;