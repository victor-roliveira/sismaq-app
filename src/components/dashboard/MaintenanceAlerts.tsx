import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Wrench } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface AlertItemProps {
  machine: string;
  description: string;
  date: string;
}

const AlertItem: React.FC<AlertItemProps> = ({ machine, description, date }) => (
  <div className="flex items-start gap-3 py-2">
    <AlertTriangle className="h-5 w-5 text-destructive mt-1" />
    <div className="flex-1">
      <p className="text-sm font-medium text-foreground">{machine}</p>
      <p className="text-xs text-muted-foreground">{description}</p>
      <p className="text-xs text-muted-foreground">{date}</p>
    </div>
  </div>
);

const MaintenanceAlerts: React.FC = () => {
  // Mock data for alerts
  const alerts: AlertItemProps[] = []; // Esvaziado

  const costs = {
    maintenance: 0.00,
    fuel: 0.00,
  };

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg text-foreground">Alertas de Manutenção</CardTitle>
      </CardHeader>
      <CardContent>
        {alerts.length > 0 ? (
          alerts.map((alert, index) => (
            <AlertItem key={index} {...alert} />
          ))
        ) : (
          <p className="text-sm text-muted-foreground">Nenhum alerta de manutenção.</p>
        )}
        <Separator className="my-4" />
        <h3 className="text-sm font-semibold text-foreground mb-2">Custos do Mês</h3>
        <div className="space-y-1">
          <div className="flex justify-between text-sm text-foreground">
            <span>Manutenção</span>
            <span>R$ {costs.maintenance.toFixed(2).replace('.', ',')}</span>
          </div>
          <div className="flex justify-between text-sm text-foreground">
            <span>Combustível</span>
            <span>R$ {costs.fuel.toFixed(2).replace('.', ',')}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between text-base font-semibold text-foreground">
            <span>Total</span>
            <span>R$ {(costs.maintenance + costs.fuel).toFixed(2).replace('.', ',')}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MaintenanceAlerts;