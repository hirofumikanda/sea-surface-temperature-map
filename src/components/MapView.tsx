import React from "react";
import { useMap } from "../hooks/useMap";
import { useParticleCount } from "../hooks/useParticleCount";
import TemperatureLegend from "./TemperatureLegend";
import "../styles/map.css";

const MapView: React.FC = () => {
  const particleCount = useParticleCount();
  const { mapContainerRef } = useMap({ particleCount });

  return (
    <>
      <div 
        ref={mapContainerRef} 
        style={{ width: "100%", height: "100vh" }} 
      />
      <TemperatureLegend />
    </>
  );
};

export default MapView;
