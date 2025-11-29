"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Check, Sparkles, Trophy, Zap, Crown, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AssinaturaPage() {
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "annual" | null>(null);
  const router = useRouter();

  const plans = [
    {
      id: "monthly",
      name: "Plano Mensal",
      price: "R$ 19,90",
      period: "/mês",
      description: "Acesso completo por 30 dias",
      checkoutUrl: "https://checkout.keoto.com/eb494336-1e30-4c0b-90e7-7bc3ce9f07f5",
      features: [
        "Planos nutricionais personalizados ilimitados",
        "Recomendações detalhadas por quilômetro",
        "Planos para 1 dia antes, dia da prova e recuperação",
        "Cálculos precisos de hidratação e suplementação",
        "Suporte via email",
        "Atualizações constantes"
      ],
      icon: Zap,
      gradient: "from-blue-500 to-cyan-600",
      borderColor: "border-blue-200 hover:border-blue-400",
      bgGradient: "from-blue-50 to-cyan-50"
    },
    {
      id: "annual",
      name: "Plano Anual",
      price: "R$ 79,90",
      period: "/ano",
      savings: "Economize R$ 158,90",
      description: "Melhor custo-benefício - 12 meses de acesso",
      checkoutUrl: "https://checkout.keoto.com/bdab24dd-56df-49a9-b1f4-9f2e2729a178",
      features: [
        "Tudo do plano mensal",
        "Planos nutricionais personalizados ilimitados",
        "Recomendações detalhadas por quilômetro",
        "Planos para 1 dia antes, dia da prova e recuperação",
        "Cálculos precisos de hidratação e suplementação",
        "Suporte prioritário via WhatsApp",
        "Acesso antecipado a novos recursos",
        "Consultoria nutricional mensal (1h)"
      ],
      icon: Crown,
      gradient: "from-purple-500 to-pink-600",
      borderColor: "border-purple-200 hover:border-purple-400",
      bgGradient: "from-purple-50 to-pink-50",
      popular: true
    }
  ];

  const handleSelectPlan = (checkoutUrl: string) => {
    // Redireciona diretamente para o checkout
    window.location.href = checkoutUrl;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-950 dark:to-pink-950 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-4 hover:bg-white/50 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          
          <div className="inline-block p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-xl">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Escolha Seu Plano Premium
          </h1>
          
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            Desbloqueie todo o potencial do Pace Nutri e tenha acesso a planos nutricionais completos e personalizados para suas provas
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <Card
                key={plan.id}
                className={`relative border-2 ${plan.borderColor} hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br ${plan.bgGradient} ${
                  plan.popular ? "ring-4 ring-purple-300 ring-offset-4" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      MAIS POPULAR
                    </div>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <div className={`inline-block p-4 bg-gradient-to-br ${plan.gradient} rounded-2xl shadow-lg mx-auto mb-4`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  
                  <div className="mt-4">
                    <span className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent dark:from-white dark:to-gray-300">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400 text-lg">{plan.period}</span>
                  </div>
                  
                  {plan.savings && (
                    <div className="mt-2 inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold">
                      {plan.savings}
                    </div>
                  )}
                  
                  <CardDescription className="mt-3 text-base">
                    {plan.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className={`p-1 bg-gradient-to-br ${plan.gradient} rounded-full flex-shrink-0 mt-0.5`}>
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => handleSelectPlan(plan.checkoutUrl)}
                    size="lg"
                    className={`w-full bg-gradient-to-r ${plan.gradient} hover:opacity-90 text-white font-bold py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300`}
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Assinar {plan.name}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Benefits Section */}
        <Card className="border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-xl">
          <CardHeader>
            <CardTitle className="text-center text-2xl bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
              Por que assinar o Pace Nutri Premium?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center space-y-3">
                <div className="inline-block p-4 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl shadow-lg">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg">Planos Personalizados</h3>
                <p className="text-gray-600 text-sm">
                  Cada plano é único e calculado com base em suas respostas, garantindo máxima eficiência
                </p>
              </div>

              <div className="text-center space-y-3">
                <div className="inline-block p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg">Resultados Comprovados</h3>
                <p className="text-gray-600 text-sm">
                  Baseado em ciência nutricional esportiva e testado por atletas de alto rendimento
                </p>
              </div>

              <div className="text-center space-y-3">
                <div className="inline-block p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg">Suporte Dedicado</h3>
                <p className="text-gray-600 text-sm">
                  Tire suas dúvidas e receba orientações de especialistas em nutrição esportiva
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <div className="mt-12 text-center space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Dúvidas Frequentes
          </h2>
          <div className="max-w-2xl mx-auto space-y-3 text-left">
            <details className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
              <summary className="font-semibold cursor-pointer">
                Posso cancelar a qualquer momento?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Sim! Você pode cancelar sua assinatura a qualquer momento sem taxas adicionais.
              </p>
            </details>
            
            <details className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
              <summary className="font-semibold cursor-pointer">
                Como funciona o pagamento?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Aceitamos cartão de crédito, PIX e boleto bancário. O pagamento é processado de forma segura pela Keoto.
              </p>
            </details>
            
            <details className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
              <summary className="font-semibold cursor-pointer">
                Posso gerar quantos planos eu quiser?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Sim! Com a assinatura premium, você tem acesso ilimitado a planos nutricionais personalizados.
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
