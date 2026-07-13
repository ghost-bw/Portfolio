import React, { useEffect, useRef } from 'react';

const VantaBackground = ({ isDark }) => {
  const myRef = useRef(null);
  const vantaEffectRef = useRef(null);

  useEffect(() => {
    // If an effect already exists, destroy it before creating a new one
    // because we are switching between different effect types (Halo vs Clouds)
    if (vantaEffectRef.current) {
      vantaEffectRef.current.destroy();
      vantaEffectRef.current = null;
    }

    const initVanta = () => {
      if (isDark) {
        // Dark Mode: Halo Effect
        if (window.VANTA && window.VANTA.HALO) {
          vantaEffectRef.current = window.VANTA.HALO({
            el: myRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            backgroundColor: 0x020617,
            baseColor: 0x1e1b4b,
            amplitudeFactor: 1.5,
            size: 1.5,
          });
        }
      } else {
        // Light Mode: Clouds Effect
        if (window.VANTA && window.VANTA.CLOUDS) {
          vantaEffectRef.current = window.VANTA.CLOUDS({
            el: myRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            backgroundColor: 0xffffff,
            skyColor: 0x68719d,
            cloudColor: 0xadc1de,
            cloudShadowColor: 0x183550,
            sunColor: 0xff9919,
            sunGlareColor: 0xff6633,
            sunlightColor: 0xff9933,
          });
        }
      }
    };

    // Small timeout to ensure DOM and scripts are ready
    const timer = setTimeout(initVanta, 50);

    return () => {
      clearTimeout(timer);
      if (vantaEffectRef.current) {
        vantaEffectRef.current.destroy();
        vantaEffectRef.current = null;
      }
    };
  }, [isDark]); // Re-run whenever theme changes to switch effects

  return (
    <div 
      ref={myRef} 
      className="absolute top-0 left-0 w-full h-full -z-10"
    />
  );
};

export default VantaBackground;
