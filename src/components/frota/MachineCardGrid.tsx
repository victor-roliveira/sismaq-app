import React from 'react';
import { Maquina } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Edit, Eye, Trash2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

interface MachineCardProps {
  maquina: Maquina;
  onDelete: (id: string) => void;
}

const MachineCard: React.FC<MachineCardProps> = ({ maquina, onDelete }) => {
  let statusColorClass = '';
  switch (maquina.status) {
    case 'ativa':
      statusColorClass = 'bg-brand-green/20 text-brand-green';
      break;
    case 'em manutenção':
      statusColorClass = 'bg-brand-amber/20 text-brand-amber';
      break;
    case 'parada':
      statusColorClass = 'bg-destructive/20 text-destructive';
      break;
    case 'alugada':
      statusColorClass = 'bg-brand-blue/20 text-brand-blue';
      break;
    default:
      statusColorClass = 'bg-muted text-muted-foreground';
      break;
  }

  return (
    <Card className="flex flex-col shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="p-0">
        {maquina.foto_url ? (
          <img src={maquina.foto_url} alt={maquina.modelo} className="w-full h-40 object-cover rounded-t-lg" />
        ) : (
          <div className="w-full h-40 bg-muted flex items-center justify-center rounded-t-lg text-muted-foreground">
            Sem Foto
          </div>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <CardTitle className="text-lg font-semibold text-foreground">{maquina.marca} {maquina.modelo}</CardTitle>
            <Badge className={statusColorClass}>{maquina.status}</Badge>
          </div>
          <CardDescription className="text-sm text-muted-foreground mb-2">
            Nº Série: {maquina.numero_serie}
          </CardDescription>
          <div className="text-sm text-muted-foreground">
            <p>Tipo: {maquina.tipo_maquina}</p>
            <p>Ano: {maquina.ano}</p>
            <p>Horímetro: {maquina.horimetro}h</p>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <Button asChild variant="outline" size="icon">
            <Link to={`/frota/${maquina.id}`}>
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="icon">
            <Link to={`/frota/${maquina.id}/editar`}>
              <Edit className="h-4 w-4" />
            </Link>
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="icon">
                <Trash2 className="h-4 w-4" />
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
        </div>
      </CardContent>
    </Card>
  );
};

interface MachineCardGridProps {
  maquinas: Maquina[];
  onDelete: (id: string) => void;
}

const MachineCardGrid: React.FC<MachineCardGridProps> = ({ maquinas, onDelete }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {maquinas.map((maquina) => (
        <MachineCard key={maquina.id} maquina={maquina} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default MachineCardGrid;