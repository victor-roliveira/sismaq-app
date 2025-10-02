import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Em Operação', count: 0 },
  { name: 'Em Manutenção', count: 0 },
  { name: 'Paradas', count: 0 },
];

const MachineStatusChart: React.FC = () => {
  return (
    <Card className="col-span-2 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg text-foreground">Status das Máquinas <span className="text-muted-foreground text-sm">(0 total)</span></CardTitle>
      </CardHeader>
      <CardContent className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
            <Bar dataKey="count" fill="hsl(var(--brand-green))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default MachineStatusChart;