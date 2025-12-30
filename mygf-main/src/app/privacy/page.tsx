"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, Shield, Lock, Eye, Database, Globe, AlertTriangle } from "lucide-react";

export default function PrivacyPage() {
  const dataTypes = [
    {
      type: "Account Information",
      description: "Username, email, age verification, subscription status",
      purpose: "Account management and service provision",
      retention: "Until account deletion"
    },
    {
      type: "Conversation Data",
      description: "Messages with AI companions, conversation history",
      purpose: "Providing AI responses and improving user experience",
      retention: "Until user deletion or 2 years of inactivity"
    },
    {
      type: "Character Data",
      description: "Custom characters, preferences, appearance settings",
      purpose: "Character creation and personalization",
      retention: "Until character deletion"
    },
    {
      type: "Usage Analytics",
      description: "Feature usage, session duration, performance metrics",
      purpose: "Service improvement and optimization",
      retention: "12 months (anonymized)"
    },
    {
      type: "Payment Information",
      description: "Billing details, transaction history (via Stripe)",
      purpose: "Payment processing and subscription management",
      retention: "7 years (legal requirement)"
    }
  ];

  const rights = [
    {
      right: "Access Your Data",
      description: "Request a copy of all personal data we have about you",
      action: "Download from Settings or contact support"
    },
    {
      right: "Correct Your Data",
      description: "Update or correct any inaccurate personal information",
      action: "Edit in Settings or contact support"
    },
    {
      right: "Delete Your Data",
      description: "Request complete deletion of your account and all associated data",
      action: "Use account deletion in Settings"
    },
    {
      right: "Data Portability",
      description: "Export your data in a machine-readable format",
      action: "Download from Settings"
    },
    {
      right: "Opt-out of Marketing",
      description: "Unsubscribe from promotional communications",
      action: "Manage in notification settings"
    },
    {
      right: "Restrict Processing",
      description: "Limit how we process your personal data",
      action: "Contact support with specific requests"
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
            <h1 className="text-2xl font-bold text-gray-800">Privacy Policy</h1>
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
            Privacy <span className="text-pink-600">Policy</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your privacy is our priority. This policy explains how we collect, use, and protect 
            your personal information when you use MYGF.
          </p>
          <div className="mt-6 text-sm text-gray-500">
            Last updated: December 26, 2024 | Effective Date: December 26, 2024
          </div>
        </div>

        {/* Privacy Commitment */}
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-none mb-8 max-w-4xl mx-auto">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Shield className="h-12 w-12 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold mb-2">Our Privacy Commitment</h3>
                <p className="text-green-100">
                  We never sell your personal data. Your conversations are private and encrypted. 
                  You have complete control over your information and can delete it at any time.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Section 1: Information We Collect */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="h-5 w-5 text-pink-500" />
                <span>1. Information We Collect</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {dataTypes.map((data, index) => (
                  <div key={index} className="border-l-4 border-pink-200 pl-4">
                    <h4 className="font-semibold text-gray-800 mb-2">{data.type}</h4>
                    <p className="text-gray-600 text-sm mb-2">{data.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-blue-200 text-blue-600 text-xs">
                        Purpose: {data.purpose}
                      </Badge>
                      <Badge variant="outline" className="border-purple-200 text-purple-600 text-xs">
                        Retention: {data.retention}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Section 2: How We Use Your Information */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5 text-pink-500" />
                <span>2. How We Use Your Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">We use your information to:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Provide the Service:</strong> Enable AI conversations, character creation, and platform features</li>
                <li><strong>Personalization:</strong> Customize AI responses and improve user experience</li>
                <li><strong>Account Management:</strong> Manage subscriptions, billing, and user preferences</li>
                <li><strong>Security:</strong> Protect against fraud, abuse, and unauthorized access</li>
                <li><strong>Communication:</strong> Send important updates, support responses, and service notifications</li>
                <li><strong>Improvement:</strong> Analyze usage patterns to enhance our AI models and features</li>
                <li><strong>Legal Compliance:</strong> Meet legal obligations and respond to lawful requests</li>
              </ul>
              <div className="bg-pink-50 p-4 rounded-lg mt-4">
                <p className="text-pink-800 text-sm">
                  <strong>Important:</strong> We never use your personal conversations to train AI models for other users. 
                  Your intimate conversations remain private and are only used to improve your personal AI companion's responses.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Information Sharing */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-pink-500" />
                <span>3. Information Sharing and Disclosure</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                <strong>We do not sell, rent, or trade your personal information to third parties.</strong> 
                We may share information only in these limited circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Service Providers:</strong> Trusted partners who help us operate the platform (hosting, payments, analytics)</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or government request</li>
                <li><strong>Safety:</strong> To protect the rights, property, or safety of MYGF, our users, or others</li>
                <li><strong>Business Transfer:</strong> In the event of a merger, acquisition, or sale of assets</li>
                <li><strong>Consent:</strong> When you explicitly consent to sharing specific information</li>
              </ul>
              <div className="bg-green-50 p-4 rounded-lg mt-4">
                <p className="text-green-800 text-sm">
                  <strong>Third-Party Services:</strong> We use Stripe for payments, which has its own privacy policy. 
                  AI processing may use OpenAI services under strict data protection agreements.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Data Security */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lock className="h-5 w-5 text-pink-500" />
                <span>4. Data Security</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                We implement industry-standard security measures to protect your personal information:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Technical Safeguards</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 text-sm">
                    <li>AES-256 encryption for data at rest</li>
                    <li>TLS 1.3 encryption for data in transit</li>
                    <li>Secure authentication with JWT tokens</li>
                    <li>Regular security audits and penetration testing</li>
                    <li>Automated threat detection and monitoring</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Operational Safeguards</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 text-sm">
                    <li>Limited employee access to user data</li>
                    <li>Background checks for all staff</li>
                    <li>Regular security training programs</li>
                    <li>Incident response procedures</li>
                    <li>Data backup and recovery systems</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 5: Your Rights */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-pink-500" />
                <span>5. Your Privacy Rights</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-6">
                You have the following rights regarding your personal data:
              </p>
              <div className="space-y-4">
                {rights.map((right, index) => (
                  <div key={index} className="border border-pink-100 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">{right.right}</h4>
                    <p className="text-gray-600 text-sm mb-2">{right.description}</p>
                    <Badge variant="outline" className="border-pink-200 text-pink-600 text-xs">
                      {right.action}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Section 6: Cookies and Tracking */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5 text-pink-500" />
                <span>6. Cookies and Tracking</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                We use cookies and similar technologies to enhance your experience:
              </p>
              <div className="space-y-4">
                <div className="border-l-4 border-green-400 pl-4">
                  <h4 className="font-semibold text-gray-800">Essential Cookies</h4>
                  <p className="text-gray-600 text-sm">Required for basic functionality (authentication, security)</p>
                  <Badge className="bg-green-100 text-green-700 text-xs mt-1">Always Active</Badge>
                </div>
                <div className="border-l-4 border-blue-400 pl-4">
                  <h4 className="font-semibold text-gray-800">Functional Cookies</h4>
                  <p className="text-gray-600 text-sm">Remember your preferences and settings</p>
                  <Badge className="bg-blue-100 text-blue-700 text-xs mt-1">Optional</Badge>
                </div>
                <div className="border-l-4 border-purple-400 pl-4">
                  <h4 className="font-semibold text-gray-800">Analytics Cookies</h4>
                  <p className="text-gray-600 text-sm">Help us understand how you use the platform</p>
                  <Badge className="bg-purple-100 text-purple-700 text-xs mt-1">Optional</Badge>
                </div>
              </div>
              <p className="text-gray-700 text-sm">
                You can manage cookie preferences in your browser settings or through our cookie consent banner.
              </p>
            </CardContent>
          </Card>

          {/* Section 7: International Users */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-pink-500" />
                <span>7. International Data Transfers</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                MYGF is based in the United States. If you are accessing our service from outside the US, 
                please be aware that your information may be transferred to, stored, and processed in the US.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">International Protections</h4>
                <ul className="list-disc list-inside space-y-1 text-blue-700 text-sm">
                  <li>We comply with GDPR for EU users</li>
                  <li>CCPA compliance for California residents</li>
                  <li>Standard Contractual Clauses for data transfers</li>
                  <li>Adequate level of protection maintained</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Section 8: Children's Privacy */}
          <Card className="bg-red-50 border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-red-700">
                <AlertTriangle className="h-5 w-5" />
                <span>8. Children's Privacy (COPPA Compliance)</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-red-700">
                <strong>MYGF is not intended for children under 18.</strong> We do not knowingly collect personal 
                information from children under 18. If we discover that a child under 18 has provided us with 
                personal information, we will immediately delete such information.
              </p>
              <p className="text-red-700">
                If you are a parent or guardian and believe your child has provided us with personal information, 
                please contact us immediately at privacy@mygf.ai.
              </p>
            </CardContent>
          </Card>

          {/* Section 9: Changes to Privacy Policy */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-pink-500" />
                <span>9. Changes to This Privacy Policy</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Sending an email notification to your registered email address</li>
                <li>Posting a notice on our website and in the application</li>
                <li>Requiring acknowledgment of new terms upon next login</li>
              </ul>
              <p className="text-gray-700">
                Changes become effective 30 days after notification, except for changes required by law, 
                which may take effect immediately.
              </p>
            </CardContent>
          </Card>

          {/* Section 10: Contact Information */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-pink-500" />
                <span>10. Contact Us About Privacy</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-pink-50 p-4 rounded-lg">
                <div className="space-y-2 text-sm">
                  <p><strong>Privacy Officer:</strong> privacy@mygf.ai</p>
                  <p><strong>Data Protection:</strong> dpo@mygf.ai</p>
                  <p><strong>General Support:</strong> support@mygf.ai</p>
                  <p><strong>Mailing Address:</strong> MYGF Inc., Privacy Department, 123 Tech Street, San Francisco, CA 94105</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm">
                For EU users: You also have the right to lodge a complaint with your local data protection authority.
              </p>
            </CardContent>
          </Card>

          {/* Privacy Tools */}
          <Card className="bg-gradient-to-r from-pink-500 to-pink-600 text-white border-none">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-bold mb-4">Manage Your Privacy</h3>
              <p className="text-pink-100 mb-6">
                Take control of your data with our privacy management tools.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="secondary"
                  onClick={() => window.location.href = "/settings"}
                  className="bg-white/20 hover:bg-white/30 text-white border-none"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Privacy Settings
                </Button>
                <Button 
                  variant="secondary"
                  onClick={() => window.location.href = "/contact"}
                  className="bg-white/20 hover:bg-white/30 text-white border-none"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Contact Privacy Team
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}