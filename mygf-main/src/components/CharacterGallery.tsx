"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Heart, 
  MessageCircle, 
  Crown, 
  Plus, 
  Sparkles,
  Eye,
  Calendar,
  MapPin,
  Edit,
  Trash2
} from "lucide-react";

interface Character {
  id: string;
  name: string;
  personality: string;
  appearance: {
    hairColor: string;
    eyeColor: string;
    skinTone: string;
    bodyType: string;
    height: number;
    style: string;
  };
  interests: string[];
  backstory?: string;
  image: string;
  lastMessage: string;
  isOnline: boolean;
  isPremium: boolean;
  lastActive?: Date;
  conversationContext: {
    relationship_level: number;
    mood: string;
  };
  createdAt: Date;
}

interface CharacterGalleryProps {
  characters: Character[];
  onChatWithCharacter: (characterId: string) => void;
  onCreateCharacter: () => void;
  userSubscription: string;
  isLoading?: boolean;
}

export default function CharacterGallery({
  characters,
  onChatWithCharacter,
  onCreateCharacter,
  userSubscription,
  isLoading = false
}: CharacterGalleryProps) {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const formatLastActive = (date?: Date) => {
    if (!date) return 'Never';
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getRelationshipLevel = (level: number) => {
    if (level < 20) return { label: 'Getting to know', color: 'bg-gray-400' };
    if (level < 40) return { label: 'Friends', color: 'bg-blue-400' };
    if (level < 60) return { label: 'Close', color: 'bg-green-400' };
    if (level < 80) return { label: 'Romantic', color: 'bg-pink-400' };
    return { label: 'Soulmates', color: 'bg-red-400' };
  };

  const handleDeleteCharacter = async (characterId: string) => {
    const confirmed = confirm('Are you sure you want to delete this character? This action cannot be undone.');
    if (!confirmed) return;

    try {
      const response = await fetch(`/api/characters/${characterId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        alert('Character deleted successfully');
        window.location.reload();
      } else {
        alert('Failed to delete character');
      }
    } catch (error) {
      console.error('Delete character error:', error);
      alert('An error occurred while deleting the character');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">My Characters</h2>
          <div className="flex space-x-2">
            <div className="w-20 h-8 bg-gray-200 rounded animate-pulse"></div>
            <div className="w-32 h-8 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="bg-white border-pink-200 animate-pulse">
              <CardContent className="p-0">
                <div className="w-full h-64 bg-gray-200 rounded-t-lg"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (characters.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Heart className="h-10 w-10 text-pink-600" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-800 mb-3">No Characters Yet</h3>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          Create your first AI girlfriend to start building meaningful connections. 
          Our advanced character generator will help you design the perfect companion.
        </p>
        <Button 
          onClick={onCreateCharacter}
          className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-3 rounded-full"
        >
          <Sparkles className="h-5 w-5 mr-2" />
          Create Your First Character
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">My Characters</h2>
          <p className="text-gray-600">Manage your AI companions</p>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="border-pink-300 text-pink-600 hover:bg-pink-50"
          >
            {viewMode === 'grid' ? 'List View' : 'Grid View'}
          </Button>
          <Button 
            onClick={onCreateCharacter}
            className="bg-pink-500 hover:bg-pink-600 text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create New
          </Button>
        </div>
      </div>

      {/* Characters Grid */}
      <div className={viewMode === 'grid' ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
        {characters.map((character) => (
          <Card key={character.id} className="bg-white border-pink-200 hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-0">
              {viewMode === 'grid' ? (
                <>
                  {/* Grid View */}
                  <div className="relative">
                    <img 
                      src={character.image} 
                      alt={`${character.name} - AI girlfriend character`}
                      className="w-full h-64 object-cover rounded-t-lg"
                    />
                    
                    {/* Status Badges */}
                    <div className="absolute top-3 right-3 flex flex-col space-y-2">
                      {character.isOnline && (
                        <Badge className="bg-green-500 text-white text-xs">
                          <div className="w-2 h-2 bg-white rounded-full mr-1"></div>
                          Online
                        </Badge>
                      )}
                      {character.isPremium && (
                        <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 text-xs">
                          <Crown className="h-3 w-3 mr-1" />
                          Premium
                        </Badge>
                      )}
                    </div>

                    {/* Relationship Level */}
                    <div className="absolute bottom-3 left-3">
                      {(() => {
                        const relationship = getRelationshipLevel(character.conversationContext.relationship_level);
                        return (
                          <Badge className={`${relationship.color} text-white text-xs`}>
                            <Heart className="h-3 w-3 mr-1" />
                            {relationship.label}
                          </Badge>
                        );
                      })()}
                    </div>

                    {/* Hover Actions */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg flex items-center justify-center space-x-3">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => setSelectedCharacter(character)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{character.name}</DialogTitle>
                          </DialogHeader>
                          {selectedCharacter && (
                            <div className="grid md:grid-cols-2 gap-6">
                              <div>
                                <img 
                                  src={selectedCharacter.image} 
                                  alt={selectedCharacter.name}
                                  className="w-full rounded-lg"
                                />
                              </div>
                              <div className="space-y-4">
                                <div>
                                  <h4 className="font-semibold text-gray-800">Personality</h4>
                                  <p className="text-gray-600">{selectedCharacter.personality}</p>
                                </div>
                                <div>
                                  <h4 className="font-semibold text-gray-800">Appearance</h4>
                                  <p className="text-gray-600">
                                    {selectedCharacter.appearance.hairColor} hair, {selectedCharacter.appearance.eyeColor} eyes, 
                                    {selectedCharacter.appearance.height}cm, {selectedCharacter.appearance.style} style
                                  </p>
                                </div>
                                <div>
                                  <h4 className="font-semibold text-gray-800">Interests</h4>
                                  <div className="flex flex-wrap gap-1">
                                    {selectedCharacter.interests.map((interest) => (
                                      <Badge key={interest} variant="secondary" className="text-xs">
                                        {interest}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                                {selectedCharacter.backstory && (
                                  <div>
                                    <h4 className="font-semibold text-gray-800">Backstory</h4>
                                    <p className="text-gray-600 text-sm">{selectedCharacter.backstory}</p>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      
                      <Button
                        size="sm"
                        onClick={() => onChatWithCharacter(character.id)}
                        className="bg-pink-500 hover:bg-pink-600 text-white"
                        disabled={character.isPremium && userSubscription === "free"}
                      >
                        <MessageCircle className="h-4 w-4 mr-1" />
                        Chat
                      </Button>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-800">{character.name}</h3>
                      <div className="flex space-x-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0 text-gray-400 hover:text-pink-600"
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0 text-gray-400 hover:text-red-600"
                          onClick={() => handleDeleteCharacter(character.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2">{character.personality}</p>
                    
                    <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>Created {character.createdAt.toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{formatLastActive(character.lastActive)}</span>
                      </div>
                    </div>

                    {character.lastMessage && (
                      <p className="text-sm text-pink-600 italic mb-4 line-clamp-2">
                        "{character.lastMessage}"
                      </p>
                    )}

                    <Button 
                      onClick={() => onChatWithCharacter(character.id)}
                      className="w-full bg-pink-500 hover:bg-pink-600 text-white"
                      disabled={character.isPremium && userSubscription === "free"}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      {character.isPremium && userSubscription === "free" ? "Upgrade to Chat" : "Start Chat"}
                    </Button>
                  </div>
                </>
              ) : (
                /* List View */
                <div className="p-4">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={character.image} alt={character.name} />
                      <AvatarFallback>{character.name[0]}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-lg font-semibold text-gray-800 truncate">{character.name}</h3>
                        {character.isOnline && (
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        )}
                        {character.isPremium && (
                          <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 text-xs">
                            <Crown className="h-2 w-2 mr-1" />
                            Premium
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-1">{character.personality}</p>
                      
                      {character.lastMessage && (
                        <p className="text-sm text-pink-600 italic truncate">
                          "{character.lastMessage}"
                        </p>
                      )}
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500 mt-2">
                        <span>{formatLastActive(character.lastActive)}</span>
                        {(() => {
                          const relationship = getRelationshipLevel(character.conversationContext.relationship_level);
                          return (
                            <Badge className={`${relationship.color} text-white text-xs`}>
                              {relationship.label}
                            </Badge>
                          );
                        })()}
                      </div>
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Button 
                        size="sm"
                        onClick={() => onChatWithCharacter(character.id)}
                        className="bg-pink-500 hover:bg-pink-600 text-white"
                        disabled={character.isPremium && userSubscription === "free"}
                      >
                        <MessageCircle className="h-3 w-3 mr-1" />
                        Chat
                      </Button>
                      
                      <div className="flex space-x-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0 text-gray-400 hover:text-pink-600"
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0 text-gray-400 hover:text-red-600"
                          onClick={() => handleDeleteCharacter(character.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create New Character Card */}
      <Card 
        className="bg-gradient-to-br from-pink-100 to-pink-200 border-pink-300 hover:shadow-lg transition-shadow cursor-pointer group"
        onClick={onCreateCharacter}
      >
        <CardContent className="p-8 text-center">
          <div className="bg-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-pink-600 transition-colors">
            <Plus className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Create New Character</h3>
          <p className="text-gray-600 mb-4">
            Design your perfect AI companion with our advanced character generator
          </p>
          <Button className="bg-pink-500 hover:bg-pink-600 text-white">
            <Sparkles className="h-4 w-4 mr-2" />
            Start Creating
          </Button>
        </CardContent>
      </Card>

      {/* Character Stats */}
      {characters.length > 0 && (
        <Card className="bg-white border-pink-200">
          <CardHeader>
            <CardTitle className="text-lg">Your Collection</CardTitle>
            <CardDescription>Statistics about your AI companions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">{characters.length}</div>
                <div className="text-sm text-gray-600">Total Characters</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {characters.filter(c => c.isOnline).length}
                </div>
                <div className="text-sm text-gray-600">Online Now</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {characters.filter(c => c.isPremium).length}
                </div>
                <div className="text-sm text-gray-600">Premium</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {Math.round(characters.reduce((acc, c) => acc + c.conversationContext.relationship_level, 0) / characters.length) || 0}%
                </div>
                <div className="text-sm text-gray-600">Avg. Relationship</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}