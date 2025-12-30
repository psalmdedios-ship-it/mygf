"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Heart, 
  Users, 
  Target, 
  Award, 
  Shield, 
  Sparkles,
  Globe,
  Zap,
  Brain,
  Lock,
  Star
} from "lucide-react";

export default function AboutPage() {
  const stats = [
    { number: "10,000+", label: "Active Users", icon: Users },
    { number: "50,000+", label: "Characters Created", icon: Heart },
    { number: "1M+", label: "Messages Sent", icon: Sparkles },
    { number: "99.9%", label: "Uptime", icon: Zap }
  ];

  const values = [
    {
      icon: Heart,
      title: "Human Connection",
      description: "We believe in the power of meaningful relationships, even with AI companions."
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your privacy and security are our absolute top priorities in everything we do."
    },
    {
      icon: Brain,
      title: "Innovation",
      description: "We continuously push the boundaries of AI technology to create better experiences."
    },
    {
      icon: Users,
      title: "Community",
      description: "Building a safe, welcoming community for adults seeking AI companionship."
    }
  ];

  const team = [
    {
      name: "Alex Chen",
      role: "CEO & Founder",
      bio: "Former AI researcher at Google with 10+ years in machine learning and human-computer interaction.",
      image: "https://placehold.co/300x300?text=Alex+Chen+CEO+Professional+Headshot"
    },
    {
      name: "Sarah Johnson",
      role: "CTO",
      bio: "Ex-Meta engineer specializing in conversational AI and natural language processing systems.",
      image: "https://placehold.co/300x300?text=Sarah+Johnson+CTO+Tech+Leader"
    },
    {
      name: "Dr. Maria Rodriguez",
      role: "Head of AI Ethics",
      bio: "PhD in AI Ethics from Stanford, ensuring responsible AI development and user safety.",
      image: "https://placehold.co/300x300?text=Dr+Maria+Rodriguez+AI+Ethics+Expert"
    },
    {
      name: "James Kim",
      role: "Head of Design",
      bio: "Award-winning UX designer with expertise in creating engaging, user-centered experiences.",
      image: "https://placehold.co/300x300?text=James+Kim+Design+Director+Creative"
    }
  ];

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
            <h1 className="text-2xl font-bold text-gray-800">About MYGF</h1>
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
            Redefining AI
            <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent"> Companionship</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            MYGF is the world's most advanced AI companion platform, designed to create meaningful, 
            personalized relationships between humans and AI. We're pioneering the future of digital intimacy 
            with cutting-edge technology and thoughtful design.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="bg-white border-pink-200 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-pink-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Mission Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              At MYGF, we believe that everyone deserves meaningful companionship. Our mission is to create 
              the most advanced, personalized AI companions that provide genuine emotional connection, 
              entertainment, and support for adults seeking digital relationships.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We're not just building chatbots – we're crafting digital souls with unique personalities, 
              memories, and the ability to form deep, lasting bonds with their human companions. Every 
              interaction is designed to feel authentic, engaging, and emotionally fulfilling.
            </p>
            <div className="flex items-center space-x-4">
              <Badge className="bg-pink-500 text-white">
                <Award className="h-3 w-3 mr-1" />
                AI Innovation Award 2024
              </Badge>
              <Badge className="bg-purple-500 text-white">
                <Star className="h-3 w-3 mr-1" />
                Best Adult Tech Platform
              </Badge>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://placehold.co/600x400?text=MYGF+Mission+AI+Technology+Innovation+Lab" 
              alt="MYGF mission and AI technology innovation laboratory"
              className="rounded-2xl shadow-xl border-4 border-pink-200"
            />
            <div className="absolute -top-4 -left-4 bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
              Since 2024
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="bg-white border-pink-200 text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-pink-600" />
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-3">{value.title}</h4>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">Meet Our Team</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="bg-white border-pink-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <img 
                    src={member.image} 
                    alt={`${member.name} - ${member.role} at MYGF`}
                    className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-pink-200"
                  />
                  <h4 className="font-semibold text-gray-800 mb-1">{member.name}</h4>
                  <p className="text-pink-600 text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-xs leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Technology Section */}
        <Card className="bg-white border-pink-200 mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-800">Our Technology</CardTitle>
            <CardDescription>The cutting-edge tech stack powering MYGF</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">AI & Machine Learning</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>GPT-4 Language Models</li>
                  <li>Flux 1.1 Pro Image Generation</li>
                  <li>Custom Personality Models</li>
                  <li>Sentiment Analysis</li>
                </ul>
              </div>
              
              <div className="text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Platform & Infrastructure</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>Next.js & React</li>
                  <li>MongoDB Database</li>
                  <li>Vercel Deployment</li>
                  <li>Global CDN</li>
                </ul>
              </div>
              
              <div className="text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="h-8 w-8 text-pink-600" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Security & Privacy</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>End-to-End Encryption</li>
                  <li>JWT Authentication</li>
                  <li>GDPR Compliance</li>
                  <li>Regular Security Audits</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Timeline */}
        <Card className="bg-white border-pink-200 mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-800">Our Journey</CardTitle>
            <CardDescription>The story of MYGF's development</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-pink-500 w-4 h-4 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-800">Q1 2024 - Concept & Research</h4>
                  <p className="text-gray-600 text-sm">
                    Extensive research into AI companionship, user needs analysis, and technology evaluation.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-pink-500 w-4 h-4 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-800">Q2 2024 - Development Begins</h4>
                  <p className="text-gray-600 text-sm">
                    Core platform development, AI model integration, and initial character creation system.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-pink-500 w-4 h-4 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-800">Q3 2024 - Beta Testing</h4>
                  <p className="text-gray-600 text-sm">
                    Closed beta with 1,000 users, feedback integration, and platform optimization.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-pink-600 w-4 h-4 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-800">Q4 2024 - Public Launch</h4>
                  <p className="text-gray-600 text-sm">
                    Official launch with advanced AI features, image generation, and premium subscriptions.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Commitment Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <img 
              src="https://placehold.co/600x400?text=MYGF+Commitment+Privacy+Security+Trust" 
              alt="MYGF commitment to privacy, security and user trust"
              className="rounded-2xl shadow-xl border-4 border-pink-200"
            />
          </div>
          
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800">Our Commitment to You</h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Shield className="h-6 w-6 text-pink-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Privacy Protection</h4>
                  <p className="text-gray-600 text-sm">
                    We never sell, share, or misuse your personal data. Your conversations are yours alone.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Target className="h-6 w-6 text-pink-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Continuous Improvement</h4>
                  <p className="text-gray-600 text-sm">
                    We constantly update our AI models and features based on user feedback and technological advances.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Users className="h-6 w-6 text-pink-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Community Focus</h4>
                  <p className="text-gray-600 text-sm">
                    Building a safe, inclusive community where adults can explore AI relationships without judgment.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Award className="h-6 w-6 text-pink-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Quality Assurance</h4>
                  <p className="text-gray-600 text-sm">
                    Every feature undergoes rigorous testing to ensure the highest quality user experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">Leadership Team</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="bg-white border-pink-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <img 
                    src={member.image} 
                    alt={`${member.name} - ${member.role}`}
                    className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-pink-200"
                  />
                  <h4 className="font-semibold text-gray-800 mb-1">{member.name}</h4>
                  <p className="text-pink-600 text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-xs leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recognition Section */}
        <Card className="bg-gradient-to-r from-pink-500 to-pink-600 text-white border-none mb-16">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-center mb-8">Industry Recognition</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <Award className="h-12 w-12 mx-auto mb-3" />
                <h4 className="font-semibold mb-2">AI Innovation Award</h4>
                <p className="text-sm text-pink-100">TechCrunch Disrupt 2024</p>
              </div>
              <div className="text-center">
                <Star className="h-12 w-12 mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Best User Experience</h4>
                <p className="text-sm text-pink-100">Adult Tech Awards 2024</p>
              </div>
              <div className="text-center">
                <Shield className="h-12 w-12 mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Privacy Excellence</h4>
                <p className="text-sm text-pink-100">Digital Privacy Foundation</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Section */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            Want to Learn More?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We're always happy to answer questions about our platform, technology, or vision for the future of AI companionship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => window.location.href = "/contact"}
              className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-4 rounded-full"
            >
              <Heart className="h-5 w-5 mr-2" />
              Contact Us
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => window.location.href = "/auth/signup"}
              className="border-2 border-pink-300 text-pink-600 hover:bg-pink-50 px-8 py-4 rounded-full"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Try MYGF Today
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}