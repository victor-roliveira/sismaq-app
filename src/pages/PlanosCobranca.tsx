import React from 'react';
import { CheckCircle, XCircle, Truck, DollarSign, CalendarDays } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const PlanosCobranca = () => {
  const plans = [
    {
      name: 'Starter',
      price: 'R$97',
      period: '/mês',
      description: 'Até 5 máquinas',
      features: [
        { text: 'Cadastro de máquinas', included: true },
        { text: 'Controle de manutenção', included: true },
        { text: 'Registro de abastecimento', included: true },
        { text: 'Relatórios básicos', included: true },
        { text: 'Suporte por email', included: true },
      ],
      buttonText: 'Escolher Plano',
      highlight: false,
    },
    {
      name: 'Professional',
      price: 'R$247',
      period: '/mês',
      description: 'Até 25 máquinas',
      features: [
        { text: 'Tudo do Starter', included: true },
        { text: 'Controle de aluguéis', included: true },
        { text: 'Relatórios avançados', included: true },
        { text: 'Dashboard completo', included: true },
        { text: 'Alertas automáticos', included: true },
        { text: 'Exportação de dados', included: true },
        { text: 'Suporte prioritário', included: true },
      ],
      buttonText: 'Escolher Plano',
      highlight: true,
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'R$497',
      period: '/mês',
      description: 'Até 50 máquinas',
      features: [
        { text: 'Tudo do Professional', included: true },
        { text: 'Multi-usuário avançado', included: true },
        { text: 'API personalizada', included: true },
        { text: 'Relatórios customizados', included: true },
        { text: 'Integração com ERP', included: true },
        { text: 'Gerente de sucesso', included: true },
        { text: 'Suporte 24/7', included: true },
      ],
      buttonText: 'Plano Atual',
      highlight: false,
      currentPlan: true,
    },
  ];

  return (
    <div className="container mx-auto p-6 space-y-8">
      <h1 className="text-4xl font-bold text-center text-foreground mb-2">Planos e Cobrança</h1>
      <p className="text-lg text-muted-foreground text-center mb-8">Gerencie sua assinatura e escolha o plano ideal para sua empresa</p>

      {/* Current Plan Summary */}
      <Card className="bg-card text-foreground shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-brand-blue/20">
              <Truck className="h-5 w-5 text-brand-blue" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Plano Atual:</p>
              <p className="text-lg font-semibold text-foreground">Nenhum</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary/20">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Valor</p>
              <p className="text-lg font-semibold text-foreground">R$ 0,00/mês</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-brand-green/20">
              <CalendarDays className="h-5 w-5 text-brand-green" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Próxima Cobrança</p>
              <p className="text-lg font-semibold text-foreground">N/A</p>
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="outline" className="text-primary hover:bg-primary/10" disabled>
              Gerenciar Assinatura
            </Button>
          </div>
        </div>
      </Card>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Alterar plano</h2>

      {/* Pricing Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <Card
            key={index}
            className={cn(
              "flex flex-col justify-between shadow-md",
              plan.highlight && "border-2 border-brand-blue shadow-lg",
              plan.currentPlan && "border-2 border-brand-green shadow-lg"
            )}
          >
            <CardHeader className="text-center">
              {plan.popular && (
                <span className="inline-block bg-brand-blue text-white text-xs font-semibold px-3 py-1 rounded-full mb-2 self-center">
                  Mais Popular
                </span>
              )}
              <CardTitle className="text-3xl font-bold text-foreground">{plan.name}</CardTitle>
              <CardDescription className="text-muted-foreground">{plan.description}</CardDescription>
              <p className="text-4xl font-extrabold text-primary mt-4">
                {plan.price}<span className="text-lg font-medium text-muted-foreground">{plan.period}</span>
              </p>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-2">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-2 text-foreground">
                    {feature.included ? (
                      <CheckCircle className="h-5 w-5 text-brand-green" />
                    ) : (
                      <XCircle className="h-5 w-5 text-muted-foreground" />
                    )}
                    <span>{feature.text}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className={cn(
                  "w-full",
                  plan.highlight ? "bg-brand-blue hover:bg-brand-blue/90" :
                  plan.currentPlan ? "bg-brand-green hover:bg-brand-green/90" :
                  "bg-primary hover:bg-primary/90"
                )}
                disabled={plan.currentPlan}
              >
                {plan.buttonText}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="mt-12">
        <h2 className="text-3xl font-bold text-center text-foreground mb-6">Perguntas Frequentes</h2>
        <div className="space-y-4">
          <Card className="p-4">
            <CardTitle className="text-lg mb-2">Como posso mudar meu plano?</CardTitle>
            <CardDescription>
              Você pode mudar seu plano a qualquer momento na seção "Gerenciar Assinatura" do seu perfil. As alterações serão aplicadas no próximo ciclo de faturamento.
            </CardDescription>
          </Card>
          <Card className="p-4">
            <CardTitle className="text-lg mb-2">Posso cancelar a qualquer momento?</CardTitle>
            <CardDescription>
              Sim, você pode cancelar sua assinatura a qualquer momento. Seu plano permanecerá ativo até o final do período de faturamento atual.
            </CardDescription>
          </Card>
          <Card className="p-4">
            <CardTitle className="text-lg mb-2">Vocês oferecem um período de teste?</CardTitle>
            <CardDescription>
              Atualmente, não oferecemos um período de teste gratuito, mas você pode começar com o plano Starter e fazer upgrade a qualquer momento.
            </CardDescription>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PlanosCobranca;