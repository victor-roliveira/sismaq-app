import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench, Fuel, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ActivityItemProps {
  icon: React.ElementType;
  iconColorClass: string;
  title: string;
  description: string;
  date: string;
}

const ActivityItem: React.FC<ActivityItemProps> = ({ icon: Icon, iconColorClass, title, description, date }) => (
  <div className="flex items-start gap-3 py-2">
    <div className={cn("p-2 rounded-full", iconColorClass.replace('text-', 'bg-') + '/20')}>
      <Icon className={cn("h-4 w-4", iconColorClass)} />
    </div>
    <div className="flex-1">
      <p className="text-sm font-medium text-foreground">{title}</p>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
    <span className="text-xs text-muted-foreground">{date}</span>
  </div>
);

const RecentActivity: React.FC = () => {
  // Mock data for recent activity
  const activities: ActivityItemProps[] = []; // Esvaziado

  return (
    <Card className="col-span-2 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg text-foreground">Atividade Recente</CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length > 0 ? (
          activities.map((activity, index) => (
            <ActivityItem key={index} {...activity} />
          ))
        ) : (
          <p className="text-sm text-muted-foreground">Nenhuma atividade recente.</p>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentActivity;