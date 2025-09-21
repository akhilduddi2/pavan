import React from "react";
import { Link } from "react-router-dom";
import { Shield, Zap, Search, Globe, ChevronRight, Upload, Brain, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

const Home = () => {
  const advantages = [
    {
      icon: <Shield className="h-8 w-8 text-slate-700 dark:text-slate-300" />,
      title: "Multi-Type Detection",
      description: "Detects multiple types of forgery including copy-move and splicing techniques"
    },
    {
      icon: <Zap className="h-8 w-8 text-slate-700 dark:text-slate-300" />,
      title: "High Accuracy",
      description: "Achieves approximately 96% accuracy in image authenticity detection"
    },
    {
      icon: <Search className="h-8 w-8 text-slate-700 dark:text-slate-300" />,
      title: "Advanced Analysis",
      description: "Strong resistance against sophisticated editing tricks and manipulations"
    },
    {
      icon: <Globe className="h-8 w-8 text-slate-700 dark:text-slate-300" />,
      title: "Wide Applications",
      description: "Essential for forensics, journalism, and digital security domains"
    }
  ];

  const features = [
    {
      icon: <Upload className="h-6 w-6" />,
      title: "Easy Upload",
      description: "Simply drag and drop or select your image for analysis"
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI Analysis",
      description: "Advanced EfficientNetV2 model processes your image"
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Instant Results",
      description: "Get immediate authenticity verification results"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900" />
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent dark:from-slate-100 dark:via-slate-300 dark:to-slate-100 leading-tight">
              DeepFakeShield
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Advanced Image Forgery Detection with Deep Learning Framework
            </p>
            <p className="text-lg text-muted-foreground mb-12 max-w-4xl mx-auto">
              Our cutting-edge system detects manipulated images using advanced deep learning techniques, 
              combining EfficientNetV2 with Error Level Analysis to ensure authenticity in digital media.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/prediction">
                <Button 
                  size="lg" 
                  className="group bg-gradient-to-r from-slate-900 to-slate-700 hover:from-slate-800 hover:to-slate-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  Start Detection
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 hover:bg-slate-50 dark:hover:bg-slate-900 transform hover:scale-105 transition-all duration-300"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Why Choose DeepFakeShield?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our advanced detection system provides unmatched accuracy and reliability in identifying image manipulations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 hover:border-slate-300 dark:hover:border-slate-600"
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 p-3 rounded-full bg-slate-100 dark:bg-slate-800 w-fit mx-auto group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors">
                    {advantage.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {advantage.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {advantage.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Simple, fast, and accurate image authenticity verification in three easy steps.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="mb-6 p-4 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 w-fit mx-auto group-hover:from-slate-200 group-hover:to-slate-300 dark:group-hover:from-slate-700 dark:group-hover:to-slate-600 transition-all duration-300 transform group-hover:scale-110">
                  <div className="p-3 rounded-full bg-white dark:bg-slate-900 shadow-lg">
                    {React.cloneElement(feature.icon, { className: "h-6 w-6 text-slate-700 dark:text-slate-300" })}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Ready to Verify Your Images?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Upload your image now and get instant results with our advanced deep learning detection system.
          </p>
          <Link to="/prediction">
            <Button 
              size="lg" 
              className="group bg-gradient-to-r from-slate-900 to-slate-700 hover:from-slate-800 hover:to-slate-600 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-8 py-4 text-lg"
            >
              Start Detection Now
              <ChevronRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;