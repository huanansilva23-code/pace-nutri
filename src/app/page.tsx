import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Trophy, Zap, Droplets, Calculator, MessageCircle, Pill, User } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">PN</span>
          </div>
          <h1 className="text-2xl font-bold text-blue-600">Pace Nutri</h1>
        </div>
        <nav className="hidden md:flex gap-6">
          <Link href="/quiz" className="text-gray-600 hover:text-blue-600 transition-colors">Quiz</Link>
          <Link href="/comunidade" className="text-gray-600 hover:text-blue-600 transition-colors">Comunidade</Link>
          <Link href="/suplementos" className="text-gray-600 hover:text-blue-600 transition-colors">Suplementos</Link>
          <Link href="/perfil" className="text-gray-600 hover:text-blue-600 transition-colors">Perfil</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-200 transition-colors">
          <Trophy className="w-4 h-4 mr-1" />
          Mais de 2.500 atletas já usam!
        </Badge>
        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          Nutrição Inteligente para Atletas
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Calcule carboidratos, eletrólitos e hidratação personalizados para corrida, ciclismo e triatlo.
          Junte-se à comunidade de atletas de elite e otimize seu desempenho.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/quiz">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
              <Calculator className="w-5 h-5 mr-2" />
              Fazer Plano Grátis
            </Button>
          </Link>
          <Link href="/comunidade">
            <Button variant="outline" size="lg" className="hover:scale-105 transition-all duration-200 border-blue-600 text-blue-600 hover:bg-blue-50">
              <MessageCircle className="w-5 h-5 mr-2" />
              Ver Comunidade
            </Button>
          </Link>
        </div>
        <p className="text-sm text-gray-500 mt-4">
          ⚡ Oferta limitada: Plano Premium com 50% OFF por tempo limitado!
        </p>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Por que escolher Pace Nutri?</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <Droplets className="w-12 h-12 text-blue-600 mb-4" />
              <CardTitle>Hidratação Personalizada</CardTitle>
              <CardDescription>
                Calcule sua hidratação ideal baseada em peso, idade, clima e intensidade do treino.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <Zap className="w-12 h-12 text-green-600 mb-4" />
              <CardTitle>Carboidratos e Eletrólitos</CardTitle>
              <CardDescription>
                Receba recomendações precisas de carboidratos e eletrólitos para manter energia máxima.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <Users className="w-12 h-12 text-purple-600 mb-4" />
              <CardTitle>Comunidade Ativa</CardTitle>
              <CardDescription>
                Compartilhe relatos, fotos e dicas com milhares de atletas apaixonados.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-white dark:bg-gray-900 py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-8">O que nossos atletas dizem</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  "Melhorei meu tempo em 10 minutos na meia maratona graças ao plano personalizado!"
                </p>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">MC</span>
                  </div>
                  <div>
                    <p className="font-semibold">Maria Clara</p>
                    <p className="text-sm text-gray-500">Corredora de Rua</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  "A comunidade me ajudou a descobrir novos suplementos incríveis!"
                </p>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">JR</span>
                  </div>
                  <div>
                    <p className="font-semibold">João Roberto</p>
                    <p className="text-sm text-gray-500">Ciclista</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  "Como triatleta, preciso de precisão. Pace Nutri entrega exatamente isso!"
                </p>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">AS</span>
                  </div>
                  <div>
                    <p className="font-semibold">Ana Silva</p>
                    <p className="text-sm text-gray-500">Triatleta</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h3 className="text-3xl font-bold mb-6">Pronto para otimizar seu desempenho?</h3>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Comece com o plano grátis e veja uma prévia do seu plano nutricional personalizado.
        </p>
        <Link href="/quiz">
          <Button size="lg" className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
            <Zap className="w-5 h-5 mr-2" />
            Começar Agora - Plano Grátis!
          </Button>
        </Link>
        <p className="text-sm text-gray-500 mt-4">
          🚨 Últimas vagas no plano premium com desconto! Não perca essa oportunidade!
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 dark:bg-gray-800 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 dark:text-gray-300">
            © 2024 Pace Nutri. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}