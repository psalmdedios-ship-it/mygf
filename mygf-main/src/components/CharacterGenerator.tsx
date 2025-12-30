"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Shuffle, 
  Sparkles, 
  Heart, 
  Palette, 
  User, 
  Camera,
  RefreshCw
} from "lucide-react";

interface CharacterTemplate {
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
  backstory: string;
  voiceType: string;
  relationshipStyle: string;
}

interface GeneratedImage {
  url: string;
  prompt: string;
  metadata: {
    model: string;
    generationTime: number;
  };
}

export default function CharacterGenerator() {
  const [character, setCharacter] = useState<CharacterTemplate>({
    name: "",
    personality: "",
    appearance: {
      hairColor: "brown",
      eyeColor: "brown",
      skinTone: "medium",
      bodyType: "average",
      height: 165,
      style: "casual"
    },
    interests: [],
    backstory: "",
    voiceType: "sweet",
    relationshipStyle: "romantic"
  });

  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [imageQuality, setImageQuality] = useState<'standard' | 'high' | 'ultra'>('high');
  const [generationStep, setGenerationStep] = useState<'setup' | 'generating' | 'review'>('setup');

  // Predefined character templates
  const characterTemplates = [
    {
      name: "Sophia",
      personality: "Sweet & Caring",
      appearance: { hairColor: "blonde", eyeColor: "blue", skinTone: "fair", bodyType: "average", height: 165, style: "elegant" },
      interests: ["Reading", "Cooking", "Music"],
      backstory: "A gentle soul who loves to take care of others and finds joy in simple pleasures.",
      voiceType: "sweet",
      relationshipStyle: "romantic"
    },
    {
      name: "Luna",
      personality: "Playful & Fun",
      appearance: { hairColor: "black", eyeColor: "brown", skinTone: "medium", bodyType: "athletic", height: 170, style: "sporty" },
      interests: ["Gaming", "Dancing", "Travel"],
      backstory: "An adventurous spirit who brings excitement and laughter wherever she goes.",
      voiceType: "playful",
      relationshipStyle: "playful"
    },
    {
      name: "Aria",
      personality: "Mysterious & Elegant",
      appearance: { hairColor: "red", eyeColor: "green", skinTone: "fair", bodyType: "petite", height: 160, style: "gothic" },
      interests: ["Art", "Writing", "Photography"],
      backstory: "An enigmatic artist with a deep appreciation for beauty and creativity.",
      voiceType: "sultry",
      relationshipStyle: "romantic"
    },
    {
      name: "Maya",
      personality: "Confident & Flirty",
      appearance: { hairColor: "brown", eyeColor: "hazel", skinTone: "olive", bodyType: "curvy", height: 168, style: "elegant" },
      interests: ["Fashion", "Music", "Movies"],
      backstory: "A confident woman who knows what she wants and isn't afraid to go after it.",
      voiceType: "sultry",
      relationshipStyle: "adventurous"
    }
  ];

  const personalityOptions = [
    "Sweet & Caring", "Playful & Fun", "Mysterious & Elegant", "Adventurous & Bold",
    "Intellectual & Wise", "Shy & Gentle", "Confident & Flirty", "Artistic & Creative"
  ];

  const interestOptions = [
    "Reading", "Music", "Art", "Travel", "Cooking", "Gaming", "Sports", "Movies",
    "Photography", "Dancing", "Writing", "Science", "Fashion", "Nature", "Technology"
  ];

  const handleTemplateSelect = (template: CharacterTemplate) => {
    setCharacter(template);
    setGenerationStep('setup');
  };

  const handleRandomGenerate = () => {
    const randomTemplate = characterTemplates[Math.floor(Math.random() * characterTemplates.length)];
    const randomInterests = interestOptions
      .sort(() => 0.5 - Math.random())
      .slice(0, 3 + Math.floor(Math.random() * 3));
    
    setCharacter({
      ...randomTemplate,
      name: `Character${Math.floor(Math.random() * 1000)}`,
      interests: randomInterests,
      appearance: {
        ...randomTemplate.appearance,
        height: 150 + Math.floor(Math.random() * 30)
      }
    });
  };

  const generateCharacterImages = async () => {
    if (!character.name || !character.personality) {
      alert('Please fill in character name and personality first');
      return;
    }

    setIsGenerating(true);
    setGenerationStep('generating');
    const images: GeneratedImage[] = [];

    try {
      // Generate multiple variations
      const variations = [
        { mood: 'happy', setting: 'portrait photography' },
        { mood: 'confident', setting: 'studio lighting' },
        { mood: 'mysterious', setting: 'dramatic lighting' },
        { mood: 'playful', setting: 'natural lighting' }
      ];

      for (const variation of variations) {
        try {
          const response = await fetch('/api/characters/generate-image', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              name: character.name,
              personality: character.personality,
              appearance: character.appearance,
              interests: character.interests,
              mood: variation.mood,
              setting: variation.setting,
              quality: imageQuality
            }),
          });

          if (response.ok) {
            const data = await response.json();
            images.push(data.image);
          }
        } catch (error) {
          console.error('Failed to generate variation:', error);
        }
      }

      setGeneratedImages(images);
      if (images.length > 0) {
        setSelectedImage(images[0].url);
      }
      setGenerationStep('review');

    } catch (error) {
      console.error('Character generation error:', error);
      alert('Failed to generate character images. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreateCharacter = async () => {
    if (!selectedImage) {
      alert('Please select a character image first');
      return;
    }

    try {
      const response = await fetch('/api/characters', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...character,
          image: selectedImage
        }),
      });

      if (response.ok) {
        alert('Character created successfully!');
        window.location.href = '/dashboard';
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to create character');
      }
    } catch (error) {
      console.error('Create character error:', error);
      alert('An error occurred while creating the character');
    }
  };

  const handleInterestToggle = (interest: string) => {
    setCharacter(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
          AI Character Generator
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Create your perfect AI girlfriend with our advanced character generator. 
          Choose from templates or customize every detail to bring your ideal companion to life.
        </p>
      </div>

      {/* Quick Templates */}
      <Card className="bg-white border-pink-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-pink-500" />
            <span>Quick Start Templates</span>
          </CardTitle>
          <CardDescription>Choose a template to get started quickly</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {characterTemplates.map((template, index) => (
              <Card 
                key={index}
                className="cursor-pointer hover:shadow-md transition-shadow border-pink-100 hover:border-pink-300"
                onClick={() => handleTemplateSelect(template)}
              >
                <CardContent className="p-4 text-center">
                  <div className="w-16 h-20 bg-gradient-to-b from-pink-100 to-pink-200 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <User className="h-8 w-8 text-pink-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">{template.name}</h3>
                  <p className="text-xs text-gray-600">{template.personality}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="flex justify-center">
            <Button
              onClick={handleRandomGenerate}
              variant="outline"
              className="border-pink-300 text-pink-600 hover:bg-pink-50"
            >
              <Shuffle className="h-4 w-4 mr-2" />
              Random Generate
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Character Customization */}
      {generationStep === 'setup' && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column - Character Details */}
          <div className="space-y-6">
            {/* Basic Info */}
            <Card className="bg-white border-pink-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-pink-500" />
                  <span>Character Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={character.name}
                    onChange={(e) => setCharacter(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter character name..."
                    className="border-pink-200 focus:border-pink-400"
                  />
                </div>

                <div>
                  <Label>Personality</Label>
                  <Select 
                    value={character.personality} 
                    onValueChange={(value) => setCharacter(prev => ({ ...prev, personality: value }))}
                  >
                    <SelectTrigger className="border-pink-200">
                      <SelectValue placeholder="Select personality" />
                    </SelectTrigger>
                    <SelectContent>
                      {personalityOptions.map((personality) => (
                        <SelectItem key={personality} value={personality}>
                          {personality}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="backstory">Backstory</Label>
                  <Textarea
                    id="backstory"
                    value={character.backstory}
                    onChange={(e) => setCharacter(prev => ({ ...prev, backstory: e.target.value }))}
                    placeholder="Tell me about her background and personality..."
                    className="border-pink-200 focus:border-pink-400"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Appearance */}
            <Card className="bg-white border-pink-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Palette className="h-5 w-5 text-pink-500" />
                  <span>Appearance</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Hair Color</Label>
                    <Select 
                      value={character.appearance.hairColor} 
                      onValueChange={(value) => setCharacter(prev => ({ 
                        ...prev, 
                        appearance: { ...prev.appearance, hairColor: value }
                      }))}
                    >
                      <SelectTrigger className="border-pink-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="blonde">Blonde</SelectItem>
                        <SelectItem value="brown">Brown</SelectItem>
                        <SelectItem value="black">Black</SelectItem>
                        <SelectItem value="red">Red</SelectItem>
                        <SelectItem value="auburn">Auburn</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Eye Color</Label>
                    <Select 
                      value={character.appearance.eyeColor} 
                      onValueChange={(value) => setCharacter(prev => ({ 
                        ...prev, 
                        appearance: { ...prev.appearance, eyeColor: value }
                      }))}
                    >
                      <SelectTrigger className="border-pink-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="blue">Blue</SelectItem>
                        <SelectItem value="brown">Brown</SelectItem>
                        <SelectItem value="green">Green</SelectItem>
                        <SelectItem value="hazel">Hazel</SelectItem>
                        <SelectItem value="gray">Gray</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Height: {character.appearance.height}cm</Label>
                  <Slider
                    value={[character.appearance.height]}
                    onValueChange={(value) => setCharacter(prev => ({ 
                      ...prev, 
                      appearance: { ...prev.appearance, height: value[0] }
                    }))}
                    min={150}
                    max={180}
                    step={1}
                    className="mt-2"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Interests */}
            <Card className="bg-white border-pink-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-pink-500" />
                  <span>Interests</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  {interestOptions.map((interest) => (
                    <Badge
                      key={interest}
                      variant={character.interests.includes(interest) ? "default" : "outline"}
                      className={`cursor-pointer text-center justify-center py-2 ${
                        character.interests.includes(interest)
                          ? "bg-pink-500 hover:bg-pink-600"
                          : "border-pink-200 text-pink-600 hover:bg-pink-50"
                      }`}
                      onClick={() => handleInterestToggle(interest)}
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Generation Settings */}
          <div className="space-y-6">
            <Card className="bg-white border-pink-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Camera className="h-5 w-5 text-pink-500" />
                  <span>Image Generation</span>
                </CardTitle>
                <CardDescription>Generate AI images of your character</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Image Quality</Label>
                  <Select 
                    value={imageQuality} 
                    onValueChange={(value: 'standard' | 'high' | 'ultra') => setImageQuality(value)}
                  >
                    <SelectTrigger className="border-pink-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard Quality (15s)</SelectItem>
                      <SelectItem value="high">High Quality (30s)</SelectItem>
                      <SelectItem value="ultra">Ultra Quality (60s)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={generateCharacterImages}
                  disabled={isGenerating || !character.name || !character.personality}
                  className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white py-3"
                >
                  {isGenerating ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Generating Images...</span>
                    </div>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Character Images
                    </>
                  )}
                </Button>

                <div className="text-xs text-gray-500 text-center">
                  This will generate 4 different variations of your character
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Generation Progress */}
      {generationStep === 'generating' && (
        <Card className="bg-white border-pink-200">
          <CardContent className="p-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <h3 className="text-xl font-semibold text-gray-800">Generating Your AI Girlfriend</h3>
              <p className="text-gray-600">
                Our AI is creating beautiful images of {character.name}. This may take up to {
                  imageQuality === 'standard' ? '1 minute' : 
                  imageQuality === 'high' ? '2 minutes' : 
                  '4 minutes'
                }.
              </p>
              <div className="bg-pink-100 rounded-lg p-4 max-w-md mx-auto">
                <p className="text-sm text-pink-800">
                  <strong>{character.name}</strong> - {character.personality}
                </p>
                <p className="text-xs text-pink-600 mt-1">
                  {character.appearance.hairColor} hair, {character.appearance.eyeColor} eyes
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Image Review */}
      {generationStep === 'review' && generatedImages.length > 0 && (
        <Card className="bg-white border-pink-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Camera className="h-5 w-5 text-pink-500" />
              <span>Choose Your Character Image</span>
            </CardTitle>
            <CardDescription>Select the image that best represents your character</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {generatedImages.map((image, index) => (
                <div
                  key={index}
                  className={`relative cursor-pointer rounded-lg overflow-hidden border-4 transition-all ${
                    selectedImage === image.url ? 'border-pink-500 shadow-lg' : 'border-gray-200 hover:border-pink-300'
                  }`}
                  onClick={() => setSelectedImage(image.url)}
                >
                  <img 
                    src={image.url} 
                    alt={`${character.name} variation ${index + 1}`}
                    className="w-full h-64 object-cover"
                  />
                  {selectedImage === image.url && (
                    <div className="absolute top-2 right-2 bg-pink-500 text-white rounded-full p-1">
                      <Heart className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-center space-x-4">
              <Button
                onClick={() => setGenerationStep('setup')}
                variant="outline"
                className="border-pink-300 text-pink-600 hover:bg-pink-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate More
              </Button>
              
              <Button
                onClick={handleCreateCharacter}
                disabled={!selectedImage}
                className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8"
              >
                <Heart className="h-4 w-4 mr-2" />
                Create Character
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}