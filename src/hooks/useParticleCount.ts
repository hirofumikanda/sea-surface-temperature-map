import { useEffect, useState } from "react";
import { getParticleCount } from "../utils/constants";

export const useParticleCount = () => {
  const [particleCount, setParticleCount] = useState(() => 
    getParticleCount(window.innerWidth, window.innerHeight)
  );

  // 画面リサイズ時にパーティクル数を更新
  useEffect(() => {
    const handleResize = () => {
      const newParticleCount = getParticleCount(window.innerWidth, window.innerHeight);
      if (newParticleCount !== particleCount) {
        setParticleCount(newParticleCount);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [particleCount]);

  return particleCount;
};
