"use client";

import { useState, useEffect } from "react";
import { 
  Sprout, 
  Droplets, 
  Calendar, 
  Plus, 
  Search, 
  Home,
  BarChart3,
  Settings,
  Check,
  AlertCircle,
  Upload,
  Leaf,
  Ruler,
  User,
  Sun,
  Moon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Plant, CareLog } from "@/lib/types";
import { PlantCard } from "@/components/PlantCard";
import { AddPlantModal } from "@/components/AddPlantModal";
import { CareLogModal } from "@/components/CareLogModal";

export default function PlantDashboard() {
  const [activeTab, setActiveTab] = useState<"home" | "dashboard" | "settings">("home");
  const [plants, setPlants] = useState<Plant[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "date" | "height">("date");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{message: string; type: "success" | "error"} | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCareModal, setShowCareModal] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [userName, setUserName] = useState("Plant Parent");
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("plants");
    const savedUser = localStorage.getItem("userSettings");
    
    if (saved) {
      try {
        setPlants(JSON.parse(saved));
      } catch {
        initializeDefaultPlants();
      }
    } else {
      initializeDefaultPlants();
    }
    
    if (savedUser) {
      try {
        const settings = JSON.parse(savedUser);
        setUserName(settings.name || "Plant Parent");
        setDarkMode(settings.darkMode ?? true);
      } catch {}
    }
    
    setTimeout(() => setLoading(false), 800);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem("plants", JSON.stringify(plants));
    }
  }, [plants, loading]);

  useEffect(() => {
    localStorage.setItem("userSettings", JSON.stringify({ name: userName, darkMode }));
  }, [userName, darkMode]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const initializeDefaultPlants = () => {
    const defaultPlants: Plant[] = [
      {
        id: "1",
        name: "Monty",
        species: "Monstera Deliciosa",
        room: "Living Room",
        dateAdded: "2023-09-15",
        currentHeight: 85,
        lastWatered: "2024-03-10",
        nextWater: "2024-03-17",
        lastFertilized: "2024-02-15",
        nextFertilize: "2024-05-15",
        moistureLevel: 65,
        careLogs: [{ id: "c1", date: "2024-03-10", moisture: 65, height: 85, notes: "Looking healthy, new leaf unfurling" }]
      },
      {
        id: "2",
        name: "Fiona",
        species: "Fiddle Leaf Fig",
        room: "Bedroom",
        dateAdded: "2023-08-20",
        currentHeight: 120,
        lastWatered: "2024-03-08",
        nextWater: "2024-03-15",
        lastFertilized: "2024-02-20",
        nextFertilize: "2024-05-20",
        moistureLevel: 45,
        careLogs: [{ id: "c2", date: "2024-03-08", moisture: 45, height: 120, notes: "Dropped one lower leaf, moved to brighter spot" }]
      },
      {
        id: "3",
        name: "Spike",
        species: "Snake Plant",
        room: "Office",
        dateAdded: "2023-10-05",
        currentHeight: 45,
        lastWatered: "2024-03-05",
        nextWater: "2024-03-26",
        lastFertilized: "2024-01-10",
        nextFertilize: "2024-04-10",
        moistureLevel: 20,
        careLogs: [{ id: "c3", date: "2024-03-05", moisture: 20, height: 45, notes: "Very drought tolerant, soil completely dry" }]
      },
      {
        id: "4",
        name: "Marble",
        species: "Pothos Marble Queen",
        room: "Kitchen",
        dateAdded: "2023-11-12",
        currentHeight: 30,
        lastWatered: "2024-03-12",
        nextWater: "2024-03-19",
        lastFertilized: "2024-03-01",
        nextFertilize: "2024-04-01",
        moistureLevel: 70,
        careLogs: [{ id: "c4", date: "2024-03-12", moisture: 70, height: 30, notes: "Trailing nicely over the cabinet" }]
      },
      {
        id: "5",
        name: "Zara",
        species: "ZZ Plant",
        room: "Hallway",
        dateAdded: "2023-07-30",
        currentHeight: 60,
        lastWatered: "2024-03-01",
        nextWater: "2024-03-29",
        lastFertilized: "2024-02-01",
        nextFertilize: "2024-05-01",
        moistureLevel: 30,
        careLogs: [{ id: "c5", date: "2024-03-01", moisture: 30, height: 60, notes: "Low light champion, barely needs attention" }]
      },
      {
        id: "6",
        name: "Ruby",
        species: "Rubber Plant",
        room: "Living Room",
        dateAdded: "2023-09-01",
        currentHeight: 95,
        lastWatered: "2024-03-09",
        nextWater: "2024-03-16",
        lastFertilized: "2024-02-25",
        nextFertilize: "2024-05-25",
        moistureLevel: 55,
        careLogs: [{ id: "c6", date: "2024-03-09", moisture: 55, height: 95, notes: "Leaves are glossy and dark burgundy" }]
      },
      {
        id: "7",
        name: "Lily",
        species: "Peace Lily",
        room: "Bathroom",
        dateAdded: "2023-12-10",
        currentHeight: 40,
        lastWatered: "2024-03-11",
        nextWater: "2024-03-14",
        lastFertilized: "2024-03-05",
        nextFertilize: "2024-04-05",
        moistureLevel: 80,
        careLogs: [{ id: "c7", date: "2024-03-11", moisture: 80, height: 40, notes: "Humidity from shower helps, flowers blooming" }]
      },
      {
        id: "8",
        name: "Spidey",
        species: "Spider Plant",
        room: "Bedroom",
        dateAdded: "2023-10-20",
        currentHeight: 25,
        lastWatered: "2024-03-07",
        nextWater: "2024-03-14",
        lastFertilized: "2024-02-28",
        nextFertilize: "2024-05-28",
        moistureLevel: 60,
        careLogs: [{ id: "c8", date: "2024-03-07", moisture: 60, height: 25, notes: "Producing lots of babies, might propagate soon" }]
      },
      {
        id: "9",
        name: "Birdie",
        species: "Bird of Paradise",
        room: "Sunroom",
        dateAdded: "2023-06-15",
        currentHeight: 150,
        lastWatered: "2024-03-06",
        nextWater: "2024-03-13",
        lastFertilized: "2024-03-01",
        nextFertilize: "2024-04-01",
        moistureLevel: 50,
        careLogs: [{ id: "c9", date: "2024-03-06", moisture: 50, height: 150, notes: "Needs staking, getting top heavy" }]
      },
      {
        id: "10",
        name: "Polly",
        species: "Alocasia Polly",
        room: "Office",
        dateAdded: "2024-01-15",
        currentHeight: 35,
        lastWatered: "2024-03-13",
        nextWater: "2024-03-16",
        lastFertilized: "2024-03-10",
        nextFertilize: "2024-04-10",
        moistureLevel: 75,
        careLogs: [{ id: "c10", date: "2024-03-13", moisture: 75, height: 35, notes: "Dramatic as always, loves the humidity tray" }]
      },
      {
        id: "11",
        name: "Princess",
        species: "Philodendron Pink Princess",
        room: "Living Room",
        dateAdded: "2023-11-05",
        currentHeight: 55,
        lastWatered: "2024-03-04",
        nextWater: "2024-03-11",
        lastFertilized: "2024-02-20",
        nextFertilize: "2024-05-20",
        moistureLevel: 40,
        careLogs: [{ id: "c11", date: "2024-03-04", moisture: 40, height: 55, notes: "New pink variegation showing on latest leaf" }]
      },
      {
        id: "12",
        name: "Orb",
        species: "Calathea Orbifolia",
        room: "Bedroom",
        dateAdded: "2023-12-01",
        currentHeight: 40,
        lastWatered: "2024-03-14",
        nextWater: "2024-03-17",
        lastFertilized: "2024-03-01",
        nextFertilize: "2024-04-01",
        moistureLevel: 85,
        careLogs: [{ id: "c12", date: "2024-03-14", moisture: 85, height: 40, notes: "Praying nicely at night, patterns looking crisp" }]
      }
    ];
    setPlants(defaultPlants);
  };

  const filteredPlants = plants
    .filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.room.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "height") return b.currentHeight - a.currentHeight;
      return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    });

  const needsWaterCount = plants.filter(p => new Date(p.nextWater) <= new Date()).length;
  const totalPlants = plants.length;
  const avgHeight = plants.length ? Math.round(plants.reduce((acc, p) => acc + p.currentHeight, 0) / plants.length) : 0;

  const handleDelete = (id: string) => {
    setPlants(prev => prev.filter(p => p.id !== id));
    setToast({ message: "Plant removed successfully", type: "success" });
  };

  const handleAddPlant = (plant: Plant) => {
    setPlants(prev => [...prev, plant]);
    setShowAddModal(false);
    setToast({ message: "Plant added to your collection", type: "success" });
  };

  const handleCareSubmit = (plantId: string, log: CareLog) => {
    setPlants(prev => prev.map(p => {
      if (p.id === plantId) {
        const newHeight = log.height || p.currentHeight;
        const daysUntilWater = log.moisture < 30 ? 2 : log.moisture < 60 ? 7 : 14;
        const nextWater = new Date();
        nextWater.setDate(nextWater.getDate() + daysUntilWater);
        
        return {
          ...p,
          currentHeight: newHeight,
          moistureLevel: log.moisture,
          lastWatered: new Date().toISOString().split('T')[0],
          nextWater: nextWater.toISOString().split('T')[0],
          careLogs: [...p.careLogs, log]
        };
      }
      return p;
    }));
    setShowCareModal(false);
    setToast({ message: "Care log updated", type: "success" });
  };

  const exportData = () => {
    const dataStr = JSON.stringify(plants, null, 2);
    navigator.clipboard.writeText(dataStr);
    setToast({ message: "Plant data copied to clipboard", type: "success" });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white/10"></div>
          <div className="w-48 h-4 rounded bg-white/10"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      <nav className="sticky top-0 z-50 h-14 border-b border-white/10 bg-slate-900/80 backdrop-blur-xl">
        <div className="max-w-[1080px] mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sprout className="w-6 h-6 text-violet-400" />
            <span className="font-semibold text-lg tracking-tight">Plant Parenthood Pro</span>
          </div>
          
          <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1">
            <button
              onClick={() => setActiveTab("home")}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer",
                activeTab === "home" ? "bg-violet-500/20 text-violet-300" : "text-slate-400 hover:text-white"
              )}
            >
              <Home className="w-4 h-4 inline mr-1.5" />
              Home
            </button>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer",
                activeTab === "dashboard" ? "bg-violet-500/20 text-violet-300" : "text-slate-400 hover:text-white"
              )}
            >
              <BarChart3 className="w-4 h-4 inline mr-1.5" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer",
                activeTab === "settings" ? "bg-violet-500/20 text-violet-300" : "text-slate-400 hover:text-white"
              )}
            >
              <Settings className="w-4 h-4 inline mr-1.5" />
              Settings
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1080px] mx-auto px-4 py-6 animate-fade-in">
        {activeTab === "home" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-balance">My Jungle</h1>
                <p className="text-slate-400 text-sm mt-1">{totalPlants} plants thriving under your care</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white text-sm font-medium shadow-lg shadow-violet-500/25 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Plant
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search plants, species, or rooms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-10 pr-4 rounded-lg bg-white/5 border border-white/10 text-sm placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm focus:border-violet-500 outline-none cursor-pointer"
              >
                <option value="date">Added Recently</option>
                <option value="name">Name A-Z</option>
                <option value="height">Height</option>
              </select>
            </div>

            {filteredPlants.length === 0 ? (
              <div className="text-center py-16 glass-card">
                <Leaf className="w-12 h-12 mx-auto text-slate-600 mb-4" />
                <h3 className="text-lg font-medium text-slate-300">No plants found</h3>
                <p className="text-slate-500 text-sm mt-1 mb-4">Add your first plant to start tracking</p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2 rounded-lg bg-violet-500/20 text-violet-300 text-sm font-medium hover:bg-violet-500/30 transition-colors cursor-pointer"
                >
                  Add Your First Plant
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlants.map((plant, idx) => (
                  <PlantCard
                    key={plant.id}
                    plant={plant}
                    onCareClick={() => {
                      setSelectedPlant(plant);
                      setShowCareModal(true);
                    }}
                    onDelete={() => handleDelete(plant.id)}
                    style={{ animationDelay: `${idx * 50}ms` }}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
              <p className="text-slate-400 text-sm mt-1">Overview of your plant collection health</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">Total Plants</span>
                  <Sprout className="w-4 h-4 text-violet-400" />
                </div>
                <div className="text-2xl font-semibold">{totalPlants}</div>
                <div className="text-xs text-slate-500 mt-1">Across {new Set(plants.map(p => p.room)).size} rooms</div>
              </div>
              
              <div className="glass-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">Need Water</span>
                  <Droplets className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-semibold text-amber-400">{needsWaterCount}</div>
                <div className="text-xs text-slate-500 mt-1">Due for watering</div>
              </div>
              
              <div className="glass-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">Avg Height</span>
                  <Ruler className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-semibold">{avgHeight}cm</div>
                <div className="text-xs text-slate-500 mt-1">Combined growth</div>
              </div>
            </div>

            <div className="glass-card p-4">
              <h3 className="font-medium mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {plants.flatMap(p => p.careLogs.map(log => ({ ...log, plantName: p.name })))
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .slice(0, 5)
                  .map((log, idx) => (
                    <div key={`${log.id}-${idx}`} className="flex items-center gap-3 text-sm py-2 border-b border-white/5 last:border-0">
                      <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center">
                        <Droplets className="w-3.5 h-3.5 text-violet-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-slate-300">{log.plantName} watered</p>
                        <p className="text-xs text-slate-500">{log.notes}</p>
                      </div>
                      <span className="text-xs text-slate-500">{log.date}</span>
                    </div>
                  ))}
                {plants.every(p => p.careLogs.length === 0) && (
                  <p className="text-sm text-slate-500 text-center py-4">No activity yet</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-6 animate-fade-in max-w-lg">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
              <p className="text-slate-400 text-sm mt-1">Manage your preferences</p>
            </div>

            <div className="glass-card p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Display Name</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm focus:border-violet-500 outline-none"
                  placeholder="Your name"
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <div className="font-medium text-sm">Dark Mode</div>
                  <div className="text-xs text-slate-500">Use dark theme</div>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={cn(
                    "w-11 h-6 rounded-full transition-colors relative cursor-pointer",
                    darkMode ? "bg-violet-500" : "bg-slate-700"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform",
                    darkMode ? "translate-x-5" : "translate-x-0"
                  )} />
                </button>
              </div>

              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={exportData}
                  className="w-full py-2 rounded-lg border border-white/10 text-sm font-medium hover:bg-white/5 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  Export Plant Data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {showAddModal && (
        <AddPlantModal 
          onClose={() => setShowAddModal(false)} 
          onAdd={handleAddPlant}
        />
      )}

      {showCareModal && selectedPlant && (
        <CareLogModal
          plant={selectedPlant}
          onClose={() => setShowCareModal(false)}
          onSubmit={(log) => handleCareSubmit(selectedPlant.id, log)}
        />
      )}

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
          <div className={cn(
            "px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 text-sm font-medium",
            toast.type === "success" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-red-500/20 text-red-300 border border-red-500/30"
          )}>
            {toast.type === "success" ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
}
