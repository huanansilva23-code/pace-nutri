"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { useRouter } from "next/navigation";
import { 
  Calculator, 
  Droplets, 
  Zap, 
  Apple, 
  Clock, 
  Trophy, 
  AlertCircle, 
  User, 
  Activity, 
  Thermometer, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Target, 
  Lock, 
  Check 
} from "lucide-react";

const quizSchema = z.object({
  age: z.number().min(16).max(100),
  weight: z.number().min(40).max(200),
  height: z.number().min(140).max(220),
  gender: z.enum(["male", "female"]),
  sport: z.enum(["running", "cycling", "triathlon"]),
  distance: z.number().min(1).max(200), // km
  pace: z.number().min(3).max(12), // min/km
  climate: z.enum(["cold", "mild", "hot", "very_hot"]),
  intensity: z.enum(["low", "moderate", "high", "very_high"]),
  sweat_rate: z.enum(["low", "normal", "high"]),
});

type QuizForm = z.infer<typeof quizSchema>;

// Função para gerar plano nutricional detalhado e personalizado
function generateDetailedNutritionPlan(data: QuizForm, duration: number) {
  const { sport, distance, climate, intensity, sweat_rate, weight } = data;
  
  // Calcular pontos de suplementação baseados na distância
  const gelPoints: number[] = [];
  const electrolytePoints: number[] = [];
  const waterPoints: number[] = [];
  
  // Definir intervalos baseados na intensidade e distância
  const gelInterval = intensity === "high" || intensity === "very_high" ? 8 : 10; // km
  const electrolyteInterval = climate === "hot" || climate === "very_hot" ? 6 : 8; // km
  const waterInterval = 3; // km
  
  // Gerar pontos específicos
  for (let km = gelInterval; km < distance; km += gelInterval) {
    gelPoints.push(Math.round(km));
  }
  
  for (let km = electrolyteInterval; km < distance; km += electrolyteInterval) {
    electrolytePoints.push(Math.round(km));
  }
  
  for (let km = waterInterval; km < distance; km += waterInterval) {
    waterPoints.push(Math.round(km));
  }
  
  // Personalizar refeições baseadas no esporte e distância
  const isLongDistance = distance > 21;
  const isVeryLongDistance = distance > 42;
  
  // 1 DIA ANTES DA PROVA
  const oneDayBefore = [
    {
      meal: "☀️ Café da Manhã (7h-8h)",
      items: [
        isLongDistance 
          ? "2 fatias de pão integral com mel + 1 banana + 1 ovo cozido"
          : "1 tigela de aveia com frutas vermelhas e 1 colher de mel",
        "Suco natural de laranja (300ml)",
        "Café ou chá sem açúcar"
      ]
    },
    {
      meal: "🍽️ Almoço (12h-13h)",
      items: [
        isVeryLongDistance
          ? "200g de arroz integral + 150g de frango grelhado + batata doce (150g) + salada verde"
          : isLongDistance
          ? "150g de arroz integral + 120g de frango grelhado + legumes cozidos"
          : "100g de arroz integral + 100g de frango ou peixe + salada",
        "Suco natural ou água de coco (300ml)",
        "Evite alimentos gordurosos e frituras"
      ]
    },
    {
      meal: "🥤 Lanche da Tarde (16h-17h)",
      items: [
        "1 banana com 1 colher de pasta de amendoim",
        isLongDistance ? "1 barra de cereal integral" : "Castanhas (30g)",
        "Água (500ml)"
      ]
    },
    {
      meal: "🌙 Jantar (19h-20h)",
      items: [
        isLongDistance
          ? "Massa integral (150g) com molho de tomate caseiro + peito de frango desfiado (100g)"
          : "Sopa de legumes com frango + 2 fatias de pão integral",
        "Salada verde leve",
        "Evite alimentos pesados e de difícil digestão",
        "Hidratação: 2L de água ao longo do dia"
      ]
    }
  ];
  
  // DIA DA PROVA
  const raceDay = [
    {
      meal: "☀️ Café da Manhã (2-3h antes da largada)",
      items: [
        isLongDistance
          ? "2 fatias de pão branco com geleia + 1 banana madura"
          : "1 tigela pequena de aveia com mel + 1 banana",
        "Café com açúcar (se acostumado) ou chá",
        "Água (300-500ml)",
        "⚠️ Evite fibras em excesso e alimentos novos"
      ]
    },
    {
      meal: "⏰ 30-45min antes da largada",
      items: [
        "1 gel de carboidrato (opcional, se acostumado)",
        "Água (200ml)",
        "Mantenha-se hidratado mas não exagere"
      ]
    },
    {
      meal: "🏃 Durante a Prova - Hidratação",
      items: waterPoints.length > 0 
        ? waterPoints.map(km => `💧 Km ${km}: Beba 150-200ml de água`)
        : ["💧 A cada 15-20 minutos: Beba 150-200ml de água"]
    },
    {
      meal: "🏃 Durante a Prova - Carboidratos (Géis)",
      items: gelPoints.length > 0
        ? gelPoints.map(km => `⚡ Km ${km}: Tome 1 gel de carboidrato (25-30g) com água`)
        : distance > 10 
        ? ["⚡ Consuma 30-60g de carboidratos por hora (géis ou bebida isotônica)"]
        : ["⚡ Para distâncias curtas, hidratação é suficiente"]
    },
    {
      meal: "🏃 Durante a Prova - Eletrólitos",
      items: electrolytePoints.length > 0
        ? electrolytePoints.map(km => `🧂 Km ${km}: Tome 1 cápsula de sal ou bebida com eletrólitos`)
        : climate === "hot" || climate === "very_hot"
        ? ["🧂 A cada 30-45 minutos: Reponha eletrólitos (cápsulas de sal ou isotônico)"]
        : ["🧂 Eletrólitos conforme necessidade (sinais: cãibras, tontura)"]
    }
  ];
  
  // APÓS A PROVA
  const afterRace = [
    {
      meal: "⚡ Imediatamente após (0-30min)",
      items: [
        "Bebida de recuperação: 300ml de bebida com carboidratos e proteínas (proporção 3:1)",
        "Ou: 1 banana + 200ml de leite com achocolatado",
        "Água à vontade",
        "Objetivo: Repor glicogênio e iniciar recuperação muscular"
      ]
    },
    {
      meal: "🍽️ Refeição Principal (1-2h após)",
      items: [
        isLongDistance
          ? "Arroz ou macarrão (150g) + Frango ou peixe (150g) + Batata doce (100g) + Salada"
          : "Arroz (100g) + Proteína magra (120g) + Legumes",
        "Suco natural ou água de coco",
        "Sobremesa: Frutas frescas",
        "Objetivo: Refeição completa para recuperação"
      ]
    },
    {
      meal: "🌙 Próximas 24h - Hidratação",
      items: [
        `Beba ${(weight * 0.05).toFixed(1)}L de água ao longo do dia`,
        "Inclua água de coco e sucos naturais",
        "Monitore a cor da urina (deve estar clara)",
        `Meta: Repor 150% do peso perdido durante a prova`
      ]
    },
    {
      meal: "🌙 Próximas 24h - Alimentação",
      items: [
        "Continue com refeições ricas em carboidratos e proteínas",
        "Inclua alimentos anti-inflamatórios (frutas vermelhas, peixes, nozes)",
        "Evite álcool nas primeiras 24h",
        "Durma bem para otimizar a recuperação"
      ]
    }
  ];
  
  return {
    oneDayBefore,
    raceDay,
    afterRace
  };
}

export default function QuizPage() {
  const [step, setStep] = useState(1);
  const [hydration, setHydration] = useState<number | null>(null);
  const [carbs, setCarbs] = useState<number | null>(null);
  const [electrolytes, setElectrolytes] = useState<number | null>(null);
  const [detailedPlan, setDetailedPlan] = useState<{
    oneDayBefore: Array<{ meal: string; items: string[] }>;
    raceDay: Array<{ meal: string; items: string[] }>;
    afterRace: Array<{ meal: string; items: string[] }>;
  } | null>(null);
  const [validationError, setValidationError] = useState<string>("");
  const router = useRouter();

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<QuizForm>({
    resolver: zodResolver(quizSchema),
  });

  const totalSteps = 5;

  // Watch all form values
  const formValues = watch();

  const onSubmit = (data: QuizForm) => {
    // Calculate duration based on distance and pace
    const calculatedDuration = data.distance * data.pace; // minutes

    // CÁLCULO DE HIDRATAÇÃO PERSONALIZADO
    // Fórmula base: peso * fator de atividade * duração em horas
    const durationHours = calculatedDuration / 60;
    
    // Fator base por esporte
    const sportFactor = data.sport === "running" ? 0.8 : data.sport === "cycling" ? 0.6 : 0.7;
    
    // Multiplicadores de clima
    const climateMultiplier = {
      cold: 0.7,
      mild: 1.0,
      hot: 1.3,
      very_hot: 1.6
    }[data.climate];
    
    // Multiplicadores de intensidade
    const intensityMultiplier = {
      low: 0.8,
      moderate: 1.0,
      high: 1.2,
      very_high: 1.4
    }[data.intensity];
    
    // Multiplicadores de taxa de suor
    const sweatMultiplier = {
      low: 0.8,
      normal: 1.0,
      high: 1.3
    }[data.sweat_rate];

    // Cálculo final de hidratação (em litros)
    const calculatedHydration = data.weight * sportFactor * durationHours * climateMultiplier * intensityMultiplier * sweatMultiplier / 100;

    // CÁLCULO DE CARBOIDRATOS PERSONALIZADO
    // Fórmula: gramas por hora baseado na intensidade e duração
    const carbsPerHourBase = {
      low: 30,
      moderate: 45,
      high: 60,
      very_high: 75
    }[data.intensity];
    
    // Ajuste por esporte
    const carbsSportMultiplier = data.sport === "triathlon" ? 1.2 : 1.0;
    
    // Cálculo final de carboidratos (em gramas)
    const calculatedCarbs = carbsPerHourBase * durationHours * carbsSportMultiplier;

    // CÁLCULO DE ELETRÓLITOS PERSONALIZADO
    // Baseado na hidratação total e condições
    const electrolyteBaseFactor = {
      cold: 1,
      mild: 1.5,
      hot: 2,
      very_hot: 2.5
    }[data.climate];
    
    const electrolyteSweatFactor = {
      low: 0.8,
      normal: 1.0,
      high: 1.3
    }[data.sweat_rate];
    
    // Cálculo final de eletrólitos (pacotes por litro)
    const calculatedElectrolytes = Math.round(electrolyteBaseFactor * electrolyteSweatFactor);

    // Generate detailed nutrition plan based on ALL quiz answers
    const plan = generateDetailedNutritionPlan(data, calculatedDuration);

    setHydration(calculatedHydration);
    setCarbs(calculatedCarbs);
    setElectrolytes(calculatedElectrolytes);
    setDetailedPlan(plan);
    setStep(totalSteps); // Vai para o passo 5 (resultado)
  };

  // Validação para cada step
  const validateStep = (currentStep: number): boolean => {
    setValidationError("");

    switch (currentStep) {
      case 1:
        if (!formValues.age || formValues.age < 16 || formValues.age > 100) {
          setValidationError("Por favor, preencha sua idade (16-100 anos)");
          return false;
        }
        if (!formValues.weight || formValues.weight < 40 || formValues.weight > 200) {
          setValidationError("Por favor, preencha seu peso (40-200 kg)");
          return false;
        }
        if (!formValues.height || formValues.height < 140 || formValues.height > 220) {
          setValidationError("Por favor, preencha sua altura (140-220 cm)");
          return false;
        }
        if (!formValues.gender) {
          setValidationError("Por favor, selecione seu gênero");
          return false;
        }
        return true;

      case 2:
        if (!formValues.sport) {
          setValidationError("Por favor, selecione seu esporte principal");
          return false;
        }
        if (!formValues.distance || formValues.distance < 1 || formValues.distance > 200) {
          setValidationError("Por favor, preencha a distância planejada (1-200 km)");
          return false;
        }
        if (!formValues.pace || formValues.pace < 3 || formValues.pace > 12) {
          setValidationError("Por favor, preencha seu pace médio (3-12 min/km)");
          return false;
        }
        return true;

      case 3:
        if (!formValues.climate) {
          setValidationError("Por favor, selecione o clima durante o treino");
          return false;
        }
        if (!formValues.intensity) {
          setValidationError("Por favor, selecione a intensidade do treino");
          return false;
        }
        if (!formValues.sweat_rate) {
          setValidationError("Por favor, selecione sua taxa de suor");
          return false;
        }
        return true;

      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    setValidationError("");
    setStep(step - 1);
  };

  const getStepIcon = (stepNumber: number) => {
    switch (stepNumber) {
      case 1:
        return <User className="w-6 h-6" />;
      case 2:
        return <Activity className="w-6 h-6" />;
      case 3:
        return <Thermometer className="w-6 h-6" />;
      case 4:
        return <Calculator className="w-6 h-6" />;
      case 5:
        return <Trophy className="w-6 h-6" />;
      default:
        return null;
    }
  };

  const getStepTitle = (stepNumber: number) => {
    switch (stepNumber) {
      case 1:
        return "Informações Pessoais";
      case 2:
        return "Seu Esporte";
      case 3:
        return "Condições de Treino";
      case 4:
        return "Calcular Plano";
      case 5:
        return "Seu Resultado";
      default:
        return "";
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Conte-nos sobre você
                </h3>
                <p className="text-sm text-gray-600">Precisamos conhecer seu perfil</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="group">
                <Label htmlFor="age" className="text-sm font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-500" />
                  Idade *
                </Label>
                <Input
                  id="age"
                  type="number"
                  {...register("age", { valueAsNumber: true })}
                  placeholder="Digite sua idade"
                  className="mt-2 border-2 focus:border-purple-500 transition-all duration-300 hover:border-purple-300"
                />
                {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="group">
                  <Label htmlFor="weight" className="text-sm font-semibold flex items-center gap-2">
                    <Target className="w-4 h-4 text-blue-500" />
                    Peso (kg) *
                  </Label>
                  <Input
                    id="weight"
                    type="number"
                    {...register("weight", { valueAsNumber: true })}
                    placeholder="Ex: 70"
                    className="mt-2 border-2 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                  />
                  {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight.message}</p>}
                </div>

                <div className="group">
                  <Label htmlFor="height" className="text-sm font-semibold flex items-center gap-2">
                    <Activity className="w-4 h-4 text-green-500" />
                    Altura (cm) *
                  </Label>
                  <Input
                    id="height"
                    type="number"
                    {...register("height", { valueAsNumber: true })}
                    placeholder="Ex: 175"
                    className="mt-2 border-2 focus:border-green-500 transition-all duration-300 hover:border-green-300"
                  />
                  {errors.height && <p className="text-red-500 text-sm mt-1">{errors.height.message}</p>}
                </div>
              </div>

              <div>
                <Label className="text-sm font-semibold mb-3 block">Gênero *</Label>
                <RadioGroup 
                  value={formValues.gender} 
                  onValueChange={(value) => setValue("gender", value as "male" | "female")} 
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="relative">
                    <RadioGroupItem value="male" id="male" className="peer sr-only" />
                    <Label
                      htmlFor="male"
                      className="flex items-center justify-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-gradient-to-br peer-data-[state=checked]:from-blue-50 peer-data-[state=checked]:to-blue-100 peer-data-[state=checked]:shadow-lg"
                    >
                      <User className="w-5 h-5" />
                      Masculino
                    </Label>
                  </div>
                  <div className="relative">
                    <RadioGroupItem value="female" id="female" className="peer sr-only" />
                    <Label
                      htmlFor="female"
                      className="flex items-center justify-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:border-pink-500 hover:bg-pink-50 peer-data-[state=checked]:border-pink-600 peer-data-[state=checked]:bg-gradient-to-br peer-data-[state=checked]:from-pink-50 peer-data-[state=checked]:to-pink-100 peer-data-[state=checked]:shadow-lg"
                    >
                      <User className="w-5 h-5" />
                      Feminino
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Seu Esporte
                </h3>
                <p className="text-sm text-gray-600">Qual é sua modalidade principal?</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-semibold mb-3 block">Esporte principal *</Label>
                <RadioGroup 
                  value={formValues.sport} 
                  onValueChange={(value) => setValue("sport", value as "running" | "cycling" | "triathlon")} 
                  className="space-y-3"
                >
                  <div className="relative">
                    <RadioGroupItem value="running" id="running" className="peer sr-only" />
                    <Label
                      htmlFor="running"
                      className="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:border-orange-500 hover:bg-orange-50 peer-data-[state=checked]:border-orange-600 peer-data-[state=checked]:bg-gradient-to-r peer-data-[state=checked]:from-orange-50 peer-data-[state=checked]:to-red-50 peer-data-[state=checked]:shadow-lg"
                    >
                      <Activity className="w-6 h-6 text-orange-600" />
                      <div>
                        <div className="font-semibold">Corrida de Rua</div>
                        <div className="text-xs text-gray-600">5km, 10km, meia maratona, maratona</div>
                      </div>
                    </Label>
                  </div>
                  <div className="relative">
                    <RadioGroupItem value="cycling" id="cycling" className="peer sr-only" />
                    <Label
                      htmlFor="cycling"
                      className="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-gradient-to-r peer-data-[state=checked]:from-blue-50 peer-data-[state=checked]:to-cyan-50 peer-data-[state=checked]:shadow-lg"
                    >
                      <Zap className="w-6 h-6 text-blue-600" />
                      <div>
                        <div className="font-semibold">Ciclismo</div>
                        <div className="text-xs text-gray-600">Estrada, MTB, gravel</div>
                      </div>
                    </Label>
                  </div>
                  <div className="relative">
                    <RadioGroupItem value="triathlon" id="triathlon" className="peer sr-only" />
                    <Label
                      htmlFor="triathlon"
                      className="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:border-purple-500 hover:bg-purple-50 peer-data-[state=checked]:border-purple-600 peer-data-[state=checked]:bg-gradient-to-r peer-data-[state=checked]:from-purple-50 peer-data-[state=checked]:to-pink-50 peer-data-[state=checked]:shadow-lg"
                    >
                      <Trophy className="w-6 h-6 text-purple-600" />
                      <div>
                        <div className="font-semibold">Triatlo</div>
                        <div className="text-xs text-gray-600">Sprint, olímpico, meio ironman, ironman</div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="group">
                  <Label htmlFor="distance" className="text-sm font-semibold flex items-center gap-2">
                    <Target className="w-4 h-4 text-green-500" />
                    Distância (km) *
                  </Label>
                  <Input
                    id="distance"
                    type="number"
                    step="0.1"
                    {...register("distance", { valueAsNumber: true })}
                    placeholder="Ex: 10.0"
                    className="mt-2 border-2 focus:border-green-500 transition-all duration-300 hover:border-green-300"
                  />
                  {errors.distance && <p className="text-red-500 text-sm mt-1">{errors.distance.message}</p>}
                </div>

                <div className="group">
                  <Label htmlFor="pace" className="text-sm font-semibold flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-500" />
                    Pace (min/km) *
                  </Label>
                  <Input
                    id="pace"
                    type="number"
                    step="0.1"
                    {...register("pace", { valueAsNumber: true })}
                    placeholder="Ex: 5.0"
                    className="mt-2 border-2 focus:border-blue-500 transition-all duration-300 hover:border-blue-300"
                  />
                  {errors.pace && <p className="text-red-500 text-sm mt-1">{errors.pace.message}</p>}
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl">
                <Thermometer className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  Condições de Treino
                </h3>
                <p className="text-sm text-gray-600">Como será seu ambiente de prova?</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <Label className="text-sm font-semibold mb-3 block flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-orange-500" />
                  Clima durante o treino *
                </Label>
                <Select value={formValues.climate} onValueChange={(value) => setValue("climate", value as any)}>
                  <SelectTrigger className="border-2 hover:border-orange-400 transition-all duration-300">
                    <SelectValue placeholder="Selecione o clima" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cold" className="cursor-pointer hover:bg-blue-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        Frio (&lt; 10°C)
                      </div>
                    </SelectItem>
                    <SelectItem value="mild" className="cursor-pointer hover:bg-green-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        Ameno (10-20°C)
                      </div>
                    </SelectItem>
                    <SelectItem value="hot" className="cursor-pointer hover:bg-orange-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                        Quente (20-30°C)
                      </div>
                    </SelectItem>
                    <SelectItem value="very_hot" className="cursor-pointer hover:bg-red-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500"></div>
                        Muito quente (&gt; 30°C)
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-semibold mb-3 block flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  Intensidade do treino *
                </Label>
                <Select value={formValues.intensity} onValueChange={(value) => setValue("intensity", value as any)}>
                  <SelectTrigger className="border-2 hover:border-yellow-400 transition-all duration-300">
                    <SelectValue placeholder="Selecione a intensidade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low" className="cursor-pointer hover:bg-green-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        Baixa - Treino leve/regenerativo
                      </div>
                    </SelectItem>
                    <SelectItem value="moderate" className="cursor-pointer hover:bg-blue-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        Moderada - Ritmo confortável
                      </div>
                    </SelectItem>
                    <SelectItem value="high" className="cursor-pointer hover:bg-orange-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                        Alta - Ritmo forte
                      </div>
                    </SelectItem>
                    <SelectItem value="very_high" className="cursor-pointer hover:bg-red-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500"></div>
                        Muito alta - Máximo esforço
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-semibold mb-3 block flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-cyan-500" />
                  Taxa de suor *
                </Label>
                <Select value={formValues.sweat_rate} onValueChange={(value) => setValue("sweat_rate", value as any)}>
                  <SelectTrigger className="border-2 hover:border-cyan-400 transition-all duration-300">
                    <SelectValue placeholder="Selecione sua taxa de suor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low" className="cursor-pointer hover:bg-blue-50">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-blue-400" />
                        Baixa - Suo pouco
                      </div>
                    </SelectItem>
                    <SelectItem value="normal" className="cursor-pointer hover:bg-cyan-50">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-cyan-500" />
                        Normal - Suo moderadamente
                      </div>
                    </SelectItem>
                    <SelectItem value="high" className="cursor-pointer hover:bg-blue-50">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-blue-600" />
                        Alta - Suo muito
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center space-y-6 py-8 animate-in fade-in zoom-in duration-500">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full blur-2xl opacity-20 animate-pulse"></div>
              <div className="relative p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full w-32 h-32 mx-auto flex items-center justify-center shadow-2xl">
                <Calculator className="w-16 h-16 text-white animate-bounce" />
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Pronto para descobrir?
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Vamos processar suas respostas e criar um plano nutricional personalizado especialmente para você!
              </p>
            </div>
            <Button 
              onClick={handleSubmit(onSubmit)} 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Calcular Meu Plano
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        );

      case 5:
        return (
          <div className="space-y-8 animate-in fade-in zoom-in duration-700">
            <div className="text-center space-y-3">
              <div className="inline-block p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-xl">
                <Trophy className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Seu Plano Nutricional
              </h3>
              <p className="text-gray-600">Personalizado para o seu perfil e objetivos</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-2 border-blue-200 hover:border-blue-400 hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-blue-50 to-cyan-50">
                <CardHeader>
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl w-fit mx-auto shadow-lg">
                    <Droplets className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-center text-blue-900">Hidratação</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    {hydration?.toFixed(1)}L
                  </p>
                  <p className="text-sm text-gray-600 mt-2">durante o treino</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-200 hover:border-green-400 hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-green-50 to-emerald-50">
                <CardHeader>
                  <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl w-fit mx-auto shadow-lg">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-center text-green-900">Carboidratos</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {carbs?.toFixed(0)}g
                  </p>
                  <p className="text-sm text-gray-600 mt-2">total recomendado</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-200 hover:border-purple-400 hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-purple-50 to-pink-50">
                <CardHeader>
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl w-fit mx-auto shadow-lg">
                    <Calculator className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-center text-purple-900">Eletrólitos</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {electrolytes}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">pacotes por litro</p>
                </CardContent>
              </Card>
            </div>
            
            {detailedPlan && (
              <div className="space-y-6">
                {/* Preview parcial do 1 DIA ANTES DA PROVA */}
                <Card className="border-2 border-yellow-200 hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-yellow-50 to-orange-50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white/90 backdrop-blur-sm z-10 flex items-end justify-center pb-8">
                    <div className="text-center space-y-4">
                      <div className="inline-block p-4 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl shadow-xl">
                        <Lock className="w-10 h-10 text-white" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xl font-bold text-gray-800">Conteúdo Bloqueado</p>
                        <p className="text-gray-600 max-w-md mx-auto">
                          Desbloqueie o plano completo com todas as refeições detalhadas
                        </p>
                      </div>
                      <Button 
                        onClick={() => router.push("/assinatura")} 
                        size="lg"
                        className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white font-bold px-8 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                      >
                        <Trophy className="w-5 h-5 mr-2" />
                        Desbloquear Plano Completo
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <div className="flex items-center justify-center gap-3">
                      <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl shadow-lg">
                        <Clock className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-2xl bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                        📅 1 Dia Antes da Prova
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4 blur-sm">
                    {detailedPlan.oneDayBefore.slice(0, 2).map((section, index) => (
                      <div key={index} className="p-4 bg-white rounded-xl shadow-md border-l-4 border-yellow-500">
                        <h4 className="font-bold text-lg text-yellow-700 mb-2">{section.meal}</h4>
                        <ul className="space-y-1.5">
                          {section.items.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1.5 flex-shrink-0"></div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Preview parcial do DIA DA PROVA */}
                <Card className="border-2 border-red-200 hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-red-50 to-pink-50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white/90 backdrop-blur-sm z-10 flex items-end justify-center pb-8">
                    <div className="text-center space-y-4">
                      <div className="inline-block p-4 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl shadow-xl">
                        <Lock className="w-10 h-10 text-white" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xl font-bold text-gray-800">Conteúdo Bloqueado</p>
                        <p className="text-gray-600 max-w-md mx-auto">
                          Veja exatamente quando consumir géis, água e eletrólitos por quilômetro
                        </p>
                      </div>
                      <Button 
                        onClick={() => router.push("/assinatura")} 
                        size="lg"
                        className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-bold px-8 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                      >
                        <Trophy className="w-5 h-5 mr-2" />
                        Desbloquear Plano Completo
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <div className="flex items-center justify-center gap-3">
                      <div className="p-3 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl shadow-lg">
                        <Trophy className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-2xl bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                        🏃 Dia da Prova
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4 blur-sm">
                    {detailedPlan.raceDay.slice(0, 2).map((section, index) => (
                      <div key={index} className="p-4 bg-white rounded-xl shadow-md border-l-4 border-red-500">
                        <h4 className="font-bold text-lg text-red-700 mb-2">{section.meal}</h4>
                        <ul className="space-y-1.5">
                          {section.items.slice(0, 2).map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0"></div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Preview parcial do APÓS A PROVA */}
                <Card className="border-2 border-green-200 hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-green-50 to-emerald-50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white/90 backdrop-blur-sm z-10 flex items-end justify-center pb-8">
                    <div className="text-center space-y-4">
                      <div className="inline-block p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-xl">
                        <Lock className="w-10 h-10 text-white" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xl font-bold text-gray-800">Conteúdo Bloqueado</p>
                        <p className="text-gray-600 max-w-md mx-auto">
                          Guia completo de recuperação pós-prova com horários específicos
                        </p>
                      </div>
                      <Button 
                        onClick={() => router.push("/assinatura")} 
                        size="lg"
                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold px-8 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                      >
                        <Trophy className="w-5 h-5 mr-2" />
                        Desbloquear Plano Completo
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <div className="flex items-center justify-center gap-3">
                      <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg">
                        <Apple className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        💪 Após a Prova - Recuperação
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4 blur-sm">
                    {detailedPlan.afterRace.slice(0, 2).map((section, index) => (
                      <div key={index} className="p-4 bg-white rounded-xl shadow-md border-l-4 border-green-500">
                        <h4 className="font-bold text-lg text-green-700 mb-2">{section.meal}</h4>
                        <ul className="space-y-1.5">
                          {section.items.slice(0, 2).map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}
            
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 p-8 shadow-2xl">
              <div className="absolute inset-0 bg-black opacity-10"></div>
              <div className="relative space-y-4 text-center">
                <div className="inline-block p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-white font-bold text-2xl">Desbloqueie Seu Plano Completo</h3>
                <p className="text-white/90 max-w-2xl mx-auto text-lg">
                  Tenha acesso a todas as refeições detalhadas, horários específicos, pontos de suplementação por quilômetro e muito mais!
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Check className="w-5 h-5 text-white" />
                    <span className="text-white font-semibold">Planos ilimitados</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Check className="w-5 h-5 text-white" />
                    <span className="text-white font-semibold">Detalhes por km</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Check className="w-5 h-5 text-white" />
                    <span className="text-white font-semibold">Suporte dedicado</span>
                  </div>
                </div>
                <Button 
                  onClick={() => router.push("/assinatura")} 
                  size="lg"
                  className="bg-white text-orange-600 hover:bg-gray-100 font-bold px-10 py-7 text-xl rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 mt-6"
                >
                  <Trophy className="w-6 h-6 mr-2" />
                  Ver Planos Premium
                  <ChevronRight className="w-6 h-6 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-950 dark:to-pink-950 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-2xl border-2 border-purple-200 dark:border-purple-800 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-6">
            <CardTitle className="text-center text-3xl font-bold text-white flex items-center justify-center gap-3">
              <Sparkles className="w-8 h-8" />
              Quiz Nutricional - Pace Nutri
              <Sparkles className="w-8 h-8" />
            </CardTitle>
          </div>

          <CardHeader className="pb-4">
            {step <= totalSteps && step !== 5 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex flex-col items-center gap-2">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                          s <= step
                            ? "bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-lg scale-110"
                            : "bg-gray-200 text-gray-400"
                        }`}
                      >
                        {getStepIcon(s)}
                      </div>
                      <span className={`text-xs font-medium ${s <= step ? "text-purple-600" : "text-gray-400"}`}>
                        {getStepTitle(s)}
                      </span>
                    </div>
                  ))}
                </div>
                <Progress 
                  value={(step / totalSteps) * 100} 
                  className="h-3 bg-gray-200"
                />
                <p className="text-center text-sm font-semibold text-purple-600">
                  Etapa {step} de {totalSteps}
                </p>
              </div>
            )}
          </CardHeader>

          <CardContent className="p-8">
            <form onSubmit={handleSubmit(onSubmit)}>
              {renderStep()}
              
              {validationError && (
                <div className="mt-6 p-4 bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-300 rounded-xl flex items-start gap-3 animate-in slide-in-from-top duration-300 shadow-lg">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 font-medium">{validationError}</p>
                </div>
              )}
              
              {step < totalSteps && step !== 4 && (
                <div className="flex justify-between mt-8 gap-4">
                  {step > 1 && (
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={prevStep}
                      className="flex items-center gap-2 border-2 hover:bg-gray-100 hover:scale-105 transition-all duration-300 px-6 py-6 text-lg rounded-xl"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Anterior
                    </Button>
                  )}
                  <Button 
                    type="button" 
                    onClick={nextStep} 
                    className="ml-auto flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 hover:scale-105 transition-all duration-300 px-6 py-6 text-lg rounded-xl shadow-lg"
                  >
                    Próximo
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
