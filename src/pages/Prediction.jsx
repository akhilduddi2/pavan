import React, { useState, useRef } from "react";
import { Upload, Image as ImageIcon, CheckCircle, AlertCircle, Loader, X, Eye } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { useToast } from "../hooks/use-toast";

const Prediction = () => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);
  const { toast } = useToast();

  // Mock analysis function - in real app this would call backend API
  const analyzeImage = async (file) => {
    setIsAnalyzing(true);
    setProgress(0);
    
    // Simulate analysis progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval);
          return 95;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock result - randomly determine if image is authentic or forged
    const isAuthentic = Math.random() > 0.5;
    const confidence = (Math.random() * 0.15 + 0.85) * 100; // 85-100% confidence
    
    const result = {
      authentic: isAuthentic,
      confidence: confidence.toFixed(1),
      detectionType: isAuthentic ? null : ["Copy-Move", "Splicing"][Math.floor(Math.random() * 2)],
      fileName: file.name,
      fileSize: (file.size / (1024 * 1024)).toFixed(2),
      analysisTime: "2.3 seconds"
    };

    setProgress(100);
    clearInterval(progressInterval);
    
    setTimeout(() => {
      setAnalysisResult(result);
      setIsAnalyzing(false);
    }, 500);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleFileSelect = (file) => {
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Invalid File Type",
        description: "Please select a JPEG, PNG, or WebP image file.",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
      toast({
        title: "File Too Large", 
        description: "Please select an image smaller than 50MB.",
        variant: "destructive",
      });
      return;
    }

    setSelectedFile(file);
    setAnalysisResult(null);
    
    // Create preview URL
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result);
    reader.readAsDataURL(file);

    toast({
      title: "File Selected",
      description: `${file.name} ready for analysis.`,
    });
  };

  const handleAnalyze = () => {
    if (!selectedFile) return;
    analyzeImage(selectedFile);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setAnalysisResult(null);
    setProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-orange-600 bg-clip-text text-transparent">
            Image Authenticity Detection
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Upload your image to verify its authenticity using our advanced deep learning detection system. 
            Get instant results with detailed analysis.
          </p>
        </div>

        {/* Upload Section */}
        {!selectedFile && (
          <Card className="mb-8 border-2 border-border hover:border-primary/30 transition-colors">
            <CardContent className="p-8">
              <div
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-all duration-300 cursor-pointer ${
                  dragActive
                    ? 'border-primary bg-primary/5'
                    : 'border-muted-foreground hover:border-primary hover:bg-primary/5'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="space-y-6">
                  <div className="p-6 rounded-full gradient-primary w-fit mx-auto">
                    <Upload className="h-12 w-12 text-white" />
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">
                      Drop your image here, or click to browse
                    </h3>
                    <p className="text-muted-foreground">
                      Supports JPEG, PNG, WebP formats up to 50MB
                    </p>
                  </div>
                  
                  <Button className="gradient-primary text-white glow-hover">
                    Select Image
                  </Button>
                </div>
              </div>
              
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleFileInput}
              />
            </CardContent>
          </Card>
        )}

        {/* Selected File Preview */}
        {selectedFile && !isAnalyzing && !analysisResult && (
          <Card className="mb-8 border-2 border-border">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-1/2">
                  <div className="relative group">
                    <img 
                      src={previewUrl} 
                      alt="Preview" 
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                      <Eye className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-1/2 flex flex-col justify-center">
                  <h3 className="text-xl font-semibold mb-4 text-foreground">
                    Ready for Analysis
                  </h3>
                  
                  <div className="space-y-3 mb-6 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>File Name:</span>
                      <span className="font-medium text-foreground">{selectedFile.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>File Size:</span>
                      <span className="font-medium text-foreground">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Type:</span>
                      <span className="font-medium text-foreground">{selectedFile.type}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      onClick={handleAnalyze}
                      className="flex-1 gradient-primary text-white glow-hover"
                    >
                      <ImageIcon className="h-4 w-4 mr-2" />
                      Analyze Image
                    </Button>
                    <Button variant="outline" onClick={handleReset} className="border-primary text-primary hover:gradient-primary hover:text-white">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Analysis Progress */}
        {isAnalyzing && (
          <Card className="mb-8 border-2 border-primary/30">
            <CardContent className="p-8 text-center">
              <div className="space-y-6">
                <div className="p-6 rounded-full gradient-primary w-fit mx-auto animate-pulse">
                  <Loader className="h-12 w-12 text-white animate-spin" />
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    Analyzing Image...
                  </h3>
                  <p className="text-muted-foreground">
                    Our AI model is processing your image for authenticity verification
                  </p>
                </div>
                
                <div className="max-w-md mx-auto">
                  <Progress value={progress} className="mb-2" />
                  <p className="text-sm text-muted-foreground">{progress.toFixed(0)}% Complete</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Analysis Results */}
        {analysisResult && (
          <div className="space-y-6">
            <Card className={`border-2 ${analysisResult.authentic ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="lg:w-1/2">
                    <img 
                      src={previewUrl} 
                      alt="Analyzed" 
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                  
                  <div className="lg:w-1/2 flex flex-col justify-center">
                    <div className="text-center mb-6">
                      <div className={`p-4 rounded-full w-fit mx-auto mb-4 ${
                        analysisResult.authentic 
                          ? 'bg-green-500/20' 
                          : 'bg-red-500/20'
                      }`}>
                        {analysisResult.authentic ? (
                          <CheckCircle className="h-12 w-12 text-green-400" />
                        ) : (
                          <AlertCircle className="h-12 w-12 text-red-400" />
                        )}
                      </div>
                      
                      <h3 className={`text-2xl font-bold mb-2 ${
                        analysisResult.authentic 
                          ? 'text-green-400' 
                          : 'text-red-400'
                      }`}>
                        {analysisResult.authentic ? 'Authentic Image' : 'Forged Image Detected'}
                      </h3>
                      
                      <p className="text-muted-foreground">
                        Confidence: {analysisResult.confidence}%
                      </p>
                    </div>

                    {!analysisResult.authentic && (
                      <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg mb-4">
                        <p className="text-red-400 font-medium">
                          Detection Type: {analysisResult.detectionType}
                        </p>
                      </div>
                    )}

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Analysis Time:</span>
                        <span className="font-medium text-foreground">{analysisResult.analysisTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>File Size:</span>
                        <span className="font-medium text-foreground">{analysisResult.fileSize} MB</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Button onClick={handleReset} variant="outline" size="lg" className="border-primary text-primary hover:gradient-primary hover:text-white">
                Analyze Another Image
              </Button>
            </div>
          </div>
        )}

        {/* Info Section */}
        <Card className="mt-12 gradient-tertiary border-2 border-primary/20">
          <CardContent className="p-8">
            <h3 className="text-xl font-semibold mb-4 text-primary text-center">
              How Our Detection Works
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="p-3 rounded-full gradient-primary w-fit mx-auto mb-3">
                  <Upload className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-medium mb-2 text-foreground">Upload</h4>
                <p className="text-sm text-muted-foreground">Securely upload your image for analysis</p>
              </div>
              <div>
                <div className="p-3 rounded-full gradient-secondary w-fit mx-auto mb-3">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-medium mb-2 text-foreground">Analyze</h4>
                <p className="text-sm text-muted-foreground">AI model processes image with ELA preprocessing</p>
              </div>
              <div>
                <div className="p-3 rounded-full bg-primary/20 w-fit mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-medium mb-2 text-foreground">Results</h4>
                <p className="text-sm text-muted-foreground">Get instant authenticity verification</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Prediction;