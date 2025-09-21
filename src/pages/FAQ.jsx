import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const faqData = [
    {
      question: "What is DeepFakeShield?",
      answer: "DeepFakeShield is an AI-based system that detects manipulated images such as copy-move and splicing forgeries using deep learning technology."
    },
    {
      question: "Why is image forgery detection important?",
      answer: "Forged images are used in fake news, fraud, and evidence tampering. Detection ensures credibility and digital security in our increasingly digital world."
    },
    {
      question: "Which model does DeepFakeShield use?",
      answer: "It uses EfficientNetV2, a state-of-the-art deep learning model, combined with Error Level Analysis (ELA) for enhanced detection accuracy."
    },
    {
      question: "What is Error Level Analysis (ELA)?",
      answer: "ELA highlights inconsistencies in compression levels across an image, making tampered regions more visible to the model by analyzing compression artifacts."
    },
    {
      question: "What accuracy does the system achieve?",
      answer: "Around 96% accuracy, based on experimental analysis with the CASIA 2.0 dataset and rigorous testing protocols."
    },
    {
      question: "Which types of forgery can it detect?",
      answer: "It detects copy-move forgery (cloning parts within an image) and image splicing (merging parts from different images) with high precision."
    },
    {
      question: "Can this system detect deepfakes?",
      answer: "While primarily designed for copy-move and splicing, the framework can be extended for deepfake detection in future iterations."
    },
    {
      question: "How does the user interact with the system?",
      answer: "The user uploads an image through our intuitive interface, the system processes it using advanced algorithms, and provides a clear result: 'Authentic' or 'Forged.'"
    },
    {
      question: "What dataset is used for training?",
      answer: "The CASIA 2.0 Image Tampering Detection Dataset was used, containing over 12,000 authentic and tampered images for comprehensive training."
    },
    {
      question: "Can this system be used in real-world cases?",
      answer: "Yes, it is applicable in journalism for news verification, forensics for evidence analysis, legal investigations, and cybersecurity applications."
    },
    {
      question: "Does the system work with all image formats?",
      answer: "Currently optimized for JPEG images due to their compression characteristics, but can be extended to support other formats like PNG and WebP."
    },
    {
      question: "How does the preprocessing step help?",
      answer: "Preprocessing includes resizing, normalization, augmentation, and ELA application, which enhance model performance and improve generalization capabilities."
    },
    {
      question: "What makes EfficientNetV2 suitable for this project?",
      answer: "It balances accuracy and computational efficiency using compound scaling (depth, width, resolution), making it ideal for image classification tasks."
    },
    {
      question: "How does the system handle overfitting?",
      answer: "It uses dropout layers, early stopping mechanisms, and extensive data augmentation techniques to prevent overfitting and ensure robust performance."
    },
    {
      question: "Can this system be integrated into websites or apps?",
      answer: "Yes, the prediction module can be deployed in web applications, mobile apps, or cloud-based forensic tools through our API interface."
    },
    {
      question: "Is the system real-time?",
      answer: "Processing time depends on image size and server hardware, but results are typically delivered within seconds for optimal user experience."
    },
    {
      question: "What challenges exist in image forgery detection?",
      answer: "Key challenges include sophisticated edits that hide compression traces, uniform recompression of tampered areas, and post-processing like smoothing and filtering."
    },
    {
      question: "How does DeepFakeShield overcome these challenges?",
      answer: "By combining ELA with deep learning, the system captures subtle tampering features often missed by traditional methods, providing superior detection capabilities."
    },
    {
      question: "Who are the creators of this project?",
      answer: "The project was developed by researchers from Narasaraopeta Engineering College, with detailed author information available on our Creators page."
    },
    {
      question: "What is the future scope of DeepFakeShield?",
      answer: "Future developments include extending detection to deepfakes, video forgeries, hybrid manipulations, and improving real-time performance for broader applications."
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <motion.div 
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <div className="mb-6 p-4 rounded-full gradient-primary w-fit mx-auto">
            <HelpCircle className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-orange-600 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Find answers to common questions about DeepFakeShield's functionality, 
            technology, and applications in image forgery detection.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div className="space-y-4" variants={containerVariants}>
          {faqData.map((faq, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="border-2 border-border hover:border-primary/30 transition-colors overflow-hidden">
                <CardContent className="p-0">
                  <motion.button
                    className="w-full p-6 text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset"
                    onClick={() => toggleAccordion(index)}
                    whileHover={{ backgroundColor: "rgba(251, 146, 60, 0.05)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-foreground pr-4">
                        {faq.question}
                      </h3>
                      <motion.div
                        animate={{ rotate: activeIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="flex-shrink-0"
                      >
                        {activeIndex === index ? (
                          <Minus className="h-5 w-5 text-primary" />
                        ) : (
                          <Plus className="h-5 w-5 text-primary" />
                        )}
                      </motion.div>
                    </div>
                  </motion.button>
                  
                  <AnimatePresence>
                    {activeIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ 
                          height: "auto", 
                          opacity: 1,
                          transition: {
                            height: { duration: 0.4, ease: "easeOut" },
                            opacity: { duration: 0.3, delay: 0.1 }
                          }
                        }}
                        exit={{ 
                          height: 0, 
                          opacity: 0,
                          transition: {
                            height: { duration: 0.3, ease: "easeIn" },
                            opacity: { duration: 0.2 }
                          }
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 border-t border-primary/20">
                          <motion.p 
                            className="text-muted-foreground leading-relaxed pt-4"
                            initial={{ y: -10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.3, delay: 0.2 }}
                          >
                            {faq.answer}
                          </motion.p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Section */}
        <motion.div 
          className="mt-16 text-center"
          variants={itemVariants}
        >
          <Card className="gradient-tertiary border-2 border-primary/20">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold mb-4 text-primary">
                Still have questions?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Can't find the answer you're looking for? Our research team is here to help. 
                Reach out to us for detailed technical discussions or collaboration opportunities.
              </p>
              <motion.a
                href="/contact"
                className="inline-flex items-center px-6 py-3 gradient-primary text-white rounded-lg font-medium transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Our Team
              </motion.a>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default FAQ;