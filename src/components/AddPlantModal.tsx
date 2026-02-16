"use client";

import { useState } from "react";
import { X, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { askAI } from "@/lib/ai";
import { Plant } from "@/lib/types";

interface AddPlantModalProps {
  onClose: () => void;
  onAdd: (plant: Plant) => void;
}

export function AddPlantModal({ onClose, onAdd }: AddPlantModalProps) {
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [room, setRoom] = useState("");
  const [height, setHeight] = useState("");
  const [image, setImage] = useState<string>("");
  const [detecting, setDetecting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
      setErrors({ image: "Image must be under 5MB" });
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      const result = evt.target?.result as string;
      setImage(result);
      detectSpecies(result);
    };
    reader.readAsDataURL(file);
  };

  const detectSpecies = async (imageData: string) => {
    setDetecting(true);
    try {
      const result = await askAI(
        "Identify this houseplant species from the image. Respond with just the common name and scientific name, e.g., 'Monstera Deliciosa'. If unsure, say 'Unknown Plant'.",
        "You are a botanist specializing in houseplants. Identify plants accurately and concisely."
      );
      if (result && result !== "Unknown Plant") {
        setSpecies(result);
      }
    } catch (e) {
      console.error("AI detection failed", e);
    } finally {
      setDetecting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    
    if (!name.trim()) newErrors.name = "Name is required";
    if (!species.trim()) newErrors.species = "Species is required";
    if (!room.trim()) newErrors.room = "Room is required";
    if (!height || isNaN(Number(height))) newErrors.height = "Valid height required";
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    const nextWater = new Date();
    nextWater.setDate(nextWater.getDate() + 7);

    onAdd({
      id: Math.random().toString(36).substr(2, 9),
      name: name.trim(),
      species: species.trim(),
      room: room.trim(),
      image: image || undefined,
      dateAdded: today,
      currentHeight: Number(height),
      lastWatered: today,
      nextWater: nextWater.toISOString().split('T')[0],
      lastFertilized: today,
      nextFertilize: new Date(nextWater.getFullYear(), nextWater.getMonth() + 3, nextWater.getDate()).toISOString().split('T')[0],
      moistureLevel: 50,
      careLogs: []
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="glass-card w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h2 className="font-semibold">Add New Plant</h2>
          <button 
            onClick={onClose} 
            className="p-1 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Photo</label>
            <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-violet-500/50 transition-colors">
              {image ? (
                <div className="relative">
                  <img src={image} alt="Preview" className="w-full h-32 object-cover rounded-lg" />
                  <button
                    type="button"
                    onClick={() => setImage("")}
                    className="absolute top-2 right-2 p-1 bg-black/50 rounded-full hover:bg-black/70 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="w-8 h-8 mx-auto text-slate-500 mb-2" />
                  <p className="text-sm text-slate-400">Drop photo or click to browse</p>
                  <p className="text-xs text-slate-600 mt-1">AI will auto-detect species</p>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="plant-photo"
              />
              <label htmlFor="plant-photo" className="cursor-pointer block mt-2 text-xs text-violet-400 hover:text-violet-300">
                {detecting ? "Analyzing..." : "Select image"}
              </label>
              {errors.image && <p className="text-xs text-red-400 mt-1">{errors.image}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Plant Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Monty"
              className={cn(
                "w-full h-9 px-3 rounded-lg bg-white/5 border text-sm outline-none transition-all",
                errors.name ? "border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-white/10 focus:border-violet-500"
              )}
            />
            {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Species</label>
            <input
              type="text"
              value={species}
              onChange={(e) => setSpecies(e.target.value)}
              placeholder="e.g., Monstera Deliciosa"
              className={cn(
                "w-full h-9 px-3 rounded-lg bg-white/5 border text-sm outline-none transition-all",
                errors.species ? "border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-white/10 focus:border-violet-500"
              )}
            />
            {detecting && <p className="text-xs text-violet-400 mt-1 flex items-center gap-1"><span className="animate-pulse">●</span> Auto-detecting...</p>}
            {errors.species && <p className="text-xs text-red-400 mt-1">{errors.species}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Room</label>
            <select
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className={cn(
                "w-full h-9 px-3 rounded-lg bg-white/5 border text-sm outline-none transition-all",
                errors.room ? "border-red-500" : "border-white/10 focus:border-violet-500"
              )}
            >
              <option value="">Select room...</option>
              <option value="Living Room">Living Room</option>
              <option value="Bedroom">Bedroom</option>
              <option value="Kitchen">Kitchen</option>
              <option value="Bathroom">Bathroom</option>
              <option value="Office">Office</option>
              <option value="Hallway">Hallway</option>
              <option value="Sunroom">Sunroom</option>
            </select>
            {errors.room && <p className="text-xs text-red-400 mt-1">{errors.room}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Current Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="e.g., 45"
              className={cn(
                "w-full h-9 px-3 rounded-lg bg-white/5 border text-sm outline-none transition-all",
                errors.height ? "border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-white/10 focus:border-violet-500"
              )}
            />
            {errors.height && <p className="text-xs text-red-400 mt-1">{errors.height}</p>}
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
              className="flex-1 h-9 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-sm font-medium shadow-lg shadow-violet-500/25 hover:from-violet-600 hover:to-fuchsia-600 transition-all cursor-pointer"
            >
              Add Plant
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
