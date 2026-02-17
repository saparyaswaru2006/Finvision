import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import {
  featuresData,
  howItWorksData,
} from "@/data/landing";
import HeroSection from "@/components/hero";
import Link from "next/link";

const LandingPage = () => {
  return (
   <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">


      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">

            Everything you need to manage your finances
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresData.map((feature, index) => (
              <Card className="p-6 bg-white dark:bg-gray-800 transition-colors duration-300" key={index}>

                <CardContent className="space-y-4 pt-4">
                  {feature.icon}
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300
">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-blue-50 dark:bg-gray-800
">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {howItWorksData.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">

                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-300
">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


        

         {/* Why Finvision Section */}
<section className="py-24 bg-gray-900">
  <div className="container mx-auto px-4">
    <h2 className="text-4xl font-bold text-center text-white mb-4">
      Why Finvision?
    </h2>

    <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
      Built for clarity. Designed for growth. Experience smarter financial
      management powered by AI and simplicity.
    </p>

    <div className="grid md:grid-cols-4 gap-8">
      {[
        {
          icon: "🤖",
          title: "AI-Powered Insights",
          desc: "Get intelligent recommendations to improve spending habits and grow savings effortlessly.",
        },
        {
          icon: "🔐",
          title: "Bank-Level Security",
          desc: "Your data is encrypted and protected with industry-standard security protocols.",
        },
        {
          icon: "📊",
          title: "Smart Budget Planning",
          desc: "Create personalized budgets with easy-to-understand analytics.",
        },
        {
          icon: "⚡",
          title: "Real-Time Tracking",
          desc: "Monitor expenses and income instantly with powerful dashboards.",
        },
      ].map((feature, index) => (
        <div
          key={index}
          className="p-8 rounded-2xl bg-gray-800 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300 text-center"
        >
          <div className="text-5xl mb-4">{feature.icon}</div>
          <h3 className="text-xl font-semibold text-white mb-2">
            {feature.title}
          </h3>
          <p className="text-gray-300">{feature.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>

               
 
      
    
              

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">


            Ready to Take Control of Your Finances?
          </h2>
          
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
