"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Heart, 
  MessageCircle, 
  Settings, 
  Crown, 
  Plus, 
  Sparkles,
  User,
  LogOut,
  Bell
} from "lucide-react";

interface Character {
  id: string;
  name: string;
  personality: string;
  image: string;
  lastMessage: string;
  isOnline: boolean;
  isPremium: boolean;
}

export default function DashboardPage() {
  const [user, setUser] = useState({
    username: "User123",
    email: "user@example.com",
    subscription: "free", // free, premium
    avatar: "https://placehold.co/100x100?text=User+Avatar"
  });

  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserData();
    loadCharacters();
  }, []);

  const loadUserData = async () => {
    try {
      // Try to get user from localStorage first
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }

      // Fetch fresh user data from API
      const response = await fetch('/api/user/profile');
      if (response.ok) {
        const data = await response.json();
        setUser({
          username: data.user.username,
          email: data.user.email,
          subscription: data.user.subscription.type,
          avatar: data.user.avatar || "https://placehold.co/100x100?text=User+Avatar"
        });
        localStorage.setItem('user', JSON.stringify(data.user));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const loadCharacters = async () => {
    try {
      const response = await fetch('/api/characters/simple');
      if (response.ok) {
        const data = await response.json();
        setCharacters(data.characters.map((char: any) => ({
          id: char._id,
          name: char.name,
          personality: char.personality,
          image: char.image,
          lastMessage: char.lastMessage,
          isOnline: char.isOnline,
          isPremium: char.isPremium
        })));
      } else if (response.status === 401) {
        // User not authenticated, redirect to login
        window.location.href = '/auth/login';
      }
    } catch (error) {
      console.error('Error loading characters:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      localStorage.removeItem("ageVerified");
      localStorage.removeItem("user");
      window.location.href = "/";
    } catch (error) {
      console.error('Logout error:', error);
      // Still redirect even if API call fails
      localStorage.removeItem("ageVerified");
      localStorage.removeItem("user");
      window.location.href = "/";
    }
  };

  const handleUpgrade = () => {
    window.location.href = "/subscription";
  };

  const handleChatWithCharacter = (characterId: string) => {
    window.location.href = `/chat/${characterId}`;
  };

  const handleCreateCharacter = () => {
    window.location.href = "/character/create";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Heart className="h-8 w-8 text-pink-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
              MYGF
            </span>
            {user.subscription === "premium" && (
              <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900">
                <Crown className="h-3 w-3 mr-1" />
                Premium
              </Badge>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => window.location.href = "/settings"}>
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
            <Avatar>
              <AvatarImage src={user.avatar} alt="User avatar" />
              <AvatarFallback><User className="h-4 w-4" /></AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome back, {user.username}! 💕
          </h1>
          <p className="text-gray-600">
            Your AI companions are waiting for you. Start a conversation or create a new character.
          </p>
        </div>

        {/* Subscription Upgrade Banner */}
        {user.subscription === "free" && (
          <Card className="mb-8 bg-gradient-to-r from-pink-500 to-pink-600 text-white border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">Upgrade to Premium</h3>
                  <p className="opacity-90">
                    Unlock unlimited chats, premium characters, and exclusive content
                  </p>
                </div>
                <Button 
                  onClick={handleUpgrade}
                  className="bg-white text-pink-600 hover:bg-pink-50"
                >
                  <Crown className="h-4 w-4 mr-2" />
                  Upgrade Now
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="characters" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white border border-pink-200">
            <TabsTrigger value="characters" className="data-[state=active]:bg-pink-100 data-[state=active]:text-pink-700">
              My Characters
            </TabsTrigger>
            <TabsTrigger value="chats" className="data-[state=active]:bg-pink-100 data-[state=active]:text-pink-700">
              Recent Chats
            </TabsTrigger>
            <TabsTrigger value="create" className="data-[state=active]:bg-pink-100 data-[state=active]:text-pink-700">
              Create New
            </TabsTrigger>
          </TabsList>

          {/* Characters Tab */}
          <TabsContent value="characters" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {characters.map((character) => (
                <Card key={character.id} className="bg-white border-pink-200 hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-0">
                    <div className="relative">
                      <img 
                        src={character.image} 
                        alt={`${character.name} - AI girlfriend character portrait`}
                        className="w-full h-64 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-3 right-3 flex space-x-2">
                        {character.isOnline && (
                          <Badge className="bg-green-500 text-white">Online</Badge>
                        )}
                        {character.isPremium && (
                          <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900">
                            <Crown className="h-3 w-3 mr-1" />
                            Premium
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-xl font-semibold text-gray-800 mb-1">{character.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{character.personality}</p>
                      <p className="text-sm text-pink-600 italic mb-4">"{character.lastMessage}"</p>
                      <Button 
                        onClick={() => handleChatWithCharacter(character.id)}
                        className="w-full bg-pink-500 hover:bg-pink-600 text-white"
                        disabled={character.isPremium && user.subscription === "free"}
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        {character.isPremium && user.subscription === "free" ? "Upgrade to Chat" : "Start Chat"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Recent Chats Tab */}
          <TabsContent value="chats" className="space-y-4">
            {characters.map((character) => (
              <Card key={character.id} className="bg-white border-pink-200 hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={character.image} alt={character.name} />
                      <AvatarFallback>{character.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold text-gray-800">{character.name}</h4>
                        {character.isOnline && (
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{character.lastMessage}</p>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => handleChatWithCharacter(character.id)}
                      className="bg-pink-500 hover:bg-pink-600 text-white"
                    >
                      Continue
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Create New Tab */}
          <TabsContent value="create" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-white border-pink-200 hover:shadow-lg transition-shadow cursor-pointer group" onClick={handleCreateCharacter}>
                <CardContent className="p-8 text-center">
                  <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-pink-200 transition-colors">
                    <Plus className="h-8 w-8 text-pink-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Create New Character</h3>
                  <p className="text-gray-600 mb-4">
                    Design your perfect AI companion with our advanced character creator
                  </p>
                  <Button className="bg-pink-500 hover:bg-pink-600 text-white">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Start Creating
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white border-pink-200">
                <CardHeader>
                  <CardTitle className="text-gray-800">Quick Tips</CardTitle>
                  <CardDescription>Make the most of your MYGF experience</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Heart className="h-5 w-5 text-pink-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">Personalize Your Characters</p>
                      <p className="text-xs text-gray-600">Customize personality, appearance, and interests</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MessageCircle className="h-5 w-5 text-pink-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">Engage in Conversations</p>
                      <p className="text-xs text-gray-600">The more you chat, the better they understand you</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Crown className="h-5 w-5 text-pink-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">Upgrade for More</p>
                      <p className="text-xs text-gray-600">Premium unlocks unlimited features</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}