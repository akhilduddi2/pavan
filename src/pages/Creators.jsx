import React, { useState } from "react";
import { Mail, School, User, MapPin, Phone, GraduationCap } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";

const Creators = () => {
  const [flippedCard, setFlippedCard] = useState(null);

  const creators = [
    {
      id: 1,
      name: "M. Mounika Naga Bhavani",
      department: "Computer Science & Engineering",
      institution: "Narasaraopeta Engineering College (Autonomous)",
      email: "medurimounika4@gmail.com",
      location: "Narasaraopeta, India",
      role: "Research Scholar",
      bio: "Specialized in deep learning applications for image processing and computer vision with focus on forgery detection algorithms.",
      expertise: ["Deep Learning", "Computer Vision", "Image Processing", "Research Methodology"],
      designation: "Student Researcher"
    },
    {
      id: 2,
      name: "Mullangi Pothana Pavan Reddy",
      department: "Computer Science & Engineering",
      institution: "Narasaraopeta Engineering College (Autonomous)",
      email: "pothanapavanreddym@gmail.com",
      location: "Narasaraopeta, India",
      role: "Research Scholar",
      bio: "Expert in machine learning algorithms and neural network architectures for advanced image authentication systems.",
      expertise: ["Machine Learning", "Neural Networks", "Algorithm Development", "Data Analysis"],
      designation: "Student Researcher"
    },
    {
      id: 3,
      name: "Madanu Joseph Kumar",
      department: "Computer Science & Engineering",
      institution: "Narasaraopeta Engineering College (Autonomous)",
      email: "kk7391257@gmail.com",
      location: "Narasaraopeta, India",
      role: "Research Scholar",
      bio: "Focused on developing robust preprocessing techniques and error level analysis for enhanced detection accuracy.",
      expertise: ["Image Preprocessing", "Error Level Analysis", "Pattern Recognition", "Software Development"],
      designation: "Student Researcher"
    },
    {
      id: 4,
      name: "Guntreddi Harshavardhan",
      department: "Computer Science & Engineering",
      institution: "Narasaraopeta Engineering College (Autonomous)",
      email: "hv639815@gmail.com",
      location: "Narasaraopeta, India",
      role: "Research Scholar",
      bio: "Specializes in convolutional neural network optimization and transfer learning for image classification tasks.",
      expertise: ["CNN Optimization", "Transfer Learning", "Model Architecture", "Performance Tuning"],
      designation: "Student Researcher"
    },
    {
      id: 5,
      name: "Mamidi Kiran Kumar",
      department: "Computer Science & Business Systems",
      institution: "GRIET, Bachupally",
      email: "kirankumar1610@grietcollege.com",
      location: "Hyderabad, Telangana, India",
      role: "Research Collaborator",
      bio: "Expert in business applications of AI systems and practical implementation of machine learning solutions.",
      expertise: ["Business Intelligence", "AI Applications", "System Integration", "Project Management"],
      designation: "Research Associate"
    },
    {
      id: 6,
      name: "Madhuri Pocha",
      department: "Electronics & Communication Engineering",
      institution: "G. Narayanamma Institute of Technology and Science (for Women)",
      email: "madhuripocha@gnits.ac.in",
      location: "Shaikpet, Hyderabad, Telangana, India",
      role: "Faculty Collaborator",
      bio: "Brings expertise in signal processing and digital image enhancement techniques to the research team.",
      expertise: ["Signal Processing", "Digital Image Processing", "Communication Systems", "Research Supervision"],
      designation: "Assistant Professor"
    },
    {
      id: 7,
      name: "K.V. Narasimha Reddy",
      department: "Computer Science & Engineering",
      institution: "Narasaraopeta Engineering College (Autonomous)",
      email: "narasimhareddynec03@gmail.com",
      location: "Narasaraopeta, India",
      role: "Principal Investigator & Project Supervisor",
      bio: "Leading expert in computer vision and digital forensics with extensive experience in research supervision and project management.",
      expertise: ["Digital Forensics", "Computer Vision", "Research Leadership", "Academic Supervision"],
      designation: "Project Supervisor"
    }
  ];

  const handleCardFlip = (cardId) => {
    setFlippedCard(flippedCard === cardId ? null : cardId);
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent dark:from-slate-100 dark:to-slate-300">
            Research Team & Creators
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Meet the brilliant minds behind DeepFakeShield - a collaborative research effort 
            involving multiple prestigious institutions dedicated to advancing digital media security.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {creators.map((creator) => (
            <div key={creator.id} className="perspective-1000">
              <Card 
                className={`group cursor-pointer transition-all duration-700 transform-style-preserve-3d border-2 border-border hover:border-slate-300 dark:hover:border-slate-600 min-h-[400px] ${
                  flippedCard === creator.id ? 'rotate-y-180' : ''
                }`}
                onClick={() => handleCardFlip(creator.id)}
              >
                {/* Front of Card */}
                <CardContent 
                  className={`absolute inset-0 backface-hidden p-6 flex flex-col items-center justify-center text-center ${
                    flippedCard === creator.id ? 'opacity-0' : 'opacity-100'
                  } transition-opacity duration-300 bg-card`}
                >
                  <div className="mb-6 p-4 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 group-hover:scale-110 transition-all duration-300">
                    <User className="h-12 w-12 text-slate-700 dark:text-slate-300" />
                  </div>
                  
                  <h2 className="text-xl font-bold mb-2 text-foreground">
                    {creator.name}
                  </h2>
                  
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                    {creator.designation}
                  </p>
                  
                  <div className="flex items-center text-muted-foreground mb-2">
                    <School className="h-3 w-3 mr-2" />
                    <span className="text-xs">{creator.department}</span>
                  </div>
                  
                  <div className="flex items-center text-muted-foreground mb-4">
                    <MapPin className="h-3 w-3 mr-2" />
                    <span className="text-xs">{creator.location}</span>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="bg-gradient-to-r from-slate-900 to-slate-700 text-white border-0 hover:from-slate-800 hover:to-slate-600 transition-all mt-auto"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardFlip(creator.id);
                    }}
                  >
                    View Details
                  </Button>
                  
                  <p className="text-xs text-muted-foreground mt-3 opacity-70">
                    Click to view contact & expertise
                  </p>
                </CardContent>

                {/* Back of Card */}
                <CardContent 
                  className={`absolute inset-0 backface-hidden rotate-y-180 p-6 ${
                    flippedCard === creator.id ? 'opacity-100' : 'opacity-0'
                  } transition-opacity duration-300 bg-card`}
                >
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold mb-4 text-foreground">Contact & Details</h3>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg bg-muted">
                            <Mail className="h-3 w-3 text-slate-600 dark:text-slate-400" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Email</p>
                            <p className="text-xs font-medium text-foreground break-all">{creator.email}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <div className="p-2 rounded-lg bg-muted">
                            <GraduationCap className="h-3 w-3 text-slate-600 dark:text-slate-400" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Institution</p>
                            <p className="text-xs font-medium text-foreground">{creator.institution}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="font-semibold mb-2 text-foreground text-sm">About</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {creator.bio}
                        </p>
                      </div>

                      <div className="mb-4">
                        <h4 className="font-semibold mb-2 text-foreground text-sm">Expertise</h4>
                        <div className="flex flex-wrap gap-1">
                          {creator.expertise.map((skill, index) => (
                            <span 
                              key={index} 
                              className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-full border"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button 
                      variant="outline" 
                      size="sm"
                      className="w-full border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardFlip(creator.id);
                      }}
                    >
                      Back to Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Institutions Info */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-2 border-border hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="mb-4 p-3 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 w-fit mx-auto">
                <School className="h-6 w-6 text-slate-700 dark:text-slate-300" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-foreground">
                Narasaraopeta Engineering College
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Autonomous institution leading research in Computer Science & Engineering
              </p>
              <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                Primary Research Institution
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-border hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="mb-4 p-3 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 w-fit mx-auto">
                <GraduationCap className="h-6 w-6 text-slate-700 dark:text-slate-300" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-foreground">
                GRIET, Bachupally
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Contributing expertise in Computer Science & Business Systems
              </p>
              <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                Collaborative Partner
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-border hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="mb-4 p-3 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 w-fit mx-auto">
                <User className="h-6 w-6 text-slate-700 dark:text-slate-300" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-foreground">
                GNITS (for Women)
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Providing expertise in Electronics & Communication Engineering
              </p>
              <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                Research Collaborator
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Research Impact */}
        <div className="mt-16">
          <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-2">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Collaborative Research Excellence
              </h3>
              <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-6">
                This interdisciplinary research project brings together expertise from multiple institutions, 
                combining computer science, electronics engineering, and business systems knowledge to create 
                a comprehensive solution for image forgery detection.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-1">3</div>
                  <p className="text-muted-foreground text-sm">Institutions Involved</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-1">7</div>
                  <p className="text-muted-foreground text-sm">Research Contributors</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-1">96%</div>
                  <p className="text-muted-foreground text-sm">Detection Accuracy</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Custom CSS for card flip animation */}
      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default Creators;