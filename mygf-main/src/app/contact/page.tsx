"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Heart, 
  Mail, 
  MessageCircle, 
  Phone, 
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  Bug,
  Star,
  Shield
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "general",
    message: "",
    priority: "normal"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = [
    { value: "general", label: "General Inquiry", icon: HelpCircle },
    { value: "technical", label: "Technical Support", icon: Bug },
    { value: "billing", label: "Billing & Payments", icon: Star },
    { value: "privacy", label: "Privacy & Security", icon: Shield },
    { value: "feedback", label: "Feedback & Suggestions", icon: MessageCircle },
    { value: "partnership", label: "Business Partnership", icon: Mail }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full bg-white border-pink-200 shadow-xl">
          <CardContent className="p-8 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Message Sent Successfully!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for contacting us. We've received your message and will respond within 24 hours.
            </p>
            <div className="space-y-3">
              <Button 
                onClick={() => setIsSubmitted(false)}
                variant="outline"
                className="w-full border-pink-300 text-pink-600 hover:bg-pink-50"
              >
                Send Another Message
              </Button>
              <Button 
                onClick={() => window.location.href = "/dashboard"}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white"
              >
                Return to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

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
            <h1 className="text-2xl font-bold text-gray-800">Contact Us</h1>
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
            Get in <span className="text-pink-600">Touch</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're here to help! Whether you have questions, feedback, or need support, 
            our team is ready to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="bg-white border-pink-200">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-800">Send us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Your full name"
                        className="border-pink-200 focus:border-pink-400"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="your.email@example.com"
                        className="border-pink-200 focus:border-pink-400"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                      placeholder="Brief description of your inquiry"
                      className="border-pink-200 focus:border-pink-400"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Category</Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                        <SelectTrigger className="border-pink-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.value} value={category.value}>
                              {category.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Priority</Label>
                      <Select value={formData.priority} onValueChange={(value) => handleInputChange("priority", value)}>
                        <SelectTrigger className="border-pink-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low - General inquiry</SelectItem>
                          <SelectItem value="normal">Normal - Standard support</SelectItem>
                          <SelectItem value="high">High - Urgent issue</SelectItem>
                          <SelectItem value="critical">Critical - Account/billing issue</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Please describe your question or issue in detail..."
                      className="border-pink-200 focus:border-pink-400 min-h-32"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white py-3"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending Message...</span>
                      </div>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Details */}
            <Card className="bg-white border-pink-200">
              <CardHeader>
                <CardTitle className="text-xl text-gray-800">Contact Information</CardTitle>
                <CardDescription>Multiple ways to reach our team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-pink-100 w-10 h-10 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-pink-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Email Support</p>
                    <p className="text-sm text-gray-600">support@mygf.ai</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="bg-pink-100 w-10 h-10 rounded-lg flex items-center justify-center">
                    <MessageCircle className="h-5 w-5 text-pink-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Live Chat</p>
                    <p className="text-sm text-gray-600">Available 9 AM - 6 PM PST</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="bg-pink-100 w-10 h-10 rounded-lg flex items-center justify-center">
                    <Phone className="h-5 w-5 text-pink-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Phone Support</p>
                    <p className="text-sm text-gray-600">Premium users only</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Response Times */}
            <Card className="bg-white border-pink-200">
              <CardHeader>
                <CardTitle className="text-xl text-gray-800">Response Times</CardTitle>
                <CardDescription>Expected response times by plan</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Free Users</span>
                  <Badge variant="outline" className="border-gray-300">48 hours</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Premium Users</span>
                  <Badge className="bg-pink-500 text-white">24 hours</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Yearly Subscribers</span>
                  <Badge className="bg-purple-500 text-white">12 hours</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Critical Issues</span>
                  <Badge className="bg-red-500 text-white">4 hours</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Office Hours */}
            <Card className="bg-white border-pink-200">
              <CardHeader>
                <CardTitle className="text-xl text-gray-800">Office Hours</CardTitle>
                <CardDescription>When our team is available</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Clock className="h-4 w-4 text-pink-500" />
                  <div>
                    <p className="font-medium text-gray-800">Live Chat</p>
                    <p className="text-sm text-gray-600">Monday - Friday, 9 AM - 6 PM PST</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-pink-500" />
                  <div>
                    <p className="font-medium text-gray-800">Email Support</p>
                    <p className="text-sm text-gray-600">24/7 - We respond within SLA times</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <AlertCircle className="h-4 w-4 text-pink-500" />
                  <div>
                    <p className="font-medium text-gray-800">Emergency Support</p>
                    <p className="text-sm text-gray-600">Critical issues handled immediately</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gradient-to-r from-pink-500 to-pink-600 text-white border-none">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button 
                    variant="secondary"
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-none"
                    onClick={() => window.location.href = "/faq"}
                  >
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Check FAQ First
                  </Button>
                  <Button 
                    variant="secondary"
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-none"
                    onClick={() => window.location.href = "/support"}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Help Center
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Contact Methods */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">
            Other Ways to Connect
          </h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="bg-white border-pink-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Community Forum</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Join discussions with other MYGF users and get community support.
                </p>
                <Button 
                  variant="outline"
                  className="border-pink-300 text-pink-600 hover:bg-pink-50"
                >
                  Visit Forum
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white border-pink-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Feature Requests</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Suggest new features and vote on upcoming improvements.
                </p>
                <Button 
                  variant="outline"
                  className="border-pink-300 text-pink-600 hover:bg-pink-50"
                >
                  Submit Ideas
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white border-pink-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bug className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Bug Reports</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Report technical issues and help us improve the platform.
                </p>
                <Button 
                  variant="outline"
                  className="border-pink-300 text-pink-600 hover:bg-pink-50"
                >
                  Report Bug
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Business Contact */}
        <Card className="bg-white border-pink-200 mt-16 max-w-4xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-800">Business Inquiries</CardTitle>
            <CardDescription>
              Interested in partnerships, press, or business opportunities?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-800">Press & Media</h4>
                <p className="text-gray-600 text-sm">
                  For press inquiries, interviews, and media requests, please contact our media relations team.
                </p>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-pink-500" />
                  <span className="text-sm text-gray-700">press@mygf.ai</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-800">Partnerships</h4>
                <p className="text-gray-600 text-sm">
                  Interested in partnering with MYGF? We're open to strategic partnerships and collaborations.
                </p>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-pink-500" />
                  <span className="text-sm text-gray-700">partnerships@mygf.ai</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}