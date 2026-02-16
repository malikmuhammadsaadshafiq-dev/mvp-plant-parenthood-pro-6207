"use client";

import { Droplets, Ruler, Calendar, Trash2, Sprout } from "lucide-react";
import { cn } from "@/lib/utils";
import { Plant } from "@/lib/types";

interface PlantCardProps {
  plant: Plant;
  onCareClick: () => void;
  onDelete: () => void;
  style?: React.CSSProperties;
}

export function PlantCard({ plant, onCareClick, onDelete, style }: PlantCardProps) {
  const isWaterDue = new Date(plant.nextWater) <= new Date();
  const daysUntilWater = Math.ceil((new Date(plant.nextWater).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div
      className="glass-card p-4 hover:bg-white/10 transition-all group"
      style={style}
    >
      <div className="aspect-square rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 mb-4 overflow-hidden relative">
        {plant.image ? (
          <img src={plant.image} alt={plant.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Sprout className="w-12 h-12 text-slate-700" />
          </div>
        )}
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onCareClick}
            className="p-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-violet-500/80 transition-colors cursor-pointer"
            title="Log care"
          >
            <Droplets className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-red-500/80 transition-colors cursor-pointer"
            title="Delete plant"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-medium text-white">{plant.name}</h3>
            <p className="text-xs text-slate-400">{plant.species}</p>
          </div>
          <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
            {plant.room}
          </span>
        </div>
        
        <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 border-t border-white/5">
          <div className="flex items-center gap-1">
            <Ruler className="w-3.5 h-3.5" />
            {plant.currentHeight}cm
          </div>
          <div className="flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5" />
            {plant.moistureLevel}%
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-xs">
          <Calendar className="w-3.5 h-3.5 text-slate-500" />
          <span className={cn(
            isWaterDue ? "text-amber-400" : "text-slate-400"
          )}>
            Water {isWaterDue ? "due now" : `in ${daysUntilWater} days`}
          </span>
        </div>
      </div>
    </div>
  );
}
