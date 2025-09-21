// Mock data for DeepFakeShield application
// This file contains sample data used throughout the application for development and testing

export const mockAnalysisResults = [
  {
    id: 1,
    fileName: "sample_authentic.jpg",
    authentic: true,
    confidence: 94.2,
    detectionType: null,
    fileSize: "2.5",
    analysisTime: "1.8 seconds",
    timestamp: "2025-01-20T10:30:00Z"
  },
  {
    id: 2, 
    fileName: "suspicious_image.png",
    authentic: false,
    confidence: 87.6,
    detectionType: "Copy-Move",
    fileSize: "4.1",
    analysisTime: "2.1 seconds", 
    timestamp: "2025-01-20T09:15:00Z"
  },
  {
    id: 3,
    fileName: "edited_photo.jpg", 
    authentic: false,
    confidence: 91.3,
    detectionType: "Splicing",
    fileSize: "3.2",
    analysisTime: "1.9 seconds",
    timestamp: "2025-01-20T08:45:00Z"
  }
];

export const mockUserQueries = [
  {
    id: 1,
    fullName: "John Doe",
    email: "john.doe@example.com", 
    phone: "+91 9876543210",
    subject: "Research Collaboration Inquiry",
    message: "Hi, I'm interested in collaborating on deepfake detection research for my PhD thesis...",
    status: "pending",
    timestamp: "2025-01-19T14:30:00Z"
  },
  {
    id: 2,
    fullName: "Sarah Wilson",
    email: "sarah.wilson@university.edu",
    phone: "+91 8765432109", 
    subject: "Technical Support Request",
    message: "I'm having issues with the image upload feature. Could you please assist?",
    status: "responded",
    timestamp: "2025-01-18T11:20:00Z"
  }
];

export const mockSystemStats = {
  totalAnalyses: 15847,
  accuracyRate: 96.2,
  avgProcessingTime: 2.1,
  authenticImages: 9508,
  forgedImages: 6339,
  lastUpdated: "2025-01-20T12:00:00Z"
};

export const mockDetectionCapabilities = [
  {
    name: "Copy-Move Detection",
    description: "Identifies regions copied from one part of image to another",
    accuracy: 94.8,
    examples: ["Duplicate objects", "Cloned regions", "Pattern repetition"]
  },
  {
    name: "Splicing Detection", 
    description: "Detects when parts from different images are combined",
    accuracy: 97.1,
    examples: ["Face swapping", "Object insertion", "Background replacement"]
  },
  {
    name: "Enhancement Detection",
    description: "Identifies artificial enhancements and filters",
    accuracy: 89.5,
    examples: ["Beauty filters", "Color correction", "Noise reduction artifacts"]
  }
];

export const mockResearchPapers = [
  {
    title: "EfficientNetV2-Based Image Forgery Detection with Error Level Analysis",
    authors: ["Dr. Ramakrishna E", "Research Team"],
    conference: "IEEE International Conference on Image Processing",
    year: 2024,
    citation: "Lorem ipsum citation format...",
    abstract: "This paper presents a novel approach to image forgery detection..."
  }
];

// Helper functions for mock data
export const generateMockResult = (isAuthentic = null) => {
  const authentic = isAuthentic !== null ? isAuthentic : Math.random() > 0.5;
  const confidence = (Math.random() * 0.15 + 0.85) * 100;
  const detectionTypes = ["Copy-Move", "Splicing"];
  
  return {
    authentic,
    confidence: confidence.toFixed(1),
    detectionType: authentic ? null : detectionTypes[Math.floor(Math.random() * detectionTypes.length)],
    analysisTime: (Math.random() * 2 + 1).toFixed(1) + " seconds",
    timestamp: new Date().toISOString()
  };
};

export const getRandomAnalysisResult = () => {
  return mockAnalysisResults[Math.floor(Math.random() * mockAnalysisResults.length)];
};