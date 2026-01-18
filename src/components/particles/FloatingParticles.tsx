import React from 'react';
import FloatingDot from './FloatingDot';

export default function FloatingParticles() {
  return (
    <>
      {Array.from({ length: 6 }).map((_, index) => (
        <FloatingDot key={index} />
      ))}
    </>
  );
}
