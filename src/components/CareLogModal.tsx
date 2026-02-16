"use client";

import { useState } from "react";
import { X, Camera } from "lucide-react";
import { cn } from "@/lib/utils";
import { Plant, CareLog } from "@/lib/types";

interface CareLogModalProps {
  plant: Plant;
  onClose: () => void;
  onSubmit: (log: CareLog) => void;
}

export function CareLogModal({ plant, onClose, onSubmit }: CareLogModalProps) {
  const [moisture, setMoisture] = useState(plant.moistureLevel);
  const [height, setHeight] = useState(plant.currentHeight);
  const [notes, setNotes] = useState("");
  const [photo, setPhoto] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (evt) => setPhoto(evt.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 400));
    
    onSubmit({
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      moisture,
      height,
      notes: notes.trim() || "Routine care",
      photo: photo || undefined
    });
    
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="glass-card w-full max-w-md">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div>
            <h2 className="font-semibold">Log Care</h2>
            <p className="text-xs text-slate-400">{plant.name}</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Soil Moisture Level (%)</label>
            <input
              type="range"
              min="0"
              max="100"
              value={moisture}
              onChange={(e) => setMoisture(Number(e.target.value))}
              className="w-full accent-violet-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>Dry (0%)</span>
              <span className="text-violet-400 font-medium">{moisture}%</span>
              <span>Saturated (100%)</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Current Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm focus:border-violet-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Progress Photo</label>
            <div className="border-2 border-dashed border-white/20 rounded-lg p-4 text-center hover:border-violet-500/50 transition-colors">
              {photo ? (
                <img src={photo} alt="Progress" className="w-full h-24 object-cover rounded-lg mb-2" />
              ) : (
                <Camera className="w-6 h-6 mx-auto text-slate-500 mb-1" />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                id="care-photo"
              />
              <label htmlFor="care-photo" className="cursor-pointer text-xs text-violet-400 hover:text-violet-300">
                {photo ? "Change photo" : "Add photo"}
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., New leaf unfurling, moved to brighter spot..."
              rows={3}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm focus:border-violet-500 outline-none resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-9 rounded-lg border border-white/10 text-sm font-medium hover:bg-white/5 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 h-9 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-sm font-medium shadow-lg shadow-violet-500/25 hover:from-violet-600 hover:to-fuchsia-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading && <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              Save Log
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
