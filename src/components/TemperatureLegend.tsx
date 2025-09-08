import React from "react";
import { temperatureColorScale } from "../utils/constants";

const TemperatureLegend: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: "20px",
        left: "20px",
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        borderRadius: "8px",
        padding: "16px",
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
        fontSize: "12px",
        fontFamily: "sans-serif",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          fontWeight: "bold",
          marginBottom: "8px",
          fontSize: "14px",
        }}
      >
        海面水温 (°C)
      </div>
      {temperatureColorScale.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "4px",
          }}
        >
          <div
            style={{
              width: "20px",
              height: "16px",
              backgroundColor: item.color,
              marginRight: "8px",
              border: "1px solid rgba(0, 0, 0, 0.2)",
            }}
          />
          <span>{item.temp}°C</span>
        </div>
      ))}
    </div>
  );
};

export default TemperatureLegend;
