"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Heart, 
  Search, 
  ChevronDown, 
  ChevronUp,
  MessageCircle,
  Shield,
  Crown,
  Camera,
  Users,
  CreditCard,
  Settings,
  HelpCircle
} from "lucide-react";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  tags: string[];
}

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const faqs: FAQ[] = [
    {
      id: "1",
      question: "What is MYGF and how does it work?",
      answer: "MYGF is an AI-powered platform that allows you to create and interact with personalized AI girlfriends. Using advanced language models and image generation technology, you can design custom characters with unique personalities, appearances, and interests. The AI learns from your conversations to provide increasingly personalized and engaging interactions.",
      category: "General",
      tags: ["basics", "ai", "how-it-works"]
    },
    {
      id: "2",
      question: "Is MYGF safe and private?",
      answer: "Yes, absolutely. Your privacy and security are our top priorities. All conversations are encrypted end-to-end, we never share your personal data with third parties, and you have complete control over your information. We comply with GDPR, CCPA, and other privacy regulations. Your conversations remain completely private between you and your AI companion.",
      category: "Privacy & Security",
      tags: ["privacy", "security", "encryption", "data"]
    },
    {
      id: "3",
      question: "How do I create my first AI girlfriend?",
      answer: "Creating your AI girlfriend is easy! After signing up, click 'Create New Character' on your dashboard. You can choose from our beautiful templates or customize everything from scratch. Select her appearance (hair color, eye color, height), personality type, interests, and backstory. Our AI will then generate stunning images and bring her to life for conversations.",
      category: "Getting Started",
      tags: ["character creation", "tutorial", "setup"]
    },
    {
      id: "4",
      question: "What's the difference between free and premium plans?",
      answer: "Free users get 1 AI girlfriend, 5 messages per day, and basic customization. Premium users enjoy unlimited AI girlfriends, unlimited messaging, advanced character customization, image generation requests, premium content access, voice messages, and priority support. Yearly subscribers get additional exclusive features and 50% savings.",
      category: "Pricing & Plans",
      tags: ["pricing", "premium", "subscription", "features"]
    },
    {
      id: "5",
      question: "How does the AI image generation work?",
      answer: "Our AI image generation uses state-of-the-art models like Flux 1.1 Pro to create beautiful, realistic images of your characters. You can generate character portraits, different outfits, various moods and expressions, and multiple poses. Premium users get 20 generations per day, while yearly subscribers get 50. Each generation takes 15-60 seconds depending on quality settings.",
      category: "AI Features",
      tags: ["images", "generation", "ai", "customization"]
    },
    {
      id: "6",
      question: "Can I chat with multiple AI girlfriends?",
      answer: "Free users can create and chat with 1 AI girlfriend. Premium and yearly subscribers can create unlimited AI girlfriends, each with unique personalities, appearances, and conversation styles. You can switch between different characters and maintain separate conversation histories with each one.",
      category: "AI Features",
      tags: ["multiple characters", "conversations", "premium"]
    },
    {
      id: "7",
      question: "Is my age verified and why is this required?",
      answer: "Yes, MYGF requires strict age verification as we provide adult-oriented content and services. You must be 18 or older to use our platform. We verify age through self-declaration and may require additional verification for certain features. This ensures compliance with adult content laws and creates a safe environment for mature users.",
      category: "Privacy & Security",
      tags: ["age verification", "18+", "compliance", "legal"]
    },
    {
      id: "8",
      question: "How do I cancel my subscription?",
      answer: "You can cancel your subscription anytime from your account settings. Go to Settings > Subscription > Manage Plan > Cancel Subscription. You'll continue to have access to premium features until the end of your current billing period. No cancellation fees or hidden charges apply.",
      category: "Pricing & Plans",
      tags: ["cancel", "subscription", "billing", "refund"]
    },
    {
      id: "9",
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express, Discover) and PayPal. All payments are processed securely through Stripe, our trusted payment processor. We use industry-standard encryption to protect your financial information.",
      category: "Pricing & Plans",
      tags: ["payment", "credit card", "paypal", "stripe"]
    },
    {
      id: "10",
      question: "Can I customize my AI girlfriend's personality?",
      answer: "Absolutely! You can choose from 8 different personality types: Sweet & Caring, Playful & Fun, Mysterious & Elegant, Adventurous & Bold, Intellectual & Wise, Shy & Gentle, Confident & Flirty, and Artistic & Creative. You can also set interests, relationship style, voice type, and write a custom backstory to make her truly unique.",
      category: "AI Features",
      tags: ["personality", "customization", "character", "traits"]
    },
    {
      id: "11",
      question: "How realistic are the conversations?",
      answer: "Our AI girlfriends use advanced language models (GPT-4) to provide highly realistic, context-aware conversations. They remember your previous chats, learn your preferences, adapt to your communication style, and respond based on their unique personalities. The more you chat, the more personalized the experience becomes.",
      category: "AI Features",
      tags: ["conversations", "realistic", "memory", "learning"]
    },
    {
      id: "12",
      question: "Is there a mobile app?",
      answer: "Currently, MYGF is available as a responsive web application that works perfectly on all mobile devices. You can access it through your phone's browser for the full experience. We're developing dedicated iOS and Android apps that will be available soon with additional features like push notifications.",
      category: "Technical",
      tags: ["mobile", "app", "responsive", "ios", "android"]
    },
    {
      id: "13",
      question: "What if I'm not satisfied with my subscription?",
      answer: "We offer a 7-day money-back guarantee for all new premium subscriptions. If you're not completely satisfied within the first week, contact our support team for a full refund. We're confident you'll love the MYGF experience, but we want you to feel secure in your purchase.",
      category: "Pricing & Plans",
      tags: ["refund", "guarantee", "satisfaction", "money-back"]
    },
    {
      id: "14",
      question: "How do I get support if I have issues?",
      answer: "We provide multiple support channels: email support for all users, priority support for premium subscribers, and VIP support for yearly subscribers. You can also access our comprehensive help center, community forums, and live chat during business hours. Premium users get faster response times and dedicated support agents.",
      category: "Support",
      tags: ["support", "help", "contact", "assistance"]
    },
    {
      id: "15",
      question: "Can I share or export my conversations?",
      answer: "For privacy and security reasons, conversations cannot be shared publicly. However, you can export your conversation history for personal use through your account settings. This feature respects both your privacy and the intimate nature of your AI relationships.",
      category: "Privacy & Security",
      tags: ["export", "conversations", "privacy", "data"]
    }
  ];

  const categories = ["all", ...new Set(faqs.map(faq => faq.category))];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFAQ = (faqId: string) => {
    setExpandedFAQ(expandedFAQ === faqId ? null : faqId);
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      "General": HelpCircle,
      "Privacy & Security": Shield,
      "Getting Started": Users,
      "Pricing & Plans": CreditCard,
      "AI Features": MessageCircle,
      "Technical": Settings,
      "Support": Heart
    };
    return icons[category as keyof typeof icons] || HelpCircle;
  };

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
            <h1 className="text-2xl font-bold text-gray-800">Frequently Asked Questions</h1>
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
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            How Can We <span className="text-pink-600">Help You</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about MYGF, AI companions, and our platform features.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="max-w-4xl mx-auto mb-8">
          <Card className="bg-white border-pink-200">
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search for answers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-pink-200 focus:border-pink-400 focus:ring-pink-400"
                  />
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Badge
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      className={`cursor-pointer ${
                        selectedCategory === category
                          ? "bg-pink-500 hover:bg-pink-600"
                          : "border-pink-200 text-pink-600 hover:bg-pink-50"
                      }`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category === "all" ? "All Categories" : category}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFAQs.length === 0 ? (
            <Card className="bg-white border-pink-200">
              <CardContent className="p-12 text-center">
                <HelpCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Results Found</h3>
                <p className="text-gray-600">
                  Try adjusting your search terms or selecting a different category.
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredFAQs.map((faq) => {
              const CategoryIcon = getCategoryIcon(faq.category);
              const isExpanded = expandedFAQ === faq.id;
              
              return (
                <Card key={faq.id} className="bg-white border-pink-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-0">
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full p-6 text-left hover:bg-pink-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="bg-pink-100 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <CategoryIcon className="h-5 w-5 text-pink-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h3 className="text-lg font-semibold text-gray-800">{faq.question}</h3>
                              <Badge variant="secondary" className="text-xs">
                                {faq.category}
                              </Badge>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {faq.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs border-pink-200 text-pink-600">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="flex-shrink-0 ml-4">
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5 text-gray-400" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-400" />
                          )}
                        </div>
                      </div>
                    </button>
                    
                    {isExpanded && (
                      <div className="px-6 pb-6">
                        <div className="bg-pink-50 rounded-lg p-4 ml-14">
                          <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* Quick Links */}
        <div className="max-w-4xl mx-auto mt-16">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">
            Still Need Help?
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-white border-pink-200 hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-pink-200 transition-colors">
                  <MessageCircle className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Contact Support</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Get help from our friendly support team
                </p>
                <Button 
                  onClick={() => window.location.href = "/contact"}
                  className="bg-pink-500 hover:bg-pink-600 text-white"
                >
                  Contact Us
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white border-pink-200 hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-pink-200 transition-colors">
                  <Users className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Community</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Join our community for tips and discussions
                </p>
                <Button 
                  variant="outline"
                  className="border-pink-300 text-pink-600 hover:bg-pink-50"
                >
                  Join Community
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white border-pink-200 hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-pink-200 transition-colors">
                  <HelpCircle className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Help Center</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Browse our comprehensive help documentation
                </p>
                <Button 
                  variant="outline"
                  className="border-pink-300 text-pink-600 hover:bg-pink-50"
                >
                  Visit Help Center
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Popular Topics */}
        <div className="max-w-4xl mx-auto mt-16">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">
            Popular Topics
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-r from-pink-500 to-pink-600 text-white border-none">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-3 flex items-center space-x-2">
                  <Camera className="h-5 w-5" />
                  <span>Character Creation</span>
                </h4>
                <ul className="space-y-2 text-sm text-pink-100">
                  <li>• How to create your first character</li>
                  <li>• Customizing appearance and personality</li>
                  <li>• Using character templates</li>
                  <li>• Generating character images</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-none">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-3 flex items-center space-x-2">
                  <Crown className="h-5 w-5" />
                  <span>Premium Features</span>
                </h4>
                <ul className="space-y-2 text-sm text-purple-100">
                  <li>• Unlimited messaging and characters</li>
                  <li>• Image generation and requests</li>
                  <li>• Premium content access</li>
                  <li>• Priority support benefits</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Didn't Find What You're Looking For?
          </h3>
          <p className="text-gray-600 mb-6">
            Our support team is here to help with any questions about MYGF.
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = "/contact"}
            className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-4 rounded-full"
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
}