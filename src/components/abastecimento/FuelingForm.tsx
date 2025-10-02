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
import { Maquina, Abastecimento, TipoAbastecimentoOptions } from '@/types';
import { useQuery } from '@tanstack/react-query';
import { getMaquinas } from '@/integrations/supabase/api';

const _formSchema = z.object({
  maquina_id: z.string().min(1, 'Máquina é obrigatória'),
  data: z.date({ required_error: 'Data do abastecimento é obrigatória' }),
  litros: z.coerce.number().min(0.01, 'Litros abastecidos deve ser maior que zero'),
  valor_litro: z.coerce.number().min(0, 'Preço por litro não pode ser negativo'), // Alterado para obrigatório
  valor_total: z.coerce.number().min(0.01, 'Valor total é obrigatório e deve ser maior que zero'),
  posto: z.string().optional(),
  tipo_combustivel: z.enum(TipoAbastecimentoOptions, { message: 'Tipo de combustível é obrigatório' }).default('Diesel'),
  fornecedor: z.string().optional(),
  nome_projeto: z.string().optional(),
  horimetro_abastecimento: z.coerce.number().min(0, 'Horímetro não pode ser negativo').optional(),
  observacoes: z.string().optional(),
});

export type FuelingFormData = z.infer<typeof _formSchema>;
export const formSchema = _formSchema;

interface FuelingFormProps {
  initialData?: Abastecimento;
  onSubmit: (data: FuelingFormData) => void;
  isLoading?: boolean;
}

const FuelingForm: React.FC<FuelingFormProps> = ({ initialData, onSubmit, isLoading }) => {
  const form = useForm<FuelingFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData ? {
      maquina_id: initialData.maquina_id,
      data: new Date(initialData.data),
      litros: initialData.litros,
      valor_litro: initialData.valor_litro || 0,
      valor_total: initialData.valor_total,
      posto: initialData.posto || '',
      tipo_combustivel: initialData.tipo_combustivel || 'Diesel',
      fornecedor: initialData.fornecedor || '',
      nome_projeto: initialData.nome_projeto || '',
      horimetro_abastecimento: initialData.horimetro_abastecimento || 0,
      observacoes: initialData.observacoes || '',
    } : {
      maquina_id: '',
      data: new Date(),
      litros: 0,
      valor_litro: 0,
      valor_total: 0,
      posto: '',
      tipo_combustivel: 'Diesel',
      fornecedor: '',
      nome_projeto: '',
      horimetro_abastecimento: 0,
      observacoes: '',
    },
  });

  const { data: maquinas, isLoading: isLoadingMaquinas } = useQuery<Maquina[] | null>({
    queryKey: ['maquinas'],
    queryFn: getMaquinas,
  });

  // Efeito para calcular valor_total automaticamente
  React.useEffect(() => {
    const litros = form.watch('litros');
    const valorLitro = form.watch('valor_litro');
    if (litros !== undefined && valorLitro !== undefined) {
      form.setValue('valor_total', parseFloat((litros * valorLitro).toFixed(2)));
    }
  }, [form.watch('litros'), form.watch('valor_litro')]);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{initialData ? 'Editar Abastecimento' : 'Novo Abastecimento'}</CardTitle>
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
              name="data"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Data do Abastecimento</FormLabel>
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
              name="litros"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Litros Abastecidos</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" placeholder="0.00" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="valor_litro"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preço por Litro (R$)</FormLabel>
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
              name="posto"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Local do Abastecimento</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Posto Shell Norte" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tipo_combustivel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Combustível</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {TipoAbastecimentoOptions.map((type) => (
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
              name="fornecedor"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fornecedor</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Petrobras Distribuidora" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="nome_projeto"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Projeto/Obra</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Obra de Construção X" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="horimetro_abastecimento"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Horímetro no Abastecimento</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="0" {...field} onChange={e => field.onChange(parseInt(e.target.value))} />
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
                  <FormLabel>Observações</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Detalhes adicionais sobre o abastecimento..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Salvando...' : 'Salvar Abastecimento'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default FuelingForm;