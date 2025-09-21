import React from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Eye, CheckCircle, Upload, Search, Brain, Target, Clock, Globe } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const advantages = [
    {
      icon: <Target className="h-8 w-8 text-slate-700 dark:text-slate-300" />,
      title: "Dual Forgery Detection",
      description: "Detects both copy-move & splicing forgeries in one unified model architecture."
    },
    {
      icon: <Zap className="h-8 w-8 text-slate-700 dark:text-slate-300" />,
      title: "High Accuracy (~96%)",
      description: "Achieved using EfficientNetV2 combined with Error Level Analysis (ELA) preprocessing."
    },
    {
      icon: <Shield className="h-8 w-8 text-slate-700 dark:text-slate-300" />,
      title: "Robust Against Editing",
      description: "Works effectively even with smoothing, compression, and advanced tampering techniques."
    },
    {
      icon: <Globe className="h-8 w-8 text-slate-700 dark:text-slate-300" />,
      title: "Real-World Application",
      description: "Essential for forensics, journalism, legal investigations, and digital security domains."
    },
    {
      icon: <Clock className="h-8 w-8 text-slate-700 dark:text-slate-300" />,
      title: "Efficient Performance",
      description: "Optimized preprocessing pipeline and transfer learning reduce training time significantly."
    }
  ];

  const processSteps = [
    {
      icon: <Upload className="h-12 w-12 text-slate-700 dark:text-slate-300" />,
      title: "Upload an Image",
      description: "User provides an input image through our secure interface",
      details: "Support for various formats with drag-and-drop functionality"
    },
    {
      icon: <Eye className="h-12 w-12 text-slate-700 dark:text-slate-300" />,
      title: "Error Level Analysis (ELA)",
      description: "Highlights differences in compression to expose tampered areas",
      details: "Advanced preprocessing that reveals hidden manipulation artifacts"
    },
    {
      icon: <Search className="h-12 w-12 text-slate-700 dark:text-slate-300" />,
      title: "Preprocessing Pipeline",
      description: "Images resized (224×224), normalized, and augmented for optimal analysis",
      details: "Enhanced data preparation for better model training and accuracy"
    },
    {
      icon: <Brain className="h-12 w-12 text-slate-700 dark:text-slate-300" />,
      title: "EfficientNetV2 Analysis",
      description: "Deep learning model extracts features and classifies the image authenticity",
      details: "State-of-the-art neural network architecture for superior detection"
    },
    {
      icon: <CheckCircle className="h-12 w-12 text-slate-700 dark:text-slate-300" />,
      title: "Result Display",
      description: "System outputs clear classification with confidence scores",
      details: "✅ Authentic Image or ❌ Forged Image (Copy-Move/Splicing)"
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <motion.div 
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="text-center mb-20" variants={itemVariants}>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent dark:from-slate-100 dark:to-slate-300">
            About DeepFakeShield
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Advanced image forgery detection system combining cutting-edge deep learning 
            with sophisticated preprocessing techniques for unparalleled accuracy.
          </p>
        </motion.div>

        {/* Section 1: Why It Is Useful */}
        <motion.section className="mb-24" variants={itemVariants}>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Why DeepFakeShield Matters
            </h2>
          </div>
          
          <Card className="border-2 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            <CardContent className="p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                    <p>
                      With the rise of digital communication and social media, <strong className="text-foreground">image forgery has become a serious threat</strong> to information integrity and public trust.
                    </p>
                    <p>
                      Forged images are widely used in <strong className="text-foreground">fake news, fraud, and evidence tampering</strong>, making it increasingly difficult to trust online visuals in our digital age.
                    </p>
                    <p>
                      Manual detection is nearly impossible for advanced edits, but <strong className="text-foreground">DeepFakeShield automates this process with high accuracy</strong>, providing reliable verification.
                    </p>
                    <p>
                      This system ensures <strong className="text-foreground">credibility, trust, and digital security</strong> across various domains and applications.
                    </p>
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700">
                    <Shield className="h-24 w-24 text-slate-700 dark:text-slate-300" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Section 2: Key Advantages */}
        <motion.section className="mb-24" variants={itemVariants}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Key Advantages
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our advanced detection system provides multiple benefits that set it apart from traditional methods.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover="hover"
              >
                <Card className="h-full border-2 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer">
                  <CardContent className="p-8 text-center h-full flex flex-col">
                    <div className="mb-6 p-4 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 w-fit mx-auto group-hover:from-slate-200 group-hover:to-slate-300 dark:group-hover:from-slate-700 dark:group-hover:to-slate-600 transition-all duration-300">
                      {advantage.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-foreground flex-grow-0">
                      {advantage.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed flex-grow">
                      {advantage.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Section 3: How It Works */}
        <motion.section variants={itemVariants}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              How DeepFakeShield Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our detection process follows a sophisticated pipeline from upload to final classification.
            </p>
          </div>
          
          <div className="space-y-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group"
              >
                <Card className="border-2 hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-500 hover:shadow-xl">
                  <CardContent className="p-0">
                    <div className={`flex flex-col lg:flex-row items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                      {/* Content */}
                      <div className="lg:w-2/3 p-8 lg:p-12">
                        <div className="flex items-center mb-6">
                          <div className="text-sm font-bold text-slate-500 dark:text-slate-400 mr-4">
                            STEP {index + 1}
                          </div>
                          <div className="h-px bg-slate-300 dark:bg-slate-600 flex-grow" />
                        </div>
                        
                        <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors">
                          {step.title}
                        </h3>
                        
                        <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                          {step.description}
                        </p>
                        
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {step.details}
                        </p>
                      </div>
                      
                      {/* Visual */}
                      <div className="lg:w-1/3 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-12 flex items-center justify-center min-h-[280px] w-full">
                        <motion.div 
                          className="p-8 rounded-2xl bg-white dark:bg-slate-800 shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          {step.icon}
                        </motion.div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Technology Stack Summary */}
        <motion.section className="mt-24" variants={itemVariants}>
          <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-2">
            <CardContent className="p-8 lg:p-12 text-center">
              <h3 className="text-2xl font-bold mb-6 text-foreground">
                Advanced Technology Stack
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 w-fit mx-auto">
                    <Brain className="h-8 w-8 text-slate-700 dark:text-slate-300" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground">EfficientNetV2</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    State-of-the-art convolutional neural network architecture providing superior 
                    performance while maintaining computational efficiency through compound scaling.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 w-fit mx-auto">
                    <Eye className="h-8 w-8 text-slate-700 dark:text-slate-300" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground">Error Level Analysis</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Advanced preprocessing technique that reveals compression inconsistencies and 
                    manipulation artifacts by analyzing error levels across image regions.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.section>
      </motion.div>
    </div>
  );
};

export default About;