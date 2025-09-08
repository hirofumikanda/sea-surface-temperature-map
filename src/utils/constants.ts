// 画面サイズに基づいてパーティクル数を決定する関数
export const getParticleCount = (width: number, height: number): number => {
  const screenArea = width * height;
  
  // 大画面: 1920x1080以上 (2,073,600px以上)
  if (screenArea >= 2073600) {
    return 10000;
  }
  // 中画面: 1280x720以上 (921,600px以上)  
  else if (screenArea >= 921600) {
    return 5000;
  }
  // 小画面: それ以下
  else {
    return 2000;
  }
};

// 海面水温の色スケール定義
export const temperatureColorScale = [
  { temp: -2, color: "rgb(59, 76, 192)" },
  { temp: 0, color: "rgb(68, 90, 204)" },
  { temp: 5, color: "rgb(79, 108, 214)" },
  { temp: 10, color: "rgb(91, 125, 223)" },
  { temp: 15, color: "rgb(102, 144, 233)" },
  { temp: 20, color: "rgb(122, 165, 238)" },
  { temp: 25, color: "rgb(144, 185, 231)" },
  { temp: 28, color: "rgb(250, 214, 165)" },
  { temp: 30, color: "rgb(245, 145, 100)" },
  { temp: 32, color: "rgb(231, 72, 59)" },
  { temp: 35, color: "rgb(180, 40, 40)" },
];
