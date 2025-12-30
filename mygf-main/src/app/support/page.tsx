"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Heart, 
  Search, 
  MessageCircle, 
  Book, 
  Video, 
  Download,
  HelpCircle,
  Shield,
  Crown,
  Camera,
  Settings,
  CreditCard
} from "lucide-react";

export default function SupportPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const supportCategories = [
    {
      icon: HelpCircle,
      title: "Getting Started",
      description: "Learn the basics of using MYGF",
      articles: [
        "How to create your first AI girlfriend",
        "Understanding character personalities",
        "Basic conversation tips",
        "Account setup and verification"
      ],
      color: "blue"
    },
    {
      icon: Camera,
      title: "Character Creation",
      description: "Master the character creation system",
      articles: [
        "Advanced character customization",
        "Using character templates",
        "Generating character images",
        "Personality and trait selection"
      ],
      color: "purple"
    },
    {
      icon: MessageCircle,
      title: "Conversations & Chat",
      description: "Get the most out of AI conversations",
      articles: [
        "How AI memory works",
        "Improving conversation quality",
        "Understanding AI responses",
        "Chat features and commands"
      ],
      color: "green"
    },
    {
      icon: Crown,
      title: "Premium Features",
      description: "Unlock advanced capabilities",
      articles: [
        "Premium subscription benefits",
        "Image generation and requests",
        "Unlimited messaging",
        "Priority support access"
      ],
      color: "yellow"
    },
    {
      icon: CreditCard,
      title: "Billing & Payments",
      description: "Manage your subscription and payments",
      articles: [
        "Subscription management",
        "Payment methods and billing",
        "Refunds and cancellations",
        "Upgrading and downgrading plans"
      ],
      color: "indigo"
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "Keep your account safe and private",
      articles: [
        "Account security best practices",
        "Privacy settings and controls",
        "Data protection and encryption",
        "Age verification process"
      ],
      color: "red"
    }
  ];

  const quickActions = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      action: "Start Chat",
      available: "9 AM - 6 PM PST",
      color: "pink"
    },
    {
      icon: Book,
      title: "Help Center",
      description: "Browse our knowledge base",
      action: "Browse Articles",
      available: "24/7",
      color: "blue"
    },
    {
      icon: Video,
      title: "Video Tutorials",
      description: "Watch step-by-step guides",
      action: "Watch Videos",
      available: "24/7",
      color: "purple"
    },
    {
      icon: Download,
      title: "User Guide",
      description: "Download comprehensive guide",
      action: "Download PDF",
      available: "24/7",
      color: "green"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      pink: "bg-pink-100 text-pink-600 border-pink-200",
      blue: "bg-blue-100 text-blue-600 border-blue-200",
      purple: "bg-purple-100 text-purple-600 border-purple-200",
      green: "bg-green-100 text-green-600 border-green-200",
      yellow: "bg-yellow-100 text-yellow-600 border-yellow-200",
      indigo: "bg-indigo-100 text-indigo-600 border-indigo-200",
      red: "bg-red-100 text-red-600 border-red-200"
    };
    return colors[color as keyof typeof colors] || colors.pink;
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
            <h1 className="text-2xl font-bold text-gray-800">Support Center</h1>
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
            How Can We <span className="text-pink-600">Help</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers, get support, and learn how to make the most of your MYGF experience.
          </p>
        </div>

        {/* Search Bar */}
        <Card className="bg-white border-pink-200 mb-12 max-w-2xl mx-auto">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search for help articles, tutorials, or FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 py-3 text-lg border-pink-200 focus:border-pink-400 focus:ring-pink-400"
              />
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon;
            return (
              <Card key={index} className="bg-white border-pink-200 hover:shadow-lg transition-shadow cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform ${getColorClasses(action.color)}`}>
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">{action.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{action.description}</p>
                  <p className="text-xs text-gray-500 mb-4">Available: {action.available}</p>
                  <Button 
                    size="sm"
                    className="bg-pink-500 hover:bg-pink-600 text-white"
                  >
                    {action.action}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Support Categories */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">
            Browse by Category
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <Card key={index} className="bg-white border-pink-200 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses(category.color)}`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-lg text-gray-800">{category.title}</CardTitle>
                        <CardDescription className="text-gray-600 text-sm">
                          {category.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {category.articles.map((article, articleIndex) => (
                        <li key={articleIndex}>
                          <button className="text-left text-sm text-gray-700 hover:text-pink-600 transition-colors">
                            {article}
                          </button>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      size="sm"
                      variant="outline"
                      className="w-full mt-4 border-pink-300 text-pink-600 hover:bg-pink-50"
                    >
                      View All Articles
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Contact Support */}
        <Card className="bg-white border-pink-200 max-w-4xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-800">Still Need Help?</CardTitle>
            <CardDescription>
              Our support team is here to assist you with any questions or issues.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Live Chat</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Get instant help from our support team
                </p>
                <Badge className="bg-green-100 text-green-700 mb-3">
                  Average response: 2 minutes
                </Badge>
                <Button 
                  className="w-full bg-pink-500 hover:bg-pink-600 text-white"
                  onClick={() => window.location.href = "/contact"}
                >
                  Start Chat
                </Button>
              </div>

              <div className="text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HelpCircle className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Help Articles</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Browse our comprehensive knowledge base
                </p>
                <Badge className="bg-blue-100 text-blue-700 mb-3">
                  100+ articles available
                </Badge>
                <Button 
                  variant="outline"
                  className="w-full border-pink-300 text-pink-600 hover:bg-pink-50"
                  onClick={() => window.location.href = "/faq"}
                >
                  Browse FAQ
                </Button>
              </div>

              <div className="text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Account Help</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Manage your account and settings
                </p>
                <Badge className="bg-purple-100 text-purple-700 mb-3">
                  Self-service options
                </Badge>
                <Button 
                  variant="outline"
                  className="w-full border-pink-300 text-pink-600 hover:bg-pink-50"
                  onClick={() => window.location.href = "/settings"}
                >
                  Account Settings
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}