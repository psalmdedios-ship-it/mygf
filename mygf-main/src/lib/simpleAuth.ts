// Simple authentication system for demo purposes
// This bypasses complex database issues and provides working auth

interface SimpleUser {
  id: string;
  username: string;
  email: string;
  password: string;
  subscription: string;
  createdAt: string;
}

interface SimpleCharacter {
  id: string;
  userId: string;
  name: string;
  personality: string;
  image: string;
  lastMessage: string;
  isOnline: boolean;
  isPremium: boolean;
}

// Simple in-memory storage for demo
const demoUsers: SimpleUser[] = [];
const demoCharacters: SimpleCharacter[] = [];

export const SimpleAuth = {
  // Register a new user
  async register(userData: {
    username: string;
    email: string;
    password: string;
    age: string;
    preferences: string;
  }) {
    // Check if user exists
    const existingUser = demoUsers.find(u => 
      u.email === userData.email.toLowerCase() || 
      u.username === userData.username
    );

    if (existingUser) {
      throw new Error('User with this email or username already exists');
    }

    // Create user
    const user: SimpleUser = {
      id: Math.random().toString(36).substr(2, 9),
      username: userData.username,
      email: userData.email.toLowerCase(),
      password: userData.password, // In demo, store plain text (NOT for production)
      subscription: 'free',
      createdAt: new Date().toISOString()
    };

    demoUsers.push(user);
    console.log('✅ Demo user registered:', user.username);

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      subscription: { type: user.subscription, status: 'active' }
    };
  },

  // Login user
  async login(email: string, password: string) {
    const user = demoUsers.find(u => u.email === email.toLowerCase());
    
    if (!user) {
      console.log('❌ User not found:', email);
      throw new Error('Invalid email or password');
    }

    if (user.password !== password) {
      console.log('❌ Invalid password for:', email);
      throw new Error('Invalid email or password');
    }

    console.log('✅ Demo user logged in:', user.username);

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      subscription: { type: user.subscription, status: 'active' }
    };
  },

  // Get user by ID
  async getUserById(userId: string) {
    const user = demoUsers.find(u => u.id === userId);
    if (!user) return null;

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      subscription: { type: user.subscription, status: 'active' }
    };
  },

  // Create character
  async createCharacter(userId: string, characterData: any) {
    const character: SimpleCharacter = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      name: characterData.name,
      personality: characterData.personality,
      image: characterData.image || `https://placehold.co/400x500?text=${characterData.name}+AI+Girlfriend`,
      lastMessage: `Hi! I'm ${characterData.name}. I'm so excited to meet you! 💕`,
      isOnline: true,
      isPremium: false
    };

    demoCharacters.push(character);
    console.log('✅ Demo character created:', character.name);

    return character;
  },

  // Get user's characters
  async getUserCharacters(userId: string) {
    return demoCharacters.filter(c => c.userId === userId);
  },

  // Get character by ID
  async getCharacter(characterId: string, userId: string) {
    return demoCharacters.find(c => c.id === characterId && c.userId === userId) || null;
  }
};

// Generate simple JWT token for demo
export const generateSimpleToken = (user: any) => {
  const payload = {
    userId: user.id,
    email: user.email,
    username: user.username,
    exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60) // 7 days
  };
  
  // Simple base64 encoding for demo (NOT secure for production)
  return btoa(JSON.stringify(payload));
};

// Verify simple token
export const verifySimpleToken = (token: string) => {
  try {
    const payload = JSON.parse(atob(token));
    
    // Check if token is expired
    if (payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    
    return payload;
  } catch (error) {
    return null;
  }
};