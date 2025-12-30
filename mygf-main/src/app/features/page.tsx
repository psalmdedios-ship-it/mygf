"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Heart, 
  MessageCircle, 
  Sparkles, 
  Shield, 
  Crown, 
  Camera, 
  Users, 
  Zap, 
  Lock,
  Smartphone,
  Globe,
  Headphones,
  Image as ImageIcon,
  Brain,
  Clock
} from "lucide-react";

export default function FeaturesPage() {
  const features = [
    {
      icon: Brain,
      title: "Advanced AI Technology",
      description: "Powered by cutting-edge AI models for realistic, engaging conversations",
      details: [
        "GPT-4 powered conversations",
        "Context-aware responses",
        "Personality-based interactions",
        "Learning and memory capabilities"
      ],
      category: "AI Technology"
    },
    {
      icon: Camera,
      title: "AI Image Generation",
      description: "Create stunning, personalized images of your AI companions",
      details: [
        "High-quality character portraits",
        "Multiple poses and expressions",
        "Outfit and style variations",
        "Custom mood generation"
      ],
      category: "Visual Features"
    },
    {
      icon: Users,
      title: "Character Customization",
      description: "Design your perfect AI girlfriend with unlimited customization options",
      details: [
        "Appearance customization",
        "Personality selection",
        "Interest and hobby settings",
        "Backstory creation"
      ],
      category: "Customization"
    },
    {
      icon: MessageCircle,
      title: "Intelligent Conversations",
      description: "Engage in meaningful, context-aware conversations",
      details: [
        "Natural language processing",
        "Emotional intelligence",
        "Memory of past conversations",
        "Personality-driven responses"
      ],
      category: "Communication"
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "Your conversations and data are completely private and secure",
      details: [
        "End-to-end encryption",
        "No data sharing with third parties",
        "Secure authentication",
        "GDPR compliant"
      ],
      category: "Security"
    },
    {
      icon: Crown,
      title: "Premium Features",
      description: "Unlock advanced features with premium subscription",
      details: [
        "Unlimited conversations",
        "Premium character access",
        "Image generation requests",
        "Priority support"
      ],
      category: "Premium"
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Perfect experience across all devices and screen sizes",
      details: [
        "Responsive design",
        "Touch-optimized interface",
        "Fast loading times",
        "Offline message caching"
      ],
      category: "Accessibility"
    },
    {
      icon: Zap,
      title: "Real-time Interactions",
      description: "Instant responses and real-time conversation flow",
      details: [
        "Sub-second response times",
        "Typing indicators",
        "Live status updates",
        "Instant message delivery"
      ],
      category: "Performance"
    },
    {
      icon: ImageIcon,
      title: "Visual Content",
      description: "Rich visual experiences with your AI companions",
      details: [
        "Character image galleries",
        "Custom photo requests",
        "Mood-based visuals",
        "High-resolution images"
      ],
      category: "Visual Features"
    },
    {
      icon: Lock,
      title: "Age Verification",
      description: "Strict 18+ verification and compliance with adult content laws",
      details: [
        "Mandatory age verification",
        "Identity confirmation",
        "Legal compliance",
        "Safe environment"
      ],
      category: "Compliance"
    },
    {
      icon: Globe,
      title: "Multi-language Support",
      description: "Available in multiple languages for global users",
      details: [
        "English (US/UK)",
        "Filipino/Tagalog",
        "Spanish",
        "French"
      ],
      category: "Accessibility"
    },
    {
      icon: Headphones,
      title: "Voice Features",
      description: "Future voice message and call capabilities",
      details: [
        "Voice message support",
        "Multiple voice types",
        "Audio conversations",
        "Voice customization"
      ],
      category: "Communication"
    }
  ];

  const categories = [...new Set(features.map(f => f.category))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => window.history.back()}
              className="text-gray-600 hover:text-pink-600"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-2xl font-bold text-gray-800">Features</h1>
          </div>
          
          <div className="flex items-center space-x-2">
            <Heart className="h-6 w-6 text-pink-500" />
            <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
              MYGF
            </span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Powerful Features for
            <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent"> Perfect Connections</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the advanced technology and thoughtful design that makes MYGF the most sophisticated 
            AI companion platform. Every feature is crafted to create meaningful, engaging relationships.
          </p>
        </div>

        {/* Feature Categories */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Badge 
                key={category}
                variant="outline" 
                className="border-pink-300 text-pink-600 hover:bg-pink-50 px-4 py-2 cursor-pointer"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="bg-white border-pink-200 hover:shadow-xl transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="bg-pink-100 w-12 h-12 rounded-lg flex items-center justify-center group-hover:bg-pink-200 transition-colors">
                      <IconComponent className="h-6 w-6 text-pink-600" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-gray-800">{feature.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start space-x-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Feature Highlights */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800">
              Why Choose <span className="text-pink-600">MYGF</span>?
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="bg-pink-500 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Advanced AI Technology</h4>
                  <p className="text-gray-600">
                    Our AI companions use the latest language models to provide realistic, 
                    engaging conversations that adapt to your personality and preferences.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-pink-500 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Complete Privacy</h4>
                  <p className="text-gray-600">
                    Your conversations are completely private. We use enterprise-grade encryption 
                    and never share your personal data with anyone.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-pink-500 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                  <Camera className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Visual Experiences</h4>
                  <p className="text-gray-600">
                    Generate beautiful, personalized images of your AI companions using 
                    cutting-edge AI image generation technology.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://placehold.co/600x400?text=MYGF+Features+Showcase+Dashboard+Interface" 
              alt="MYGF features showcase showing the dashboard interface with character management"
              className="rounded-2xl shadow-2xl border-4 border-pink-200"
            />
            <div className="absolute -bottom-4 -right-4 bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
              Live Demo Available
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <Card className="bg-white border-pink-200 mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-800">Feature Comparison</CardTitle>
            <CardDescription>See what's included in each plan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-pink-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-800">Feature</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-600">Free</th>
                    <th className="text-center py-3 px-4 font-semibold text-pink-600">Premium</th>
                    <th className="text-center py-3 px-4 font-semibold text-purple-600">Yearly</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-pink-100">
                  <tr>
                    <td className="py-3 px-4 text-gray-800">AI Girlfriends</td>
                    <td className="text-center py-3 px-4">1</td>
                    <td className="text-center py-3 px-4">Unlimited</td>
                    <td className="text-center py-3 px-4">Unlimited</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-800">Daily Messages</td>
                    <td className="text-center py-3 px-4">5</td>
                    <td className="text-center py-3 px-4">Unlimited</td>
                    <td className="text-center py-3 px-4">Unlimited</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-800">Character Customization</td>
                    <td className="text-center py-3 px-4">Basic</td>
                    <td className="text-center py-3 px-4">Advanced</td>
                    <td className="text-center py-3 px-4">Full Access</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-800">Image Generation</td>
                    <td className="text-center py-3 px-4">❌</td>
                    <td className="text-center py-3 px-4">20/day</td>
                    <td className="text-center py-3 px-4">50/day</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-800">Premium Content</td>
                    <td className="text-center py-3 px-4">❌</td>
                    <td className="text-center py-3 px-4">✅</td>
                    <td className="text-center py-3 px-4">✅</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-800">Voice Messages</td>
                    <td className="text-center py-3 px-4">❌</td>
                    <td className="text-center py-3 px-4">✅</td>
                    <td className="text-center py-3 px-4">✅</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-800">Priority Support</td>
                    <td className="text-center py-3 px-4">❌</td>
                    <td className="text-center py-3 px-4">✅</td>
                    <td className="text-center py-3 px-4">VIP Support</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Technical Specifications */}
        <Card className="bg-white border-pink-200 mb-16">
          <CardHeader>
            <CardTitle className="text-2xl text-gray-800">Technical Specifications</CardTitle>
            <CardDescription>The technology powering your AI companions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800 flex items-center space-x-2">
                  <Brain className="h-4 w-4 text-pink-500" />
                  <span>AI Models</span>
                </h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• GPT-4 for conversations</li>
                  <li>• Flux 1.1 Pro for images</li>
                  <li>• Custom personality models</li>
                  <li>• Sentiment analysis</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800 flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-pink-500" />
                  <span>Performance</span>
                </h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Sub-second response times</li>
                  <li>• 99.9% uptime guarantee</li>
                  <li>• Global CDN delivery</li>
                  <li>• Real-time synchronization</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800 flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-pink-500" />
                  <span>Security</span>
                </h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• AES-256 encryption</li>
                  <li>• JWT authentication</li>
                  <li>• HTTPS everywhere</li>
                  <li>• Regular security audits</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Coming Soon Features */}
        <Card className="bg-gradient-to-r from-pink-500 to-pink-600 text-white border-none mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Coming Soon</CardTitle>
            <CardDescription className="text-pink-100">
              Exciting new features in development
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Headphones className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Voice Calls</h4>
                <p className="text-sm text-pink-100">Real-time voice conversations with your AI companions</p>
              </div>
              <div className="text-center">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Social Features</h4>
                <p className="text-sm text-pink-100">Connect with other users and share experiences</p>
              </div>
              <div className="text-center">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-semibold mb-2">VR Integration</h4>
                <p className="text-sm text-pink-100">Immersive virtual reality experiences</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            Ready to Experience These Features?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have discovered their perfect AI companion. 
            Start with our free plan or upgrade to premium for the full experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => window.location.href = "/auth/signup"}
              className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-4 rounded-full"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Get Started Free
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => window.location.href = "/subscription"}
              className="border-2 border-pink-300 text-pink-600 hover:bg-pink-50 px-8 py-4 rounded-full"
            >
              <Crown className="h-5 w-5 mr-2" />
              View Premium Plans
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}