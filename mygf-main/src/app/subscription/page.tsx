"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Crown, 
  Check, 
  Heart, 
  MessageCircle, 
  Image as ImageIcon,
  Sparkles,
  Users,
  Shield,
  ArrowLeft
} from "lucide-react";

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  originalPrice?: number;
  features: string[];
  popular?: boolean;
  color: string;
}

export default function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState<string>("premium");
  const [isProcessing, setIsProcessing] = useState(false);

  const plans: PricingPlan[] = [
    {
      id: "free",
      name: "Free",
      price: 0,
      period: "forever",
      features: [
        "1 AI girlfriend",
        "Basic chat features",
        "Limited customization",
        "5 messages per day",
        "Standard responses"
      ],
      color: "gray"
    },
    {
      id: "premium",
      name: "Premium",
      price: 24.99,
      period: "3 months",
      originalPrice: 39.99,
      features: [
        "Unlimited AI girlfriends",
        "Unlimited messaging",
        "Advanced customization",
        "Premium content access",
        "Image requests",
        "Priority support",
        "Memory & personality",
        "Voice messages"
      ],
      popular: true,
      color: "pink"
    },
    {
      id: "yearly",
      name: "Yearly Premium",
      price: 99.99,
      period: "year",
      originalPrice: 199.99,
      features: [
        "Everything in Premium",
        "50% savings",
        "Exclusive characters",
        "Early access features",
        "VIP support",
        "Custom character creation",
        "Advanced AI models",
        "Video calls (coming soon)"
      ],
      color: "purple"
    }
  ];

  const handleSubscribe = async (planId: string) => {
    setIsProcessing(true);
    setSelectedPlan(planId);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      if (planId === "free") {
        alert("You're already on the free plan!");
        return;
      }
      
      // In a real app, this would integrate with Stripe
      alert(`Successfully subscribed to ${plans.find(p => p.id === planId)?.name}!`);
      window.location.href = "/dashboard";
    }, 2000);
  };

  const getButtonColor = (plan: PricingPlan) => {
    switch (plan.color) {
      case "pink":
        return "bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700";
      case "purple":
        return "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700";
      default:
        return "bg-gray-500 hover:bg-gray-600";
    }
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
            <h1 className="text-2xl font-bold text-gray-800">Choose Your Plan</h1>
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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Unlock Your Perfect
            <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent"> AI Experience</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the plan that's right for you and start building meaningful connections with AI companions.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {plans.map((plan) => (
            <Card 
              key={plan.id} 
              className={`relative bg-white border-2 transition-all duration-300 hover:shadow-xl ${
                plan.popular 
                  ? "border-pink-400 shadow-lg scale-105" 
                  : "border-pink-200 hover:border-pink-300"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-1">
                    <Crown className="h-3 w-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold text-gray-800">{plan.name}</CardTitle>
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-4xl font-bold text-gray-800">${plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                  {plan.originalPrice && (
                    <div className="flex items-center justify-center space-x-2">
                      <span className="text-lg text-gray-400 line-through">${plan.originalPrice}</span>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        Save {Math.round((1 - plan.price / plan.originalPrice) * 100)}%
                      </Badge>
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={isProcessing && selectedPlan === plan.id}
                  className={`w-full py-3 text-white font-semibold rounded-full transition-all duration-200 ${
                    plan.id === "free" 
                      ? "bg-gray-500 hover:bg-gray-600" 
                      : getButtonColor(plan)
                  }`}
                >
                  {isProcessing && selectedPlan === plan.id ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </div>
                  ) : (
                    plan.id === "free" ? "Current Plan" : "Subscribe Now"
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Showcase */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
            What Makes MYGF Special?
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-pink-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Smart Conversations</h4>
              <p className="text-sm text-gray-600">Advanced AI that remembers and learns from your chats</p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="h-8 w-8 text-pink-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Visual Content</h4>
              <p className="text-sm text-gray-600">Request and receive personalized images from your AI girlfriend</p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-pink-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Multiple Characters</h4>
              <p className="text-sm text-gray-600">Create and chat with multiple unique AI personalities</p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-pink-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Privacy First</h4>
              <p className="text-sm text-gray-600">Your conversations are completely private and secure</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Frequently Asked Questions
          </h3>
          <div className="space-y-6">
            <Card className="bg-white border-pink-200">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-800 mb-2">Can I cancel anytime?</h4>
                <p className="text-gray-600">Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.</p>
              </CardContent>
            </Card>
            <Card className="bg-white border-pink-200">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-800 mb-2">Is my data secure?</h4>
                <p className="text-gray-600">Absolutely. We use enterprise-grade encryption and never share your personal conversations or data with third parties.</p>
              </CardContent>
            </Card>
            <Card className="bg-white border-pink-200">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-800 mb-2">What payment methods do you accept?</h4>
                <p className="text-gray-600">We accept all major credit cards (Visa, Mastercard, American Express) and PayPal through our secure payment processor.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Join thousands of users who have found their perfect AI companion
          </p>
          <Button 
            onClick={() => handleSubscribe("premium")}
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-4 text-lg rounded-full shadow-lg"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            Start Your Premium Experience
          </Button>
        </div>
      </div>
    </div>
  );
}