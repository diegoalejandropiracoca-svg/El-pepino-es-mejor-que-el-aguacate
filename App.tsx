
import React, { useState, useEffect, useCallback, useRef } from 'react';
import FloatingHearts from './components/FloatingHearts';

const App: React.FC = () => {
  const [accepted, setAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [yesScale, setYesScale] = useState(1);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  // Randomly position the "No" button initially
  useEffect(() => {
    if (!accepted) {
      const x = Math.random() * (window.innerWidth - 150);
      const y = Math.random() * (window.innerHeight - 150);
      setNoButtonPos({ x, y });
    }
  }, [accepted]);

  const moveNoButton = useCallback(() => {
    // Generate a new position that is not too close to the current one
    const padding = 100;
    const newX = Math.random() * (window.innerWidth - padding * 2) + padding;
    const newY = Math.random() * (window.innerHeight - padding * 2) + padding;
    
    setNoButtonPos({ x: newX, y: newY });
    setYesScale(prev => Math.min(prev + 0.15, 3)); // El botón "Sí" crece
  }, []);

  const handleYes = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-rose-50 overflow-hidden p-6 text-center">
        <FloatingHearts />
        
        <div className="z-10 bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl border-4 border-rose-200 max-w-2xl transform transition-all duration-700 scale-100 opacity-100">
          <div className="mb-6 flex justify-center">
            <i className="fa-solid fa-heart-pulse text-rose-500 text-6xl md:text-8xl animate-bounce"></i>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-rose-600 mb-6 font-serif italic">
            Sabía que dirías que sí.
          </h1>
          
          <div className="text-xl md:text-2xl font-medium text-rose-700 mb-8 space-y-4 italic font-serif leading-relaxed">
            <p>Mentiras… solo quería decirte que amo verte sonreir.</p>
            <p>Aunque la verdad, con solo ver tus labios ya me provocas.</p>
            <p>Te mando un beso cargado de todo lo que me haces sentir…. tú ya sabes cuánto.</p>
            <p className="font-bold text-rose-600 mt-4">Ten un lindo día</p>
          </div>

          <div className="mt-8">
             <button 
              onClick={() => window.location.reload()}
              className="text-rose-400 hover:text-rose-600 text-sm underline transition-colors"
            >
              Volver al inicio
            </button>
          </div>
        </div>

        {/* Efecto de confeti con corazones extra */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => (
             <i 
               key={i} 
               className={`fa-solid fa-heart text-rose-${300 + (i % 3) * 100} absolute animate-ping`}
               style={{
                 left: `${Math.random() * 100}%`,
                 top: `${Math.random() * 100}%`,
                 fontSize: `${20 + Math.random() * 40}px`,
                 animationDelay: `${Math.random() * 2}s`,
                 animationDuration: `${2 + Math.random() * 2}s`
               }}
             />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-rose-50 p-4">
      <FloatingHearts />

      <div className="z-10 text-center mb-12">
        <div className="mb-6 flex justify-center">
          <img 
            src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop" 
            alt="Pepinos frescos" 
            className="rounded-2xl shadow-xl border-4 border-white transform -rotate-2 hover:rotate-0 transition-transform duration-500 w-64 h-48 object-cover bg-white"
          />
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-rose-600 drop-shadow-sm px-4 leading-tight">
          ¿Aceptas que el pepino es mejor topping que el aguacate?
        </h1>
        <p className="text-rose-400 mt-6 text-xl font-medium">
          Di que sí, sé que te mueres de ganas
        </p>
      </div>

      <div className="flex items-center justify-center gap-8 md:gap-16 z-10 w-full max-w-xl">
        {/* Botón Sí */}
        <button
          onClick={handleYes}
          style={{ transform: `scale(${yesScale})` }}
          className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-rose-300 transition-all duration-300 text-2xl active:scale-95 z-20"
        >
          ¡SÍ!
        </button>

        {/* Botón No (Escurridizo) */}
        <button
          ref={noButtonRef}
          onMouseEnter={moveNoButton}
          onMouseOver={moveNoButton}
          onClick={moveNoButton}
          style={{
            position: 'absolute',
            left: `${noButtonPos.x}px`,
            top: `${noButtonPos.y}px`,
            transition: 'all 0.15s ease-out',
          }}
          className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-4 px-10 rounded-full shadow-md text-2xl z-20 whitespace-nowrap"
        >
          No 😢
        </button>
      </div>

      {/* Texto de ayuda */}
      <div className="absolute bottom-10 left-0 right-0 text-center text-rose-300 text-xs italic pointer-events-none px-4">
        Pista: El botón de "No" es un poco tímido hoy...
      </div>
    </div>
  );
};

export default App;
