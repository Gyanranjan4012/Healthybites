import { motion } from 'framer-motion';

export default function ProcessingAnimation({ statusText, previewImage }) {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-md mx-auto p-8">
      <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
        {/* Anti-Gravity Energy Rings */}
        <motion.div 
          className="absolute inset-0 rounded-full border border-primary/30"
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute inset-2 rounded-full border border-secondary/40"
          animate={{ rotate: -360, scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute inset-6 rounded-full border border-primary/20"
          animate={{ rotate: 180, scale: [1, 1.05, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating Image being "Inflated" */}
        <motion.div
          className="w-32 h-32 rounded-xl overflow-hidden glass-panel relative z-10"
          animate={{ 
            y: [-10, 10, -10],
            rotateX: [0, 15, -15, 0],
            rotateY: [0, 20, -20, 0]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {previewImage && (
            <img 
              src={previewImage} 
              alt="Processing" 
              className="w-full h-full object-cover opacity-80 mix-blend-screen" 
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
        </motion.div>
        
        {/* Energy Core Drop Shadow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-primary/20 blur-[50px] rounded-full animate-pulse-glow z-0"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-2xl font-semibold mb-2">Inflating to 3D</h2>
        <div className="h-6 overflow-hidden">
          <motion.p 
            key={statusText}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="text-secondary tracking-wide text-sm"
          >
            {statusText}
          </motion.p>
        </div>
        
        {/* Progress bar placeholder */}
        <div className="w-full h-1 bg-surface mt-6 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </div>
  );
}
