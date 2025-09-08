import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import { MapboxOverlay } from "@deck.gl/mapbox";
import * as WeatherLayers from "weatherlayers-gl";
import { Protocol } from "pmtiles";

interface UseMapOptions {
  particleCount: number;
}

export const useMap = ({ particleCount }: UseMapOptions) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const deckOverlayRef = useRef<MapboxOverlay | null>(null);
  const currentImageRef = useRef<any>(null);

  // 地図の初期化
  useEffect(() => {
    const protocol = new Protocol();
    maplibregl.addProtocol("pmtiles", protocol.tile);

    const map = new maplibregl.Map({
      container: mapContainerRef.current!,
      style: "styles/style.json",
      center: [139, 36],
      zoom: 1,
      minZoom: 0,
      pitch: 0,
      hash: true,
    });

    mapRef.current = map;

    map.addControl(new maplibregl.NavigationControl(), "top-right");

    // 地図が読み込まれた後の処理
    map.on("load", async () => {
      // 緯度線を追加
      addLatitudeLines(map);
      
      // パーティクルレイヤーを追加
      await addParticleLayer(map, particleCount);
    });

    return () => {
      map.remove();
    };
  }, []);

  // 緯度線を追加する関数
  const addLatitudeLines = (map: maplibregl.Map) => {
    // 赤道ライン（緯度0度）
    const equatorLineData = {
      type: "Feature" as const,
      properties: {},
      geometry: {
        type: "LineString" as const,
        coordinates: [[-180, 0], [180, 0]],
      },
    };

    map.addSource("equator-line", {
      type: "geojson",
      data: equatorLineData,
    });

    map.addLayer({
      id: "equator-line-layer",
      type: "line",
      source: "equator-line",
      layout: {
        "line-join": "round",
        "line-cap": "round",
      },
      paint: {
        "line-color": "#ff0000",
        "line-width": 2,
        "line-opacity": 0.8,
      },
    });

    // 北緯8度線
    const north8LineData = {
      type: "Feature" as const,
      properties: {},
      geometry: {
        type: "LineString" as const,
        coordinates: [[-180, 8], [180, 8]],
      },
    };

    map.addSource("north8-line", {
      type: "geojson",
      data: north8LineData,
    });

    map.addLayer({
      id: "north8-line-layer",
      type: "line",
      source: "north8-line",
      layout: {
        "line-join": "round",
        "line-cap": "round",
      },
      paint: {
        "line-color": "#FFA500",
        "line-width": 2,
        "line-opacity": 0.8,
      },
    });
  };

  // パーティクルレイヤーを追加する関数
  const addParticleLayer = async (map: maplibregl.Map, numParticles: number) => {
    const currentImage = await WeatherLayers.loadTextureData("./img/current.png");
    currentImageRef.current = currentImage;

    const createParticleLayer = (particleCount: number) => {
      return new WeatherLayers.ParticleLayer({
        id: "particle",
        numParticles: particleCount,
        maxAge: 30,
        speedFactor: 300,
        width: 3.0,
        opacity: 0.05,
        image: currentImage,
        bounds: [-179.875, -89.875, 179.875, 89.875],
        imageUnscale: [-2.9, 2.3],
      });
    };

    const deckOverlay = new MapboxOverlay({
      interleaved: true,
      layers: [createParticleLayer(numParticles)],
    });

    deckOverlayRef.current = deckOverlay;
    map.addControl(deckOverlay);
  };

  // パーティクル数が変更された時にレイヤーを更新
  useEffect(() => {
    if (deckOverlayRef.current && currentImageRef.current) {
      const createParticleLayer = (numParticles: number) => {
        return new WeatherLayers.ParticleLayer({
          id: "particle",
          numParticles,
          maxAge: 30,
          speedFactor: 300,
          width: 3.0,
          opacity: 0.05,
          image: currentImageRef.current,
          bounds: [-179.875, -89.875, 179.875, 89.875],
          imageUnscale: [-2.9, 2.3],
        });
      };

      deckOverlayRef.current.setProps({
        layers: [createParticleLayer(particleCount)]
      });
    }
  }, [particleCount]);

  return { mapContainerRef, mapRef };
};
