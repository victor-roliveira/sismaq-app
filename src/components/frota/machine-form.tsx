import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Maquina, TipoMaquinaOptions, StatusMaquinaOptions } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { showError, showSuccess, showLoading } from '@/utils/toast';

const _formSchema = z.object({
  numero_serie: z.string().min(1, 'Número de série é obrigatório'),
  marca: z.string().min(1, 'Marca é obrigatória'),
  modelo: z.string().min(1, 'Modelo é obrigatório'),
  ano: z.coerce.number().min(1900, 'Ano inválido').max(new Date().getFullYear(), 'Ano inválido'),
  tipo_maquina: z.enum(TipoMaquinaOptions, { message: 'Tipo de máquina é obrigatório' }),
  status: z.enum(StatusMaquinaOptions, { message: 'Status é obrigatório' }),
  horimetro: z.coerce.number().min(0, 'Horímetro não pode ser negativo'),
  foto_url: z.string().optional(),
  image_file: z.any().optional(),
});

export type MaquinaFormData = z.infer<typeof _formSchema>;
export const formSchema = _formSchema;

interface MachineFormProps {
  initialData?: Maquina;
  onSubmit: (data: MaquinaFormData) => void;
  isLoading?: boolean;
}

const MachineForm: React.FC<MachineFormProps> = ({ initialData, onSubmit, isLoading }) => {
  const form = useForm<MaquinaFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData ? {
      numero_serie: initialData.numero_serie,
      marca: initialData.marca,
      modelo: initialData.modelo,
      ano: initialData.ano,
      tipo_maquina: initialData.tipo_maquina,
      status: initialData.status,
      horimetro: initialData.horimetro,
      foto_url: initialData.foto_url,
    } : {
      numero_serie: '',
      marca: '',
      modelo: '',
      ano: new Date().getFullYear(),
      tipo_maquina: 'Outro',
      status: 'ativa',
      horimetro: 0,
      foto_url: undefined,
    },
  });

  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    showLoading('Simulando upload da imagem...');

    // Simula um upload de 1.5 segundos
    await new Promise(resolve => setTimeout(resolve, 1500));

    const placeholderUrl = `https://placehold.co/600x400/cccccc/333333?text=${form.getValues('marca')}+${form.getValues('modelo')}`;
    form.setValue('foto_url', placeholderUrl);
    
    showSuccess('Imagem carregada com sucesso (simulado)!');
    setIsUploading(false);
  };

  const handleSubmitWithUpload = async (data: MaquinaFormData) => {
    const { image_file, ...formDataWithoutFile } = data;
    onSubmit(formDataWithoutFile);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{initialData ? 'Editar Máquina' : 'Adicionar Nova Máquina'}</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmitWithUpload)} className="space-y-4">
            <FormField
              control={form.control}
              name="numero_serie"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Número de Série</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: ABC12345" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="marca"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Marca</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Caterpillar" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="modelo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Modelo</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: 320D" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="ano"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ano</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Ex: 2020" {...field} onChange={e => field.onChange(parseInt(e.target.value))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tipo_maquina"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Máquina</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {TipoMaquinaOptions.map((type) => (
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
                      {StatusMaquinaOptions.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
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
              name="horimetro"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Horímetro (horas)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Ex: 1500" {...field} onChange={e => field.onChange(parseInt(e.target.value))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="foto_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Foto da Máquina</FormLabel>
                  <FormControl>
                    <div className="flex items-center space-x-2">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="flex-1"
                        disabled={isUploading || isLoading}
                      />
                      {isUploading && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
                      {field.value && !isUploading && (
                        <a href={field.value} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                          Ver Imagem
                        </a>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                  {field.value && (
                    <img src={field.value} alt="Pré-visualização da Máquina" className="mt-2 h-24 w-24 object-cover rounded-md" />
                  )}
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading || isUploading}>
              {isLoading || isUploading ? 'Salvando...' : 'Salvar Máquina'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default MachineForm;