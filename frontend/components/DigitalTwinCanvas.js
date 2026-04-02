import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  PerspectiveCamera, 
  OrbitControls, 
  Text, 
  Float, 
  Grid, 
  ContactShadows, 
  PresentationControls, 
  Environment,
  MeshDistortMaterial
} from '@react-three/drei';
import * as THREE from 'three';

const MachineObject = ({ id, position, label, color, isCritical, onClick, isSelected }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      if (id === 'Fan_1') {
        meshRef.current.rotation.y += delta * 5.0; // Simulate mechanical spin
      } else {
        meshRef.current.rotation.y += delta * 0.4;
      }
    }
  });

  return (
    <group 
      position={position} 
      onClick={() => onClick(id)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Float speed={2.5} rotationIntensity={0.2} floatIntensity={1.5}>
        <mesh ref={meshRef}>
          <boxGeometry args={[1, 1, 1]} />
          {isSelected || hovered ? (
            <MeshDistortMaterial 
              color={isSelected ? '#E4F222' : '#4dff88'} 
              speed={2} 
              distort={0.2} 
              metalness={0.9} 
              emissive={isSelected ? '#E4F222' : '#4dff88'} 
              emissiveIntensity={2} 
              transparent
              opacity={0.9}
            />
          ) : (
            <meshStandardMaterial 
              color={color} 
              metalness={0.9} 
              roughness={0.3} 
            />
          )}
        </mesh>
      </Float>
      
      <Text
        position={[0, 1.3, 0]}
        fontSize={0.25}
        color={isSelected ? "#E4F222" : "#ffffff"}
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/outfit/v11/QIdPreRD6AdE6EFz75_1KbeV.woff2"
      >
        {label}
      </Text>
      
      {(isSelected || hovered) && (
        <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.7, 0.8, 32]} />
          <meshBasicMaterial color={isSelected ? "#E4F222" : "#4dff88"} transparent opacity={0.6} />
        </mesh>
      )}
    </group>
  );
};

const DigitalTwinCanvas = ({ onObjectSelect, selectedId }) => {
  return (
    <div style={{ width: '100%', height: '100%', cursor: 'crosshair', background: '#05070a' }}>
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[6, 4, 10]} fov={30} />
        <OrbitControls makeDefault enableDamping dampingFactor={0.05} minDistance={5} maxDistance={20} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={3} color="#E4F222" />
        <spotLight position={[-10, 15, 10]} angle={0.25} penumbra={1} intensity={5} color="#7000ff" />
        <PresentationControls global config={{ mass: 2, tension: 500 }} snap={{ mass: 4, tension: 1500 }} speed={1.5}>
          <Environment preset="city" />
          <MachineObject id="Fan_1" position={[-2.5, 0, 0]} label="Industrial-Fan-01" color="#12161e" onClick={onObjectSelect} isSelected={selectedId === 'Fan_1'} />
          <MachineObject id="Sensor_Vib_1" position={[0, 0, 0]} label="Telemetry-Sensor" color="#12161e" onClick={onObjectSelect} isSelected={selectedId === 'Sensor_Vib_1'} />
          <MachineObject id="Battery_Pack" position={[2.5, 0, 0]} label="Energy-Store-A" color="#12161e" onClick={onObjectSelect} isSelected={selectedId === 'Battery_Pack'} />
        </PresentationControls>
        <Grid infiniteGrid fadeDistance={25} fadeStrength={15} sectionColor="#E4F222" cellColor="#1a1c25" />
        <ContactShadows position={[0, -1.2, 0]} opacity={0.6} scale={20} blur={2} far={4.5} />
        <fog attach="fog" args={['#05070a', 15, 25]} />
      </Canvas>
    </div>
  );
};

export default DigitalTwinCanvas;
