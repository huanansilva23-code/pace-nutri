"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Settings, History, Trophy, Calculator } from "lucide-react";

export default function PerfilPage() {
  const [isEditing, setIsEditing] = useState(false);

  // Mock user data
  const [userData, setUserData] = useState({
    name: "João Silva",
    email: "joao@email.com",
    age: 30,
    weight: 75,
    height: 175,
    sport: "running",
    level: "intermediate",
  });

  const mockPlans = [
    {
      id: 1,
      date: "2024-01-15",
      sport: "Corrida",
      hydration: 2.5,
      carbs: 45,
      electrolytes: 2,
      status: "completed",
    },
    {
      id: 2,
      date: "2024-01-10",
      sport: "Ciclismo",
      hydration: 3.2,
      carbs: 60,
      electrolytes: 3,
      status: "completed",
    },
    {
      id: 3,
      date: "2024-01-05",
      sport: "Triatlo",
      hydration: 4.1,
      carbs: 75,
      electrolytes: 4,
      status: "premium",
    },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Here you would save to database
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <Avatar className="w-20 h-20">
            <AvatarFallback className="text-2xl">JS</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold">{userData.name}</h1>
            <p className="text-gray-600">{userData.email}</p>
            <Badge variant="secondary" className="mt-1">Atleta Intermediário</Badge>
          </div>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Perfil
            </TabsTrigger>
            <TabsTrigger value="plans" className="flex items-center gap-2">
              <History className="w-4 h-4" />
              Planos
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              Conquistas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Dados Pessoais</CardTitle>
                  <Button
                    variant="outline"
                    onClick={() => setIsEditing(!isEditing)}
                    className="hover:scale-105 transition-all"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    {isEditing ? "Cancelar" : "Editar"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Nome</Label>
                    <Input
                      id="name"
                      value={userData.name}
                      onChange={(e) => setUserData({...userData, name: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={userData.email}
                      onChange={(e) => setUserData({...userData, email: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label htmlFor="age">Idade</Label>
                    <Input
                      id="age"
                      type="number"
                      value={userData.age}
                      onChange={(e) => setUserData({...userData, age: parseInt(e.target.value)})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label htmlFor="weight">Peso (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      value={userData.weight}
                      onChange={(e) => setUserData({...userData, weight: parseInt(e.target.value)})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label htmlFor="height">Altura (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      value={userData.height}
                      onChange={(e) => setUserData({...userData, height: parseInt(e.target.value)})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label>Esporte Principal</Label>
                    <Select
                      value={userData.sport}
                      onValueChange={(value) => setUserData({...userData, sport: value})}
                      disabled={!isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="running">Corrida</SelectItem>
                        <SelectItem value="cycling">Ciclismo</SelectItem>
                        <SelectItem value="triathlon">Triatlo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {isEditing && (
                  <div className="flex justify-end">
                    <Button onClick={handleSave} className="hover:scale-105 transition-all">
                      Salvar Alterações
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="plans">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Histórico de Planos</h2>
                <Button className="hover:scale-105 transition-all">
                  <Calculator className="w-4 h-4 mr-2" />
                  Gerar Novo Plano
                </Button>
              </div>
              {mockPlans.map((plan) => (
                <Card key={plan.id}>
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold">{plan.sport} - {plan.date}</h3>
                        <Badge variant={plan.status === "premium" ? "default" : "secondary"}>
                          {plan.status === "premium" ? "Premium" : "Básico"}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm" className="hover:scale-105 transition-all">
                        Ver Detalhes
                      </Button>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-blue-600">{plan.hydration}L</p>
                        <p className="text-sm text-gray-600">Hidratação</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-green-600">{plan.carbs}g</p>
                        <p className="text-sm text-gray-600">Carboidratos</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-purple-600">{plan.electrolytes}</p>
                        <p className="text-sm text-gray-600">Eletrólitos</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="pt-6 text-center">
                  <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Primeiro Quiz</h3>
                  <p className="text-sm text-gray-600">Completou seu primeiro quiz nutricional</p>
                  <Badge className="mt-2">Conquistado</Badge>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <User className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Perfil Completo</h3>
                  <p className="text-sm text-gray-600">Preencheu todas as informações do perfil</p>
                  <Badge className="mt-2">Conquistado</Badge>
                </CardContent>
              </Card>
              <Card className="opacity-50">
                <CardContent className="pt-6 text-center">
                  <Calculator className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">10 Planos</h3>
                  <p className="text-sm text-gray-600">Gerou 10 planos nutricionais</p>
                  <Badge variant="outline" className="mt-2">Bloqueado</Badge>
                </CardContent>
              </Card>
              <Card className="opacity-50">
                <CardContent className="pt-6 text-center">
                  <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Compartilhar</h3>
                  <p className="text-sm text-gray-600">Compartilhou 5 dicas na comunidade</p>
                  <Badge variant="outline" className="mt-2">Bloqueado</Badge>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}