export interface CareLog {
  id: string;
  date: string;
  moisture: number;
  height: number;
  notes: string;
  photo?: string;
}

export interface Plant {
  id: string;
  name: string;
  species: string;
  room: string;
  image?: string;
  dateAdded: string;
  currentHeight: number;
  lastWatered: string;
  nextWater: string;
  lastFertilized: string;
  nextFertilize: string;
  moistureLevel: number;
  careLogs: CareLog[];
}
