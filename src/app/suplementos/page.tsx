import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Target, Users, Star } from "lucide-react";

const supplements = [
  {
    name: "Carbo Gel",
    category: "Carboidratos",
    description: "Gel de carboidratos de rápida absorção para manter energia durante treinos intensos.",
    benefits: ["Energia rápida", "Fácil digestão", "Sem água necessária"],
    whenToUse: "Durante treinos >60min ou competições",
    dosage: "1 gel a cada 30-45 minutos",
    rating: 4.8,
    reviews: 156,
  },
  {
    name: "Gatorade",
    category: "Hidratação + Eletrólitos",
    description: "Bebida isotônica com carboidratos e eletrólitos para reposição durante exercícios.",
    benefits: ["Hidratação", "Eletrólitos", "Carboidratos"],
    whenToUse: "Treinos >45min em clima quente",
    dosage: "500-1000ml por hora",
    rating: 4.6,
    reviews: 203,
  },
  {
    name: "Sais de Reidratação",
    category: "Eletrólitos",
    description: "Suplemento com sódio, potássio e outros minerais essenciais.",
    benefits: ["Previne cãibras", "Mantém equilíbrio", "Sem carboidratos"],
    whenToUse: "Treinos longos ou clima quente",
    dosage: "1 sachê por litro de água",
    rating: 4.7,
    reviews: 89,
  },
  {
    name: "Barra de Energia",
    category: "Carboidratos + Proteínas",
    description: "Barra energética com carboidratos complexos e proteínas para sustento prolongado.",
    benefits: ["Sustento prolongado", "Proteínas", "Conveniente"],
    whenToUse: "Treinos >2h ou como refeição",
    dosage: "1 barra a cada 1-2 horas",
    rating: 4.5,
    reviews: 124,
  },
  {
    name: "Café com BCAAs",
    category: "Aminoácidos",
    description: "Mistura de cafeína e aminoácidos de cadeia ramificada para energia e recuperação.",
    benefits: ["Energia", "Reduz fadiga muscular", "Recuperação"],
    whenToUse: "Antes de treinos matinais",
    dosage: "1 dose 30min antes do treino",
    rating: 4.9,
    reviews: 78,
  },
  {
    name: "Beta Alanina",
    category: "Performance",
    description: "Aminoácido que ajuda a melhorar resistência e reduzir fadiga muscular.",
    benefits: ["Melhora resistência", "Reduz fadiga", "Aumenta força"],
    whenToUse: "Diariamente para atletas",
    dosage: "3-5g por dia",
    rating: 4.4,
    reviews: 67,
  },
];

export default function SuplementosPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Dicas de Suplementos</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Descubra os melhores suplementos para otimizar sua performance em corrida, ciclismo e triatlo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {supplements.map((supplement, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary">{supplement.category}</Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{supplement.rating}</span>
                    <span className="text-sm text-gray-500">({supplement.reviews})</span>
                  </div>
                </div>
                <CardTitle className="text-xl">{supplement.name}</CardTitle>
                <CardDescription>{supplement.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center">
                      <Target className="w-4 h-4 mr-2" />
                      Benefícios
                    </h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {supplement.benefits.map((benefit, i) => (
                        <li key={i}>• {benefit}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      Quando usar
                    </h4>
                    <p className="text-sm text-gray-600">{supplement.whenToUse}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Dosagem recomendada</h4>
                    <p className="text-sm text-gray-600">{supplement.dosage}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Precisa de ajuda para escolher?</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Nosso plano premium inclui recomendações personalizadas de suplementos baseadas no seu perfil e objetivos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all">
              Fazer Quiz Personalizado
            </Button>
            <Button variant="outline" className="hover:scale-105 transition-all">
              Ver Planos Premium
            </Button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Dicas Gerais</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="pt-6">
                <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Consulte profissionais</h4>
                <p className="text-sm text-gray-600">
                  Sempre consulte um nutricionista ou médico antes de iniciar qualquer suplementação.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Target className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Teste primeiro</h4>
                <p className="text-sm text-gray-600">
                  Teste suplementos em treinos leves antes de competições importantes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}