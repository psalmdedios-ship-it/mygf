"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Heart, Shield, AlertTriangle, Scale, FileText } from "lucide-react";

export default function TermsPage() {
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
            <h1 className="text-2xl font-bold text-gray-800">Terms of Service</h1>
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
            Terms of <span className="text-pink-600">Service</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Please read these terms carefully before using MYGF. By accessing our platform, 
            you agree to be bound by these terms and conditions.
          </p>
          <div className="mt-6 text-sm text-gray-500">
            Last updated: December 26, 2024 | Effective Date: December 26, 2024
          </div>
        </div>

        {/* Important Notice */}
        <Card className="bg-red-50 border-red-200 mb-8 max-w-4xl mx-auto">
          <CardContent className="p-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-6 w-6 text-red-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-red-800 mb-2">18+ Adult Content Warning</h3>
                <p className="text-red-700 text-sm">
                  MYGF is an adult-oriented platform intended exclusively for users 18 years of age or older. 
                  The service contains adult content and themes. By using this platform, you confirm that you 
                  are at least 18 years old and legally able to access adult content in your jurisdiction.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Section 1: Acceptance of Terms */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Scale className="h-5 w-5 text-pink-500" />
                <span>1. Acceptance of Terms</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                By accessing and using MYGF ("the Service"), you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to abide by the above, please do not 
                use this service.
              </p>
              <p className="text-gray-700">
                These Terms of Service ("Terms") govern your use of our website located at mygf.ai and our 
                mobile application (together or individually "Service") operated by MYGF Inc. ("us", "we", or "our").
              </p>
            </CardContent>
          </Card>

          {/* Section 2: Age Verification */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-pink-500" />
                <span>2. Age Verification and Eligibility</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                <strong>You must be at least 18 years old to use this service.</strong> By using MYGF, you represent 
                and warrant that:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>You are at least 18 years of age</li>
                <li>You have the legal capacity to enter into this agreement</li>
                <li>You are not prohibited from using this service under applicable law</li>
                <li>You understand this platform contains adult content and themes</li>
                <li>You consent to viewing and interacting with adult-oriented AI content</li>
              </ul>
              <p className="text-gray-700">
                We reserve the right to verify your age at any time and may suspend or terminate accounts 
                that cannot provide adequate age verification.
              </p>
            </CardContent>
          </Card>

          {/* Section 3: Service Description */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-pink-500" />
                <span>3. Service Description</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                MYGF provides an AI-powered platform for creating and interacting with virtual AI companions 
                ("AI Girlfriends"). The service includes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>AI character creation and customization tools</li>
                <li>Text-based conversations with AI companions</li>
                <li>AI-generated images and visual content</li>
                <li>Subscription-based premium features</li>
                <li>User account management and settings</li>
              </ul>
              <p className="text-gray-700">
                <strong>Important:</strong> All AI companions are fictional characters generated by artificial 
                intelligence. They do not represent real people, and all interactions are with AI systems, 
                not human beings.
              </p>
            </CardContent>
          </Card>

          {/* Section 4: User Conduct */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-pink-500" />
                <span>4. User Conduct and Prohibited Activities</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">You agree not to use the service to:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Violate any applicable laws or regulations</li>
                <li>Harass, abuse, or harm other users or our staff</li>
                <li>Attempt to hack, reverse engineer, or compromise our systems</li>
                <li>Share your account credentials with others</li>
                <li>Use the service for commercial purposes without authorization</li>
                <li>Create content that promotes illegal activities</li>
                <li>Attempt to extract or copy our AI models or proprietary technology</li>
                <li>Use automated systems to access the service (bots, scrapers, etc.)</li>
              </ul>
              <p className="text-gray-700">
                Violation of these terms may result in immediate account suspension or termination.
              </p>
            </CardContent>
          </Card>

          {/* Section 5: Privacy and Data */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-pink-500" />
                <span>5. Privacy and Data Protection</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect 
                your information. By using MYGF, you consent to our data practices as described in our Privacy Policy.
              </p>
              <p className="text-gray-700">
                <strong>Key Privacy Points:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Your conversations are private and encrypted</li>
                <li>We do not sell your personal data to third parties</li>
                <li>You can delete your account and data at any time</li>
                <li>We comply with GDPR, CCPA, and other privacy regulations</li>
                <li>Minimal data collection - only what's necessary for service operation</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 6: Subscriptions and Payments */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-pink-500" />
                <span>6. Subscriptions and Payments</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                MYGF offers both free and paid subscription plans. Premium features require a paid subscription.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800">Billing Terms:</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Subscriptions are billed in advance on a recurring basis</li>
                  <li>You can cancel your subscription at any time</li>
                  <li>Refunds are available within 7 days of initial purchase</li>
                  <li>No refunds for partial billing periods after the 7-day window</li>
                  <li>Price changes will be communicated 30 days in advance</li>
                  <li>Failed payments may result in service suspension</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Section 7: Intellectual Property */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-pink-500" />
                <span>7. Intellectual Property</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                The MYGF platform, including all content, features, and functionality, is owned by MYGF Inc. 
                and is protected by copyright, trademark, and other intellectual property laws.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800">Your Content:</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>You retain ownership of content you create (messages, character customizations)</li>
                  <li>You grant us a license to use your content to provide the service</li>
                  <li>AI-generated images are provided for your personal use</li>
                  <li>You may not redistribute or commercialize AI-generated content</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Section 8: Disclaimers */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-pink-500" />
                <span>8. Disclaimers and Limitations</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                <strong>AI Nature:</strong> All AI companions are artificial intelligence systems. They are not real people 
                and do not have genuine emotions, consciousness, or the ability to form real relationships.
              </p>
              <p className="text-gray-700">
                <strong>Service Availability:</strong> We strive for 99.9% uptime but cannot guarantee uninterrupted service. 
                Maintenance, updates, and technical issues may temporarily affect availability.
              </p>
              <p className="text-gray-700">
                <strong>Content Accuracy:</strong> AI-generated responses may not always be accurate, appropriate, or 
                reflect real-world facts. Use discretion when interpreting AI-generated content.
              </p>
              <p className="text-gray-700">
                <strong>Limitation of Liability:</strong> MYGF Inc. shall not be liable for any indirect, incidental, 
                special, consequential, or punitive damages resulting from your use of the service.
              </p>
            </CardContent>
          </Card>

          {/* Section 9: Termination */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-pink-500" />
                <span>9. Account Termination</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                We reserve the right to terminate or suspend your account immediately, without prior notice, 
                for conduct that we believe violates these Terms or is harmful to other users, us, or third parties.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800">Grounds for Termination:</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Violation of these Terms of Service</li>
                  <li>Fraudulent or illegal activity</li>
                  <li>Abuse of other users or staff</li>
                  <li>Attempting to compromise system security</li>
                  <li>Chargebacks or payment disputes</li>
                </ul>
              </div>
              <p className="text-gray-700">
                Upon termination, your right to use the service will cease immediately. You may request 
                data export within 30 days of termination.
              </p>
            </CardContent>
          </Card>

          {/* Section 10: Changes to Terms */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-pink-500" />
                <span>10. Changes to Terms</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                We reserve the right to modify these terms at any time. We will notify users of significant 
                changes via email and platform notifications. Continued use of the service after changes 
                constitutes acceptance of the new terms.
              </p>
              <p className="text-gray-700">
                <strong>Notification Process:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>30 days advance notice for material changes</li>
                <li>Email notification to all active users</li>
                <li>In-app notification upon next login</li>
                <li>Updated terms posted on our website</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 11: Governing Law */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Scale className="h-5 w-5 text-pink-500" />
                <span>11. Governing Law and Jurisdiction</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                These Terms shall be interpreted and governed by the laws of the State of California, United States, 
                without regard to its conflict of law provisions. Any disputes arising from these terms or your 
                use of the service shall be resolved in the courts of California.
              </p>
              <p className="text-gray-700">
                <strong>Dispute Resolution:</strong> We encourage users to contact us directly to resolve any 
                issues before pursuing legal action. Many concerns can be addressed through our support channels.
              </p>
            </CardContent>
          </Card>

          {/* Section 12: Contact Information */}
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-pink-500" />
                <span>12. Contact Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-pink-50 p-4 rounded-lg">
                <div className="space-y-2 text-sm">
                  <p><strong>Email:</strong> legal@mygf.ai</p>
                  <p><strong>Address:</strong> MYGF Inc., 123 Tech Street, San Francisco, CA 94105</p>
                  <p><strong>Support:</strong> support@mygf.ai</p>
                  <p><strong>Business:</strong> business@mygf.ai</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Acknowledgment */}
          <Card className="bg-gradient-to-r from-pink-500 to-pink-600 text-white border-none">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-bold mb-4">Acknowledgment</h3>
              <p className="text-pink-100 mb-6">
                By using MYGF, you acknowledge that you have read, understood, and agree to be bound by these 
                Terms of Service. You also acknowledge that you are at least 18 years old and legally able 
                to enter into this agreement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="secondary"
                  onClick={() => window.location.href = "/privacy"}
                  className="bg-white/20 hover:bg-white/30 text-white border-none"
                >
                  Read Privacy Policy
                </Button>
                <Button 
                  variant="secondary"
                  onClick={() => window.location.href = "/contact"}
                  className="bg-white/20 hover:bg-white/30 text-white border-none"
                >
                  Contact Legal Team
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}