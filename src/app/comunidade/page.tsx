"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle, Share, Plus, Camera } from "lucide-react";

// Mock data for posts
const mockPosts = [
  {
    id: 1,
    author: "João Silva",
    avatar: "JS",
    sport: "Corrida",
    content: "Acabei de completar minha primeira meia maratona! O plano de hidratação do Pace Nutri foi fundamental. Obrigado a todos pelas dicas!",
    image: null,
    likes: 24,
    comments: 8,
    timestamp: "2h atrás",
  },
  {
    id: 2,
    author: "Maria Santos",
    avatar: "MS",
    sport: "Ciclismo",
    content: "Dica: Para treinos longos, experimentem o carbo gel com eletrólitos. Mantém a energia por mais tempo!",
    image: null,
    likes: 15,
    comments: 5,
    timestamp: "4h atrás",
  },
  {
    id: 3,
    author: "Pedro Costa",
    avatar: "PC",
    sport: "Triatlo",
    content: "Compartilhando minha rotina de suplementação para triatlo. Alguém tem dicas para melhorar?",
    image: null,
    likes: 31,
    comments: 12,
    timestamp: "6h atrás",
  },
];

export default function ComunidadePage() {
  const [posts, setPosts] = useState(mockPosts);
  const [newPost, setNewPost] = useState("");
  const [showNewPost, setShowNewPost] = useState(false);

  const handleLike = (postId: number) => {
    setPosts(posts.map(post =>
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const handleNewPost = () => {
    if (newPost.trim()) {
      const post = {
        id: posts.length + 1,
        author: "Você",
        avatar: "VC",
        sport: "Atleta",
        content: newPost,
        image: null,
        likes: 0,
        comments: 0,
        timestamp: "Agora",
      };
      setPosts([post, ...posts]);
      setNewPost("");
      setShowNewPost(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Comunidade Pace Nutri</h1>
          <Button onClick={() => setShowNewPost(!showNewPost)} className="hover:scale-105 transition-all">
            <Plus className="w-4 h-4 mr-2" />
            Novo Post
          </Button>
        </div>

        {showNewPost && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Criar Novo Post</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Compartilhe seu relato, dica ou pergunta..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                rows={4}
              />
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Camera className="w-4 h-4 mr-2" />
                  Foto
                </Button>
                <Button onClick={handleNewPost} className="hover:scale-105 transition-all">
                  Postar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-6">
          {posts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{post.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{post.author}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{post.sport}</Badge>
                      <span className="text-sm text-gray-500">{post.timestamp}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4">{post.content}</p>
                {post.image && (
                  <div className="mb-4">
                    <img src={post.image} alt="Post" className="rounded-lg max-w-full h-auto" />
                  </div>
                )}
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(post.id)}
                    className="hover:scale-105 transition-all"
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    {post.likes}
                  </Button>
                  <Button variant="ghost" size="sm" className="hover:scale-105 transition-all">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    {post.comments}
                  </Button>
                  <Button variant="ghost" size="sm" className="hover:scale-105 transition-all">
                    <Share className="w-4 h-4 mr-2" />
                    Compartilhar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Junte-se à nossa comunidade de atletas!</p>
          <Button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all">
            Criar Conta Gratuita
          </Button>
        </div>
      </div>
    </div>
  );
}