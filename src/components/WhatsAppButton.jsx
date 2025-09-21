import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

const WhatsAppButton = () => {
  const [isHovered, setIsHovered] = useState(false);
  
  const phoneNumber = "+918555029055"; // WhatsApp format without spaces or special chars except +
  const message = "Hello, I am interested in the DeepFakeshield project. Can you please share more details?";
  
  const handleWhatsAppClick = () => {
    // Create WhatsApp URL with phone number and pre-filled message
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Open in new tab/window
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 animate-bounce hover:animate-none"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
        
        {/* Tooltip */}
        <div 
          className={`absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          Chat with us on WhatsApp
          <div className="absolute top-full right-4 border-4 border-transparent border-t-gray-900"></div>
        </div>
        
        {/* Pulse animation ring */}
        <div className="absolute inset-0 rounded-full bg-green-500 opacity-30 animate-ping"></div>
      </button>
    </div>
  );
};

export default WhatsAppButton;