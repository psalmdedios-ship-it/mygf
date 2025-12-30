"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Heart, Cookie, Shield, BarChart, Settings, CheckCircle } from "lucide-react";

export default function CookiePage() {
  const [cookieSettings, setCookieSettings] = useState({
    essential: true, // Always required
    functional: true,
    analytics: false,
    marketing: false
  });

  const [isUpdating, setIsUpdating] = useState(false);

  const cookieTypes = [
    {
      id: "essential",
      name: "Essential Cookies",
      description: "Required for basic website functionality and security",
      icon: Shield,
      required: true,
      examples: [
        "Authentication tokens",
        "Security preferences", 
        "Session management",
        "Age verification status"
      ],
      retention: "Session or until logout"
    },
    {
      id: "functional",
      name: "Functional Cookies",
      description: "Remember your preferences and enhance your experience",
      icon: Settings,
      required: false,
      examples: [
        "Language preferences",
        "Theme settings (light/dark)",
        "Character display preferences",
        "Notification settings"
      ],
      retention: "1 year"
    },
    {
      id: "analytics",
      name: "Analytics Cookies",
      description: "Help us understand how you use our platform to improve it",
      icon: BarChart,
      required: false,
      examples: [
        "Page views and navigation",
        "Feature usage statistics",
        "Performance metrics",
        "Error tracking"
      ],
      retention: "2 years"
    },
    {
      id: "marketing",
      name: "Marketing Cookies",
      description: "Personalize marketing content and measure campaign effectiveness",
      icon: Cookie,
      required: false,
      examples: [
        "Ad personalization",
        "Campaign tracking",
        "Social media integration",
        "Referral tracking"
      ],
      retention: "1 year"
    }
  ];

  const handleCookieToggle = (cookieId: string, enabled: boolean) => {
    setCookieSettings(prev => ({
      ...prev,
      [cookieId]: enabled
    }));
  };

  const handleSaveSettings = () => {
    setIsUpdating(true);
    
    // Save cookie preferences to localStorage
    localStorage.setItem('cookiePreferences', JSON.stringify(cookieSettings));
    
    setTimeout(() => {
      setIsUpdating(false);
      alert('Cookie preferences saved successfully!');
    }, 1000);
  };

  const acceptAllCookies = () => {
    setCookieSettings({
      essential: true,
      functional: true,
      analytics: true,
      marketing: true
    });
  };

  const rejectOptionalCookies = () => {
    setCookieSettings({
      essential: true,
      functional: false,
      analytics: false,
      marketing: false
    });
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
            <h1 className="text-2xl font-bold text-gray-800">Cookie Policy</h1>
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
            Cookie <span className="text-pink-600">Policy</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn about how we use cookies and similar technologies to enhance your MYGF experience, 
            and manage your cookie preferences.
          </p>
          <div className="mt-6 text-sm text-gray-500">
            Last updated: December 26, 2024
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white border-pink-200 mb-8 max-w-4xl mx-auto">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Cookie Preferences</h3>
                <p className="text-gray-600 text-sm">Manage your cookie settings quickly</p>
              </div>
              <div className="flex space-x-3">
                <Button 
                  onClick={acceptAllCookies}
                  className="bg-pink-500 hover:bg-pink-600 text-white"
                >
                  Accept All
                </Button>
                <Button 
                  onClick={rejectOptionalCookies}
                  variant="outline"
                  className="border-pink-300 text-pink-600 hover:bg-pink-50"
                >
                  Reject Optional
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* What Are Cookies */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Cookie className="h-5 w-5 text-pink-500" />
                <span>What Are Cookies?</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Cookies are small text files that are stored on your device when you visit our website. 
                They help us provide you with a better experience by remembering your preferences and 
                understanding how you use our platform.
              </p>
              <p className="text-gray-700">
                We also use similar technologies like local storage, session storage, and web beacons 
                to enhance functionality and gather insights about our service usage.
              </p>
            </CardContent>
          </Card>

          {/* Cookie Types and Management */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800 text-center">
              Cookie Types and Your Choices
            </h3>
            
            {cookieTypes.map((cookie, index) => {
              const IconComponent = cookie.icon;
              const isEnabled = cookieSettings[cookie.id as keyof typeof cookieSettings];
              
              return (
                <Card key={index} className="bg-white border-pink-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="bg-pink-100 w-12 h-12 rounded-lg flex items-center justify-center">
                          <IconComponent className="h-6 w-6 text-pink-600" />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-gray-800">{cookie.name}</CardTitle>
                          <p className="text-gray-600 text-sm">{cookie.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        {cookie.required ? (
                          <Badge className="bg-green-100 text-green-700">Required</Badge>
                        ) : (
                          <Switch
                            checked={isEnabled}
                            onCheckedChange={(checked) => handleCookieToggle(cookie.id, checked)}
                            disabled={cookie.required}
                          />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Examples:</h4>
                        <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                          {cookie.examples.map((example, exampleIndex) => (
                            <li key={exampleIndex}>{example}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Retention Period:</h4>
                        <p className="text-gray-600 text-sm">{cookie.retention}</p>
                        
                        <h4 className="font-semibold text-gray-800 mb-2 mt-4">Status:</h4>
                        <Badge 
                          className={isEnabled ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}
                        >
                          {isEnabled ? "Enabled" : "Disabled"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Save Settings */}
          <Card className="bg-white border-pink-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Save Your Preferences</h3>
                  <p className="text-gray-600 text-sm">
                    Your cookie preferences will be saved and applied across all your sessions.
                  </p>
                </div>
                <Button
                  onClick={handleSaveSettings}
                  disabled={isUpdating}
                  className="bg-pink-500 hover:bg-pink-600 text-white"
                >
                  {isUpdating ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Saving...</span>
                    </div>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Save Preferences
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Browser Settings */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="h-5 w-5 text-pink-500" />
                <span>Browser Cookie Settings</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                You can also manage cookies through your browser settings. Here's how to access 
                cookie settings in popular browsers:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Desktop Browsers</h4>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• <strong>Chrome:</strong> Settings → Privacy and Security → Cookies</li>
                    <li>• <strong>Firefox:</strong> Settings → Privacy & Security → Cookies</li>
                    <li>• <strong>Safari:</strong> Preferences → Privacy → Cookies</li>
                    <li>• <strong>Edge:</strong> Settings → Cookies and Site Permissions</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Mobile Browsers</h4>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• <strong>Chrome Mobile:</strong> Menu → Settings → Site Settings</li>
                    <li>• <strong>Safari iOS:</strong> Settings → Safari → Privacy</li>
                    <li>• <strong>Firefox Mobile:</strong> Menu → Settings → Data Management</li>
                    <li>• <strong>Samsung Internet:</strong> Menu → Settings → Sites and Downloads</li>
                  </ul>
                </div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-yellow-800 text-sm">
                  <strong>Note:</strong> Disabling essential cookies may affect the functionality of MYGF. 
                  Some features may not work properly without these cookies.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Third-Party Cookies */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-pink-500" />
                <span>Third-Party Services</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                We use trusted third-party services that may set their own cookies:
              </p>
              <div className="space-y-4">
                <div className="border border-pink-100 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Stripe (Payment Processing)</h4>
                  <p className="text-gray-600 text-sm mb-2">
                    Handles secure payment processing and fraud prevention
                  </p>
                  <Badge variant="outline" className="border-blue-200 text-blue-600 text-xs">
                    Essential for payments
                  </Badge>
                </div>
                
                <div className="border border-pink-100 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Google Analytics (Optional)</h4>
                  <p className="text-gray-600 text-sm mb-2">
                    Provides website usage analytics and performance insights
                  </p>
                  <Badge variant="outline" className="border-purple-200 text-purple-600 text-xs">
                    Can be disabled
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="bg-gradient-to-r from-pink-500 to-pink-600 text-white border-none">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-bold mb-4">Questions About Cookies?</h3>
              <p className="text-pink-100 mb-6">
                If you have any questions about our use of cookies or this Cookie Policy, 
                we're here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="secondary"
                  onClick={() => window.location.href = "/contact"}
                  className="bg-white/20 hover:bg-white/30 text-white border-none"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Contact Support
                </Button>
                <Button 
                  variant="secondary"
                  onClick={() => window.location.href = "/privacy"}
                  className="bg-white/20 hover:bg-white/30 text-white border-none"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Privacy Policy
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}