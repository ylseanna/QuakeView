/* eslint-disable react-hooks/exhaustive-deps */
import TimelineSlider from "../interface/elements/timeline-slider";
interface Bounds {
  x: [Date, Date];
  y: [number, number];
}
interface ViewPortBounds {
  pixel: { x: [number, number]; y: [number, number] };
  coord: { x: [Date, Date]; y: [number, number] };
}

interface ViewStateMonitor {
  pixelPosition: [number, number];
  coordPosition: [Date, number];
  zoom: [number, number];
}

export default function StemPlot() {
  return <TimelineSlider heightToWidthRatio={0.2} />;
}
