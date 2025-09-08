# Sea Surface Temperature Map - AI Agent Guide

## Project Overview
This is a React-based interactive map application that visualizes sea surface temperature data using MapLibre GL, PMTiles, and Deck.GL. The app displays NOAA Global RTOFS temperature data with animated weather particle layers and latitude reference lines.

## Architecture & Key Components

### Core Stack
- **React 19** + **TypeScript** + **Vite** - Modern React setup with full TypeScript coverage
- **MapLibre GL** - Vector/raster map rendering engine (open-source alternative to Mapbox)
- **PMTiles** - Efficient tile format for serving raster data without a tile server
- **Deck.GL + WeatherLayers-GL** - Particle system for animated weather visualization
- **@deck.gl/mapbox** - Integration layer between Deck.GL and MapLibre

### Critical File Structure
- `src/components/MapView.tsx` - Main map component with MapLibre, PMTiles, particle layers, and GeoJSON overlays
- `public/styles/style.json` - MapLibre style definition with raster source configuration
- `public/data/sea-surface-temperature.pmtiles` - Temperature data in PMTiles format
- `public/img/current.png` - Weather data texture for particle animation
- `public/font/` - Custom font glyphs for map labels (Noto Sans variants)

## Development Patterns

### Map Initialization with Particle Layers
```typescript
// 1. Register PMTiles protocol before creating map
const protocol = new Protocol();
maplibregl.addProtocol("pmtiles", protocol.tile);

// 2. Load weather texture data asynchronously
const currentImage = await WeatherLayers.loadTextureData("./img/current.png");

// 3. Create Deck.GL overlay with particle layer
const deckOverlay = new MapboxOverlay({
  interleaved: true,
  layers: [
    new WeatherLayers.ParticleLayer({
      id: "particle",
      numParticles: 5000,
      maxAge: 30,
      speedFactor: 300,
      width: 3.0,
      opacity: 0.05,
      image: currentImage,
      bounds: [-179.875, -89.875, 179.875, 89.875],
      imageUnscale: [-2.9, 2.3],
    }),
  ],
});
```

### GeoJSON Overlay Pattern
```typescript
// Add latitude reference lines via map.on("load") callback
map.on("load", async () => {
  // Define line coordinates
  const lineData = {
    type: "Feature" as const,
    properties: {},
    geometry: {
      type: "LineString" as const,
      coordinates: [[-180, latitude], [180, latitude]]
    }
  };
  
  // Add source and layer
  map.addSource("line-id", { type: "geojson", data: lineData });
  map.addLayer({
    id: "line-layer-id",
    type: "line",
    source: "line-id",
    paint: { "line-color": "#colorcode", "line-width": 2, "line-opacity": 0.8 }
  });
});
```

### Asset Organization
- **Weather textures** go in `public/img/` - loaded via `WeatherLayers.loadTextureData()`
- **PMTiles files** go in `public/data/` - accessed via pmtiles:// protocol
- **Map styles** in `public/styles/` - referenced as relative paths
- **Fonts** organized by family in `public/font/{fontstack}/` with Unicode ranges

### Key Dependencies
- `weatherlayers-gl` - Provides ParticleLayer for animated weather visualization
- `@deck.gl/mapbox` - Required for MapboxOverlay integration with MapLibre
- Navigation controls positioned at `top-right` (not bottom-right)

## Component Architecture
- Single-page app: `App.tsx` → `MapView.tsx`
- MapView handles all map initialization, particle systems, and GeoJSON overlays
- Color scale legend rendered as positioned React component overlay
- Async loading pattern for weather textures in map.on("load") callback

## GitHub Pages Deployment
- Vite config uses `base: "/sea-surface-temperature-map/"` for GitHub Pages
- Build command: `npm run build` (includes TypeScript compilation)
- Deploy workflow: `npm run deploy` (uses gh-pages package)

## When Adding Features
- **Particle layers**: Load texture data with `WeatherLayers.loadTextureData()`, add to Deck.GL overlay
- **Map overlays**: Use GeoJSON sources/layers within `map.on("load")` callback
- **Style changes**: Update `public/styles/style.json` for base map styling
- **Weather data**: Place image assets in `public/img/` for particle system access
