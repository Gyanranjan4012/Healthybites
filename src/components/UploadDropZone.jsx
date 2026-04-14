import { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function UploadDropZone({ onImageSelected }) {
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsHovered(true);
  };

  const handleDragLeave = () => {
    setIsHovered(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsHovered(false);
    const files = e.dataTransfer.files;
    if (files.length) handleFile(files[0]);
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files.length) handleFile(files[0]);
  };

  const handleFile = (file) => {
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onImageSelected({ file, previewUrl: e.target.result });
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please upload a JPG or PNG image.");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center p-8 max-w-lg mx-auto w-full"
    >
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Anti-Gravity 3D
        </h1>
        <p className="text-gray-400">Single-View 3D Reconstruction</p>
      </div>

      <div
        className={`glass-panel neon-border w-full aspect-square flex flex-col items-center justify-center p-8 cursor-pointer transition-all duration-300 ${
          isHovered ? 'scale-105 shadow-primary/20' : ''
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <motion.div 
          animate={{ y: isHovered ? -10 : 0 }} 
          className="mb-6 text-primary"
        >
          {isHovered ? (
            <UploadCloud size={64} className="drop-shadow-[0_0_15px_rgba(123,97,255,0.8)]" />
          ) : (
            <ImageIcon size={64} className="opacity-80" />
          )}
        </motion.div>
        
        <h3 className="text-xl font-semibold mb-2 text-center">
          {isHovered ? "Drop to levitate" : "Drag & drop an image"}
        </h3>
        <p className="text-sm text-gray-400 text-center mb-6">
          Supports JPG, PNG for optimal material inference
        </p>
        
        <button className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-medium hover:shadow-[0_0_20px_rgba(123,97,255,0.5)] transition-shadow">
          Select Image
        </button>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/jpeg, image/png" 
        className="hidden" 
      />
    </motion.div>
  );
}
