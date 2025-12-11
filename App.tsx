import React, { useState } from 'react';
import { Scene } from './components/Scene';
import { UI } from './components/UI';

function App() {
  const [isTreeShape, setIsTreeShape] = useState(true);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      {/* 3D Scene Layer - Passing the state down */}
      <Scene isTreeShape={isTreeShape} />
      
      {/* UI Overlay Layer - Controlling the state */}
      <UI isTreeShape={isTreeShape} onToggleShape={() => setIsTreeShape(prev => !prev)} />
    </div>
  );
}

export default App;