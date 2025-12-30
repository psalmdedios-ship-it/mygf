import Replicate from 'replicate';

// Initialize Replicate client
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN || 'demo-token',
});

export interface CharacterImagePrompt {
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
  mood?: string;
  setting?: string;
  clothingStyle?: string;
  pose?: string;
  quality?: 'standard' | 'high' | 'ultra';
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  metadata: {
    model: string;
    generationTime: number;
    seed?: number;
    steps?: number;
  };
}

// Character image generation using Flux or SDXL
export async function generateCharacterImage(
  characterData: CharacterImagePrompt
): Promise<GeneratedImage> {
  const startTime = Date.now();

  try {
    // Build detailed prompt for character generation
    const prompt = buildCharacterPrompt(characterData);
    
    // Use Flux model for high-quality character generation
    const output = await replicate.run(
      "black-forest-labs/flux-1.1-pro",
      {
        input: {
          prompt: prompt,
          aspect_ratio: "3:4", // Portrait orientation
          output_format: "webp",
          output_quality: characterData.quality === 'ultra' ? 95 : 80,
          safety_tolerance: 2, // Allow artistic content
          prompt_upsampling: true
        }
      }
    );

    const generationTime = Date.now() - startTime;

    const imageUrl = Array.isArray(output) ? (output[0] as unknown as string) : (output as unknown as string);
    
    return {
      url: imageUrl,
      prompt,
      metadata: {
        model: 'flux-1.1-pro',
        generationTime,
        steps: 28
      }
    };

  } catch (error) {
    console.error('Image generation error:', error);
    
    // Fallback to placeholder with detailed description
    const fallbackPrompt = buildCharacterPrompt(characterData);
    const encodedPrompt = encodeURIComponent(fallbackPrompt.substring(0, 100));
    
    return {
      url: `https://placehold.co/600x800/FFB6C1/FFFFFF?text=${encodedPrompt}`,
      prompt: fallbackPrompt,
      metadata: {
        model: 'placeholder',
        generationTime: Date.now() - startTime
      }
    };
  }
}

// Build detailed character prompt for AI generation
function buildCharacterPrompt(character: CharacterImagePrompt): string {
  const {
    name,
    personality,
    appearance,
    mood = 'happy',
    setting = 'studio portrait',
    quality = 'high'
  } = character;

  // Base character description
  let prompt = `Professional portrait of a beautiful woman named ${name}, `;

  // Physical appearance
  prompt += `${appearance.skinTone} skin tone, `;
  prompt += `${appearance.hairColor} hair, `;
  prompt += `${appearance.eyeColor} eyes, `;
  prompt += `${appearance.bodyType} build, `;

  // Personality-based styling
  const personalityStyles = {
    'Sweet & Caring': 'gentle smile, warm expression, soft lighting',
    'Playful & Fun': 'bright smile, playful expression, vibrant colors',
    'Mysterious & Elegant': 'subtle smile, mysterious gaze, dramatic lighting',
    'Adventurous & Bold': 'confident smile, determined expression, dynamic pose',
    'Intellectual & Wise': 'thoughtful expression, intelligent eyes, sophisticated styling',
    'Shy & Gentle': 'soft smile, gentle eyes, delicate features',
    'Confident & Flirty': 'confident smile, alluring gaze, bold styling',
    'Artistic & Creative': 'creative expression, artistic styling, unique pose'
  };

  prompt += personalityStyles[personality as keyof typeof personalityStyles] || 'beautiful expression';
  prompt += ', ';

  // Clothing and style
  const styleDescriptions = {
    'casual': 'casual chic outfit',
    'elegant': 'elegant dress',
    'sporty': 'stylish activewear',
    'gothic': 'gothic fashion',
    'bohemian': 'bohemian style clothing'
  };

  prompt += styleDescriptions[appearance.style as keyof typeof styleDescriptions] || 'stylish outfit';
  prompt += ', ';

  // Setting and mood
  prompt += `${setting}, ${mood} mood, `;

  // Quality and technical specifications
  const qualitySpecs = {
    'standard': 'high quality, detailed',
    'high': 'ultra high quality, highly detailed, professional photography',
    'ultra': 'masterpiece, ultra high quality, extremely detailed, professional studio photography, perfect lighting'
  };

  prompt += qualitySpecs[quality];

  // Add artistic style
  prompt += ', photorealistic, beautiful lighting, sharp focus, 8k resolution';

  // Add negative prompt elements to avoid
  prompt += ' | negative: blurry, low quality, distorted, cartoon, anime, illustration, painting';

  return prompt;
}

// Generate multiple character variations
export async function generateCharacterVariations(
  characterData: CharacterImagePrompt,
  count: number = 3
): Promise<GeneratedImage[]> {
  const variations = [];
  
  for (let i = 0; i < count; i++) {
    // Vary the prompt slightly for each generation
    const variedCharacter = {
      ...characterData,
      pose: ['natural pose', 'confident pose', 'elegant pose', 'casual pose'][i] || 'natural pose',
      setting: ['studio portrait', 'outdoor setting', 'elegant interior', 'modern background'][i] || 'studio portrait'
    };
    
    try {
      const image = await generateCharacterImage(variedCharacter);
      variations.push(image);
    } catch (error) {
      console.error(`Failed to generate variation ${i + 1}:`, error);
    }
  }
  
  return variations;
}

// Generate character in different outfits/styles
export async function generateCharacterOutfits(
  characterData: CharacterImagePrompt,
  outfits: string[]
): Promise<GeneratedImage[]> {
  const outfitImages = [];
  
  for (const outfit of outfits) {
    const outfitCharacter = {
      ...characterData,
      clothingStyle: outfit,
      setting: 'fashion photography studio'
    };
    
    try {
      const image = await generateCharacterImage(outfitCharacter);
      outfitImages.push(image);
    } catch (error) {
      console.error(`Failed to generate outfit ${outfit}:`, error);
    }
  }
  
  return outfitImages;
}

// Generate character expressions/moods
export async function generateCharacterMoods(
  characterData: CharacterImagePrompt,
  moods: string[]
): Promise<GeneratedImage[]> {
  const moodImages = [];
  
  for (const mood of moods) {
    const moodCharacter = {
      ...characterData,
      mood,
      setting: 'portrait photography'
    };
    
    try {
      const image = await generateCharacterImage(moodCharacter);
      moodImages.push(image);
    } catch (error) {
      console.error(`Failed to generate mood ${mood}:`, error);
    }
  }
  
  return moodImages;
}

// Validate image generation parameters
export function validateImagePrompt(character: CharacterImagePrompt): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  
  if (!character.name || character.name.trim().length === 0) {
    errors.push('Character name is required');
  }
  
  if (!character.personality) {
    errors.push('Character personality is required');
  }
  
  if (!character.appearance.hairColor) {
    errors.push('Hair color is required');
  }
  
  if (!character.appearance.eyeColor) {
    errors.push('Eye color is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Get estimated generation time based on quality
export function getEstimatedGenerationTime(quality: string): number {
  const times = {
    'standard': 15000, // 15 seconds
    'high': 30000,     // 30 seconds
    'ultra': 60000     // 60 seconds
  };
  
  return times[quality as keyof typeof times] || 30000;
}