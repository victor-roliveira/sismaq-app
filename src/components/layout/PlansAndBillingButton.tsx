import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CreditCard } from 'lucide-react';

const PlansAndBillingButton: React.FC = () => {
  return (
    <div className="mt-auto p-4 border-t border-sidebar-border">
      <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
        <Link to="/planos-cobranca">
          <span>
            <CreditCard className="mr-2 h-4 w-4" />
            Planos e Cobrança
          </span>
        </Link>
      </Button>
    </div>
  );
};

export default PlansAndBillingButton;