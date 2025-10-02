import { ColumnDef } from '@tanstack/react-table';
import { Maquina } from '@/types';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

interface ColumnsProps {
  onDelete: (id: string) => void;
}

export const createColumns = ({ onDelete }: ColumnsProps): ColumnDef<Maquina>[] => [
  {
    accessorKey: 'foto_url',
    header: 'Foto',
    cell: ({ row }) => {
      const fotoUrl = row.getValue('foto_url') as string;
      return fotoUrl ? (
        <img src={fotoUrl} alt="Máquina" className="h-10 w-10 object-cover rounded-md" />
      ) : (
        <div className="h-10 w-10 bg-muted flex items-center justify-center rounded-md text-muted-foreground text-xs">
          Sem Foto
        </div>
      );
    },
  },
  {
    accessorKey: 'numero_serie',
    header: 'Nº de Série',
  },
  {
    accessorKey: 'marca',
    header: 'Marca',
  },
  {
    accessorKey: 'modelo',
    header: 'Modelo',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      let colorClass = '';

      switch (status) {
        case 'ativa':
          colorClass = 'bg-brand-green/20 text-brand-green';
          break;
        case 'em manutenção':
          colorClass = 'bg-brand-amber/20 text-brand-amber';
          break;
        case 'parada':
          colorClass = 'bg-destructive/20 text-destructive';
          break;
        case 'alugada':
          colorClass = 'bg-brand-blue/20 text-brand-blue';
          break;
        default:
          colorClass = 'bg-muted text-muted-foreground';
          break;
      }

      return <Badge className={colorClass}>{status}</Badge>;
    },
  },
  {
    accessorKey: 'horimetro',
    header: 'Horímetro (horas)',
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const maquina = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Abrir menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Ações</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link to={`/frota/${maquina.id}`}>Ver Detalhes</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to={`/frota/${maquina.id}/editar`}>Editar</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {/* Alteração aqui: DropdownMenuItem atua como container para o AlertDialog */}
            <DropdownMenuItem className="p-0" onSelect={(e) => e.preventDefault()}>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" className="w-full justify-start text-left px-2 py-1.5 text-destructive hover:bg-destructive/10">
                    Excluir
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Esta ação não pode ser desfeita. Isso excluirá permanentemente esta máquina.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDelete(maquina.id)}>
                      Excluir
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];