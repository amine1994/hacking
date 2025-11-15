import React, { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import './App.css';

function CarModel({ color }) {
  const meshRef = useRef();
  
  // Create a simple car using basic geometries
  return (
    <group ref={meshRef} position={[0, -0.5, 0]}>
      {/* Car body */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[2, 0.8, 4]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Car roof */}
      <mesh position={[0, 1.1, -0.3]} castShadow>
        <boxGeometry args={[1.6, 0.6, 2]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Windshield */}
      <mesh position={[0, 1.1, 0.7]} castShadow>
        <boxGeometry args={[1.5, 0.5, 0.1]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.3} metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Rear window */}
      <mesh position={[0, 1.1, -1.3]} castShadow>
        <boxGeometry args={[1.5, 0.5, 0.1]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.3} metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Wheels */}
      <group>
        {/* Front left wheel */}
        <mesh position={[-0.9, 0, 1.2]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
        </mesh>
        
        {/* Front right wheel */}
        <mesh position={[0.9, 0, 1.2]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
        </mesh>
        
        {/* Rear left wheel */}
        <mesh position={[-0.9, 0, -1.2]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
        </mesh>
        
        {/* Rear right wheel */}
        <mesh position={[0.9, 0, -1.2]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
        </mesh>
      </group>
      
      {/* Headlights */}
      <mesh position={[-0.6, 0.5, 2.05]}>
        <boxGeometry args={[0.3, 0.2, 0.1]} />
        <meshStandardMaterial color="#FFFF99" emissive="#FFFF99" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.6, 0.5, 2.05]}>
        <boxGeometry args={[0.3, 0.2, 0.1]} />
        <meshStandardMaterial color="#FFFF99" emissive="#FFFF99" emissiveIntensity={0.5} />
      </mesh>
      
      {/* Taillights */}
      <mesh position={[-0.6, 0.5, -2.05]}>
        <boxGeometry args={[0.3, 0.2, 0.1]} />
        <meshStandardMaterial color="#FF0000" emissive="#FF0000" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0.6, 0.5, -2.05]}>
        <boxGeometry args={[0.3, 0.2, 0.1]} />
        <meshStandardMaterial color="#FF0000" emissive="#FF0000" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function Scene({ carColor }) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[5, 3, 5]} fov={50} />
      <OrbitControls 
        enableZoom={true} 
        enablePan={false}
        minDistance={3}
        maxDistance={15}
        maxPolarAngle={Math.PI / 2}
      />
      
      <ambientLight intensity={0.4} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <spotLight position={[-10, 10, -5]} intensity={0.5} />
      
      <Suspense fallback={null}>
        <CarModel color={carColor} />
        <Environment preset="sunset" />
      </Suspense>
      
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.3} roughness={0.7} />
      </mesh>
    </>
  );
}

function App() {
  const [carColor, setCarColor] = useState('#3b82f6');

  const colors = [
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Black', value: '#1a1a1a' },
    { name: 'White', value: '#f5f5f5' },
    { name: 'Silver', value: '#9ca3af' },
    { name: 'Green', value: '#10b981' },
  ];

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">VELOCITY MOTORS</div>
        <nav className="nav">
          <a href="#models">Models</a>
          <a href="#customize">Customize</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Experience the Future</h1>
          <p className="hero-subtitle">Luxury meets performance in our latest collection</p>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="canvas-container">
        <Canvas shadows>
          <Scene carColor={carColor} />
        </Canvas>
        
        {/* Controls Overlay */}
        <div className="controls-hint">
          <p>🖱️ Drag to rotate • Scroll to zoom</p>
        </div>
      </div>

      {/* Color Selector */}
      <div className="color-selector">
        <h3>Choose Your Color</h3>
        <div className="color-options">
          {colors.map((color) => (
            <button
              key={color.value}
              className={`color-button ${carColor === color.value ? 'active' : ''}`}
              style={{ backgroundColor: color.value }}
              onClick={() => setCarColor(color.value)}
              title={color.name}
            >
              {carColor === color.value && <span className="checkmark">✓</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Electric Power</h3>
          <p>Zero emissions, maximum performance with our advanced electric drivetrain</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🛡️</div>
          <h3>Advanced Safety</h3>
          <p>State-of-the-art safety features to protect what matters most</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🎯</div>
          <h3>Precision Engineering</h3>
          <p>Crafted with meticulous attention to every detail</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🌟</div>
          <h3>Luxury Interior</h3>
          <p>Premium materials and cutting-edge technology in perfect harmony</p>
        </div>
      </section>

      {/* Specs Section */}
      <section className="specs">
        <h2>Technical Specifications</h2>
        <div className="specs-grid">
          <div className="spec-item">
            <div className="spec-value">0-60 mph</div>
            <div className="spec-label">2.9 seconds</div>
          </div>
          <div className="spec-item">
            <div className="spec-value">400 miles</div>
            <div className="spec-label">Range</div>
          </div>
          <div className="spec-item">
            <div className="spec-value">750 hp</div>
            <div className="spec-label">Power</div>
          </div>
          <div className="spec-item">
            <div className="spec-value">200 mph</div>
            <div className="spec-label">Top Speed</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Drive the Future?</h2>
        <p>Schedule a test drive and experience the revolution</p>
        <button className="cta-button">Book Test Drive</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>VELOCITY MOTORS</h4>
            <p>Redefining automotive excellence since 2025</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <a href="#models">Models</a>
            <a href="#dealers">Find a Dealer</a>
            <a href="#support">Support</a>
          </div>
          <div className="footer-section">
            <h4>Connect</h4>
            <a href="#facebook">Facebook</a>
            <a href="#twitter">Twitter</a>
            <a href="#instagram">Instagram</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Velocity Motors. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
