// Mock database for demonstration when MongoDB is not available
// This provides the same interface as the real database but stores data in memory

interface MockUser {
  _id: string;
  username: string;
  email: string;
  password: string;
  age: number;
  preferences: string;
  subscription: {
    type: 'free' | 'premium' | 'yearly';
    status: 'active' | 'cancelled' | 'expired';
  };
  settings: {
    theme: 'light' | 'dark';
    language: string;
    notifications: {
      messages: boolean;
      updates: boolean;
      marketing: boolean;
    };
    privacy: {
      profileVisible: boolean;
      dataCollection: boolean;
      analytics: boolean;
    };
  };
  ageVerified: boolean;
  avatar?: string;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface MockCharacter {
  _id: string;
  userId: string;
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
  voiceType: string;
  relationshipStyle: string;
  image: string;
  isOnline: boolean;
  isPremium: boolean;
  lastMessage?: string;
  lastActive?: Date;
  conversationContext: {
    personality_traits: string[];
    memory_points: string[];
    relationship_level: number;
    mood: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

interface MockMessage {
  _id: string;
  conversationId: string;
  userId: string;
  characterId: string;
  content: string;
  sender: 'user' | 'ai';
  type: 'text' | 'image' | 'system';
  metadata?: {
    imageUrl?: string;
    aiModel?: string;
    responseTime?: number;
    sentiment?: string;
  };
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// In-memory storage with persistence simulation
let users: MockUser[] = [];
let characters: MockCharacter[] = [];
let messages: MockMessage[] = [];

// Simple persistence simulation using global storage
if (typeof global !== 'undefined') {
  if (!global.mockDB) {
    global.mockDB = {
      users: [],
      characters: [],
      messages: []
    };
  }
  users = global.mockDB.users;
  characters = global.mockDB.characters;
  messages = global.mockDB.messages;
}

// Helper function to generate IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Mock User operations
export const MockUserModel = {
  async findOne(query: any): Promise<MockUser | null> {
    if (query.email) {
      return users.find(u => u.email === query.email) || null;
    }
    if (query._id) {
      return users.find(u => u._id === query._id) || null;
    }
    if (query.$or) {
      return users.find(u => 
        query.$or.some((condition: any) => 
          (condition.email && u.email === condition.email) ||
          (condition.username && u.username === condition.username)
        )
      ) || null;
    }
    return null;
  },

  async findById(id: string): Promise<MockUser | null> {
    return users.find(u => u._id === id) || null;
  },

  async create(userData: Partial<MockUser>): Promise<MockUser> {
    const user: MockUser = {
      _id: generateId(),
      username: userData.username || '',
      email: userData.email || '',
      password: userData.password || '',
      age: userData.age || 18,
      preferences: userData.preferences || 'none',
      subscription: userData.subscription || {
        type: 'free',
        status: 'active'
      },
      settings: userData.settings || {
        theme: 'light',
        language: 'english',
        notifications: {
          messages: true,
          updates: true,
          marketing: false
        },
        privacy: {
          profileVisible: false,
          dataCollection: true,
          analytics: true
        }
      },
      ageVerified: userData.ageVerified || false,
      avatar: userData.avatar,
      lastLogin: userData.lastLogin,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    users.push(user);
    saveToGlobal();
    console.log('👤 User created in mock DB:', user.username, user.email);
    return user;
  },

  async findByIdAndUpdate(id: string, update: any): Promise<MockUser | null> {
    const userIndex = users.findIndex(u => u._id === id);
    if (userIndex === -1) return null;
    
    users[userIndex] = { ...users[userIndex], ...update, updatedAt: new Date() };
    saveToGlobal();
    return users[userIndex];
  }
};

// Mock Character operations
export const MockCharacterModel = {
  async find(query: any): Promise<MockCharacter[]> {
    if (query.userId) {
      return characters.filter(c => c.userId === query.userId);
    }
    return characters;
  },

  async findOne(query: any): Promise<MockCharacter | null> {
    if (query._id && query.userId) {
      return characters.find(c => c._id === query._id && c.userId === query.userId) || null;
    }
    return null;
  },

  async create(characterData: Partial<MockCharacter>): Promise<MockCharacter> {
    const character: MockCharacter = {
      _id: generateId(),
      userId: characterData.userId || '',
      name: characterData.name || '',
      personality: characterData.personality || '',
      appearance: characterData.appearance || {
        hairColor: 'brown',
        eyeColor: 'brown',
        skinTone: 'medium',
        bodyType: 'average',
        height: 165,
        style: 'casual'
      },
      interests: characterData.interests || [],
      backstory: characterData.backstory,
      voiceType: characterData.voiceType || 'sweet',
      relationshipStyle: characterData.relationshipStyle || 'romantic',
      image: characterData.image || '',
      isOnline: characterData.isOnline !== undefined ? characterData.isOnline : true,
      isPremium: characterData.isPremium !== undefined ? characterData.isPremium : false,
      lastMessage: characterData.lastMessage,
      lastActive: characterData.lastActive || new Date(),
      conversationContext: characterData.conversationContext || {
        personality_traits: [],
        memory_points: [],
        relationship_level: 0,
        mood: 'happy'
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    characters.push(character);
    return character;
  },

  async findOneAndUpdate(query: any, update: any): Promise<MockCharacter | null> {
    const characterIndex = characters.findIndex(c => 
      c._id === query._id && c.userId === query.userId
    );
    if (characterIndex === -1) return null;
    
    characters[characterIndex] = { 
      ...characters[characterIndex], 
      ...update.$set, 
      updatedAt: new Date() 
    };
    return characters[characterIndex];
  },

  async findOneAndDelete(query: any): Promise<MockCharacter | null> {
    const characterIndex = characters.findIndex(c => 
      c._id === query._id && c.userId === query.userId
    );
    if (characterIndex === -1) return null;
    
    const deletedCharacter = characters[characterIndex];
    characters.splice(characterIndex, 1);
    return deletedCharacter;
  }
};

// Mock Message operations
export const MockMessageModel = {
  async find(query: any): Promise<MockMessage[]> {
    let result = messages;
    
    if (query.conversationId) {
      result = result.filter(m => m.conversationId === query.conversationId);
    }
    if (query.userId) {
      result = result.filter(m => m.userId === query.userId);
    }
    
    return result.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  },

  async create(messageData: Partial<MockMessage>): Promise<MockMessage> {
    const message: MockMessage = {
      _id: generateId(),
      conversationId: messageData.conversationId || '',
      userId: messageData.userId || '',
      characterId: messageData.characterId || '',
      content: messageData.content || '',
      sender: messageData.sender || 'user',
      type: messageData.type || 'text',
      metadata: messageData.metadata,
      isRead: messageData.isRead !== undefined ? messageData.isRead : false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    messages.push(message);
    return message;
  }
};

// Initialize with some demo data
export const initializeMockData = () => {
  // Only initialize if empty
  if (users.length === 0) {
    console.log('🎭 Mock database initialized - MongoDB not required for demo');
    
    // Update global storage
    if (typeof global !== 'undefined' && global.mockDB) {
      global.mockDB.users = users;
      global.mockDB.characters = characters;
      global.mockDB.messages = messages;
    }
  }
};

// Save data to global storage
const saveToGlobal = () => {
  if (typeof global !== 'undefined' && global.mockDB) {
    global.mockDB.users = users;
    global.mockDB.characters = characters;
    global.mockDB.messages = messages;
  }
};