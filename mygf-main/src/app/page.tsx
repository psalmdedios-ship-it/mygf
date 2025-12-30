"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Heart, Sparkles, Shield } from "lucide-react";

export default function HomePage() {
  const [showAgeVerification, setShowAgeVerification] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    // Check if user has already verified age
    const verified = localStorage.getItem("ageVerified");
    if (!verified) {
      setShowAgeVerification(true);
    } else {
      setIsVerified(true);
    }
  }, []);

  const handleAgeVerification = (isAdult: boolean) => {
    if (isAdult) {
      localStorage.setItem("ageVerified", "true");
      setIsVerified(true);
      setShowAgeVerification(false);
    } else {
      // Redirect away or show warning
      window.location.href = "https://www.google.com";
    }
  };

  if (!isVerified && showAgeVerification) {
    return (
      <Dialog open={showAgeVerification} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-md bg-white border-2 border-pink-200">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold text-pink-600">
              Age Verification Required
            </DialogTitle>
          </DialogHeader>
          <div className="text-center space-y-4 p-6">
            <div className="text-lg text-gray-700">
              This website contains adult content and is intended for users 18 years of age or older.
            </div>
            <div className="text-sm text-gray-600">
              By entering this site, you confirm that you are at least 18 years old and agree to our Terms of Service.
            </div>
            <div className="flex gap-4 justify-center pt-4">
              <Button 
                onClick={() => handleAgeVerification(true)}
                className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full"
              >
                I am 18 or older
              </Button>
              <Button 
                onClick={() => handleAgeVerification(false)}
                variant="outline"
                className="border-pink-300 text-pink-600 hover:bg-pink-50 px-8 py-3 rounded-full"
              >
                I am under 18
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-pink-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
              MYGF
            </span>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="/features" className="text-gray-700 hover:text-pink-600 transition-colors">Features</a>
            <a href="/subscription" className="text-gray-700 hover:text-pink-600 transition-colors">Pricing</a>
            <a href="/about" className="text-gray-700 hover:text-pink-600 transition-colors">About</a>
          </nav>
          <div className="flex space-x-3">
            <Button 
              variant="outline" 
              className="border-pink-300 text-pink-600 hover:bg-pink-50"
              onClick={() => window.location.href = "/auth/login"}
            >
              Login
            </Button>
            <Button 
              className="bg-pink-500 hover:bg-pink-600 text-white"
              onClick={() => window.location.href = "/auth/signup"}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-pink-600 to-pink-700 bg-clip-text text-transparent">
              Find Your Perfect AI Girlfriend
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Experience meaningful connections with AI companions designed just for you. 
              Chat, customize, and build relationships in a safe, private environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-4 text-lg rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
                onClick={() => window.location.href = "/auth/signup"}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Get Started Free
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-pink-300 text-pink-600 hover:bg-pink-50 px-8 py-4 text-lg rounded-full"
              >
                Watch Demo
              </Button>
            </div>
            
            {/* Hero Image Placeholder */}
            <div className="relative max-w-3xl mx-auto">
              <img 
                src="https://placehold.co/800x500?text=Beautiful+AI+Girlfriend+Characters+Preview+Gallery" 
                alt="Beautiful AI girlfriend characters in elegant poses showcasing the app's customization features"
                className="rounded-2xl shadow-2xl border-4 border-pink-200"
              />
              <div className="absolute -top-4 -right-4 bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold animate-pulse">
                18+ Only
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white/50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Why Choose <span className="text-pink-600">MYGF</span>?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-white shadow-lg border border-pink-100 hover:shadow-xl transition-shadow">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Personalized AI</h3>
              <p className="text-gray-600">
                Advanced AI technology creates unique personalities tailored to your preferences and desires.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-white shadow-lg border border-pink-100 hover:shadow-xl transition-shadow">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Custom Characters</h3>
              <p className="text-gray-600">
                Design your ideal companion with our advanced character creation tools and 3D customization.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-white shadow-lg border border-pink-100 hover:shadow-xl transition-shadow">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Private & Secure</h3>
              <p className="text-gray-600">
                Your conversations and data are completely private with enterprise-grade security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">
            Choose Your <span className="text-pink-600">Experience</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-pink-100">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Free</h3>
              <p className="text-4xl font-bold text-pink-600 mb-6">$0<span className="text-lg text-gray-500">/month</span></p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Basic chat features</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 1 AI girlfriend</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Limited customization</li>
              </ul>
              <Button className="w-full bg-gray-200 text-gray-700 hover:bg-gray-300">
                Get Started
              </Button>
            </div>
            <div className="bg-gradient-to-br from-pink-500 to-pink-600 p-8 rounded-2xl shadow-xl text-white relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-4">Premium</h3>
              <p className="text-4xl font-bold mb-6">$24.99<span className="text-lg opacity-80">/3 months</span></p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center"><span className="text-pink-200 mr-2">✓</span> Unlimited chats</li>
                <li className="flex items-center"><span className="text-pink-200 mr-2">✓</span> Multiple AI girlfriends</li>
                <li className="flex items-center"><span className="text-pink-200 mr-2">✓</span> Full customization</li>
                <li className="flex items-center"><span className="text-pink-200 mr-2">✓</span> Premium content access</li>
              </ul>
              <Button className="w-full bg-white text-pink-600 hover:bg-pink-50">
                Upgrade Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-6 w-6 text-pink-500" />
                <span className="text-xl font-bold">MYGF</span>
              </div>
              <p className="text-gray-400">
                Your perfect AI companion awaits. Safe, private, and personalized.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/features" className="hover:text-pink-400">Features</a></li>
                <li><a href="/subscription" className="hover:text-pink-400">Pricing</a></li>
                <li><a href="/faq" className="hover:text-pink-400">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/about" className="hover:text-pink-400">About</a></li>
                <li><a href="/contact" className="hover:text-pink-400">Contact</a></li>
                <li><a href="/support" className="hover:text-pink-400">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/terms" className="hover:text-pink-400">Terms of Service</a></li>
                <li><a href="/privacy" className="hover:text-pink-400">Privacy Policy</a></li>
                <li><a href="/cookies" className="hover:text-pink-400">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MYGF. All rights reserved. This site is for adults 18+ only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}