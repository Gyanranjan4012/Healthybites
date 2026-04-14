import { useState } from 'react';
import UploadDropZone from './components/UploadDropZone';
import ProcessingAnimation from './components/ProcessingAnimation';
import Viewer3D from './components/Viewer3D';
import { processImageTo3D } from './api/geminiApi';

function App() {
  const [appState, setAppState] = useState('UPLOAD'); // UPLOAD, PROCESSING, STAGE
  const [selectedImage, setSelectedImage] = useState(null);
  const [statusText, setStatusText] = useState('');
  const [modelData, setModelData] = useState(null);

  const handleImageSelected = async ({ file, previewUrl }) => {
    setSelectedImage(previewUrl);
    setAppState('PROCESSING');
    setStatusText('Initializing Anti-Gravity Engine...');

    try {
      // Simulate API call to Gemini 2.0 and generation engine
      const result = await processImageTo3D(file, (status) => {
        setStatusText(status);
      });

      setModelData(result);
      setAppState('STAGE');
    } catch (error) {
      console.error("Failed to generate 3D model:", error);
      alert("Pipeline failure. Please try again.");
      setAppState('UPLOAD');
    }
  };

  const handleReset = () => {
    setAppState('UPLOAD');
    setSelectedImage(null);
    setModelData(null);
  };

  return (
    <main className="w-screen h-screen overflow-hidden text-white relative">
      {/* Background Ambience Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full mix-blend-screen opacity-50"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 blur-[120px] rounded-full mix-blend-screen opacity-50"></div>
      </div>

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        {appState === 'UPLOAD' && (
          <UploadDropZone onImageSelected={handleImageSelected} />
        )}

        {appState === 'PROCESSING' && (
          <ProcessingAnimation 
            statusText={statusText} 
            previewImage={selectedImage} 
          />
        )}

        {appState === 'STAGE' && (
          <Viewer3D 
            modelData={modelData} 
            onReset={handleReset} 
          />
        )}
      </div>
    </main>
  );
}

export default App;
