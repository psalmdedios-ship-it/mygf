"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Camera, 
  Download, 
  Heart, 
  Sparkles, 
  RefreshCw,
  Grid3X3,
  Image as ImageIcon,
  Palette,
  Smile,
  Eye
} from "lucide-react";

interface GeneratedImage {
  url: string;
  prompt: string;
  metadata: {
    model: string;
    generationTime: number;
  };
}

interface CharacterImageGalleryProps {
  characterId: string;
  characterName: string;
  onImageSelect?: (imageUrl: string) => void;
}

export default function CharacterImageGallery({
  characterId,
  characterName,
  onImageSelect
}: CharacterImageGalleryProps) {
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationType, setGenerationType] = useState<'variations' | 'outfits' | 'moods'>('variations');
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [imageQuality, setImageQuality] = useState<'standard' | 'high' | 'ultra'>('high');

  const generationTypes = [
    {
      id: 'variations' as const,
      name: 'Character Variations',
      description: 'Different poses and expressions',
      icon: Grid3X3,
      estimatedTime: 120
    },
    {
      id: 'outfits' as const,
      name: 'Outfit Changes',
      description: 'Different clothing styles',
      icon: Palette,
      estimatedTime: 180
    },
    {
      id: 'moods' as const,
      name: 'Mood Expressions',
      description: 'Different emotional states',
      icon: Smile,
      estimatedTime: 150
    }
  ];

  const outfitOptions = [
    'casual wear', 'elegant dress', 'sporty outfit', 'formal attire',
    'summer dress', 'winter coat', 'party dress', 'business attire'
  ];

  const moodOptions = [
    'happy', 'romantic', 'playful', 'mysterious', 'confident',
    'shy', 'excited', 'thoughtful', 'flirty', 'caring'
  ];

  const generateImages = async () => {
    setIsGenerating(true);
    
    try {
      const requestBody: any = {
        type: generationType,
        count: 4
      };

      if (generationType === 'outfits') {
        requestBody.options = outfitOptions.slice(0, 4);
      } else if (generationType === 'moods') {
        requestBody.options = moodOptions.slice(0, 4);
      }

      const response = await fetch(`/api/characters/${characterId}/generate-variations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        const data = await response.json();
        setGeneratedImages(data.images);
        if (data.images.length > 0) {
          setSelectedImage(data.images[0].url);
        }
      } else {
        // Fallback to placeholder images
        const fallbackImages = Array.from({ length: 4 }, (_, i) => ({
          url: `https://placehold.co/400x500?text=${characterName}+${generationType}+${i + 1}`,
          prompt: `${characterName} ${generationType} variation ${i + 1}`,
          metadata: {
            model: 'placeholder',
            generationTime: 1000
          }
        }));
        setGeneratedImages(fallbackImages);
        setSelectedImage(fallbackImages[0].url);
      }
    } catch (error) {
      console.error('Image generation error:', error);
      alert('Failed to generate images. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleImageSelect = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    if (onImageSelect) {
      onImageSelect(imageUrl);
    }
  };

  const downloadImage = async (imageUrl: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${characterName}-${Date.now()}.jpg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download image');
    }
  };

  const getEstimatedTime = () => {
    const type = generationTypes.find(t => t.id === generationType);
    return type ? Math.round(type.estimatedTime / 60) : 2;
  };

  return (
    <div className="space-y-6">
      {/* Generation Controls */}
      <Card className="bg-white border-pink-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Camera className="h-5 w-5 text-pink-500" />
            <span>Generate Character Images</span>
          </CardTitle>
          <CardDescription>
            Create beautiful AI-generated images of {characterName}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Generation Type Selection */}
          <div className="grid grid-cols-3 gap-3">
            {generationTypes.map((type) => {
              const IconComponent = type.icon;
              return (
                <Card
                  key={type.id}
                  className={`cursor-pointer transition-all ${
                    generationType === type.id 
                      ? 'border-pink-400 bg-pink-50' 
                      : 'border-gray-200 hover:border-pink-300'
                  }`}
                  onClick={() => setGenerationType(type.id)}
                >
                  <CardContent className="p-4 text-center">
                    <IconComponent className={`h-6 w-6 mx-auto mb-2 ${
                      generationType === type.id ? 'text-pink-600' : 'text-gray-400'
                    }`} />
                    <h4 className="font-medium text-sm text-gray-800">{type.name}</h4>
                    <p className="text-xs text-gray-600">{type.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Quality Selection */}
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">Quality:</label>
            <Select value={imageQuality} onValueChange={(value: 'standard' | 'high' | 'ultra') => setImageQuality(value)}>
              <SelectTrigger className="w-48 border-pink-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standard">Standard (15s each)</SelectItem>
                <SelectItem value="high">High Quality (30s each)</SelectItem>
                <SelectItem value="ultra">Ultra Quality (60s each)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Generate Button */}
          <Button
            onClick={generateImages}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white py-3"
          >
            {isGenerating ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Generating Images... (~{getEstimatedTime()} min)</span>
              </div>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generate {generationTypes.find(t => t.id === generationType)?.name}
              </>
            )}
          </Button>

          <div className="text-xs text-gray-500 text-center">
            This will generate 4 high-quality images. Estimated time: {getEstimatedTime()} minutes
          </div>
        </CardContent>
      </Card>

      {/* Generated Images Gallery */}
      {generatedImages.length > 0 && (
        <Card className="bg-white border-pink-200">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ImageIcon className="h-5 w-5 text-pink-500" />
                <span>Generated Images</span>
              </div>
              <Badge variant="secondary">
                {generatedImages.length} images
              </Badge>
            </CardTitle>
            <CardDescription>
              Click on an image to select it, or download your favorites
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {generatedImages.map((image, index) => (
                <div key={index} className="relative group">
                  <div
                    className={`relative cursor-pointer rounded-lg overflow-hidden border-4 transition-all ${
                      selectedImage === image.url 
                        ? 'border-pink-500 shadow-lg scale-105' 
                        : 'border-gray-200 hover:border-pink-300'
                    }`}
                    onClick={() => handleImageSelect(image.url)}
                  >
                    <img 
                      src={image.url} 
                      alt={`${characterName} ${generationType} ${index + 1}`}
                      className="w-full h-48 object-cover"
                    />
                    
                    {selectedImage === image.url && (
                      <div className="absolute top-2 right-2 bg-pink-500 text-white rounded-full p-1">
                        <Heart className="h-3 w-3" />
                      </div>
                    )}

                    {/* Hover Actions */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={(e) => {
                          e.stopPropagation();
                          downloadImage(image.url);
                        }}
                      >
                        <Download className="h-3 w-3" />
                      </Button>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{characterName} - Image {index + 1}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <img 
                              src={image.url} 
                              alt={`${characterName} full size`}
                              className="w-full rounded-lg"
                            />
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <h4 className="font-medium text-gray-800 mb-2">Generation Details</h4>
                              <p className="text-sm text-gray-600 mb-2">
                                <strong>Model:</strong> {image.metadata.model}
                              </p>
                              <p className="text-sm text-gray-600 mb-2">
                                <strong>Generation Time:</strong> {(image.metadata.generationTime / 1000).toFixed(1)}s
                              </p>
                              <p className="text-sm text-gray-600">
                                <strong>Prompt:</strong> {image.prompt}
                              </p>
                            </div>
                            <div className="flex space-x-2">
                              <Button
                                onClick={() => handleImageSelect(image.url)}
                                className="bg-pink-500 hover:bg-pink-600 text-white flex-1"
                              >
                                <Heart className="h-4 w-4 mr-2" />
                                Select This Image
                              </Button>
                              <Button
                                onClick={() => downloadImage(image.url)}
                                variant="outline"
                                className="border-pink-300 text-pink-600 hover:bg-pink-50"
                              >
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>

                  {/* Image Info */}
                  <div className="mt-2 text-center">
                    <p className="text-xs text-gray-600">
                      {image.metadata.model} • {(image.metadata.generationTime / 1000).toFixed(1)}s
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex justify-center space-x-4 mt-6">
              <Button
                onClick={generateImages}
                variant="outline"
                className="border-pink-300 text-pink-600 hover:bg-pink-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate More
              </Button>
              
              {selectedImage && onImageSelect && (
                <Button
                  onClick={() => onImageSelect(selectedImage)}
                  className="bg-pink-500 hover:bg-pink-600 text-white"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Use Selected Image
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Generation Tips */}
      <Card className="bg-gradient-to-r from-pink-100 to-pink-200 border-pink-300">
        <CardContent className="p-6">
          <h3 className="font-semibold text-pink-800 mb-3">💡 Generation Tips</h3>
          <div className="space-y-2 text-sm text-pink-700">
            <p>• <strong>Variations:</strong> Generate different poses and angles of your character</p>
            <p>• <strong>Outfits:</strong> See how your character looks in different clothing styles</p>
            <p>• <strong>Moods:</strong> Explore different emotional expressions and personalities</p>
            <p>• <strong>Quality:</strong> Higher quality takes longer but produces better results</p>
          </div>
        </CardContent>
      </Card>

      {/* Usage Stats */}
      <Card className="bg-white border-pink-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-800">Generation Usage</h4>
              <p className="text-sm text-gray-600">Today: 2/20 generations used</p>
            </div>
            <Badge className="bg-green-100 text-green-700">
              Premium Active
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}