export type Earthquake = {
  id: string;
  dt: string;
  t: number;
  mag: number;
  dep: number;
  lon: number;
  lat: number;
  [key: string]: number | string;
};
