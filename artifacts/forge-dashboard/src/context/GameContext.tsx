import React, { createContext, useContext, useState, useMemo, ReactNode } from "react";

export type Gender = "Masculino" | "Feminino";
export type GoalType = "Strength" | "Hypertrophy" | "Fat Loss";

export interface GameState {
  // Inputs
  gender: Gender;
  setGender: (g: Gender) => void;
  goalType: GoalType;
  setGoalType: (g: GoalType) => void;
  sleepHours: number;
  setSleepHours: (h: number) => void;
  energyLevel: number;
  setEnergyLevel: (e: number) => void;
  
  // Quests
  dailyTasks: Record<string, boolean>;
  toggleDailyTask: (id: string) => void;
  nicheMissions: Record<string, boolean>;
  toggleNicheMission: (id: string) => void;
  extraMissions: Record<string, boolean>;
  toggleExtraMission: (id: string) => void;
  
  // Progress
  streak: number;
  premiumUnlocked: boolean;
  setPremiumUnlocked: (v: boolean) => void;
  
  // Computed
  xp: number;
  level: number;
  xpProgress: number;
  rank: string;
  hormonalScore: number;
  stats: {
    strength: number;
    energy: number;
    focus: number;
    recovery: number;
  };
  suggestedTraining: string;
}

const GameContext = createContext<GameState | undefined>(undefined);

export const defaultDailyTasks = [
  { id: "water", label: "Drink 3L Water" },
  { id: "sunlight", label: "15m Morning Sunlight" },
  { id: "workout", label: "Complete Daily Workout" },
  { id: "reading", label: "Read 10 Pages" },
  { id: "sleepTarget", label: "Hit Sleep Target" },
  { id: "proteinGoal", label: "Hit Protein Goal" },
  { id: "mobility", label: "10m Mobility Routine" },
];

export const nicheMissionsMap: Record<GoalType, {id: string, label: string}[]> = {
  "Strength": [
    { id: "str_1", label: "Hit 90%+ 1RM" },
    { id: "str_2", label: "5 mins loaded stretching" },
    { id: "str_3", label: "Consume 2g protein/kg" },
  ],
  "Hypertrophy": [
    { id: "hyp_1", label: "1 set to absolute failure" },
    { id: "hyp_2", label: "Max pump poses (5m)" },
    { id: "hyp_3", label: "Intra-workout carbs" },
  ],
  "Fat Loss": [
    { id: "fat_1", label: "15 min HIIT Post-workout" },
    { id: "fat_2", label: "Intermittent Fasting 16h" },
    { id: "fat_3", label: "Zero liquid calories" },
  ]
};

export const extraMissionsList = [
  { id: "cold", label: "Cold Shower" },
  { id: "steps", label: "8k Steps" },
  { id: "sugar", label: "No Sugar Today" },
  { id: "read_extra", label: "Read +10 Pages" },
  { id: "posture", label: "10m Posture Work" },
  { id: "nophone", label: "No Phone First 30m" },
];

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [gender, setGender] = useState<Gender>("Masculino");
  const [goalType, setGoalType] = useState<GoalType>("Strength");
  const [sleepHours, setSleepHours] = useState(7);
  const [energyLevel, setEnergyLevel] = useState(7);
  const [streak, setStreak] = useState(4);
  const [premiumUnlocked, setPremiumUnlocked] = useState(false);

  const [dailyTasks, setDailyTasks] = useState<Record<string, boolean>>({});
  const [nicheMissions, setNicheMissions] = useState<Record<string, boolean>>({});
  const [extraMissions, setExtraMissions] = useState<Record<string, boolean>>({});

  const toggleDailyTask = (id: string) => setDailyTasks(p => ({ ...p, [id]: !p[id] }));
  const toggleNicheMission = (id: string) => setNicheMissions(p => ({ ...p, [id]: !p[id] }));
  const toggleExtraMission = (id: string) => setExtraMissions(p => ({ ...p, [id]: !p[id] }));

  const computed = useMemo(() => {
    // XP Calculation
    const tasksCompleted = Object.values(dailyTasks).filter(Boolean).length;
    const nicheCompleted = Object.values(nicheMissions).filter(Boolean).length;
    const extraCompleted = Object.values(extraMissions).filter(Boolean).length;
    
    // Started with some base XP for visual effect
    const baseXP = 340; 
    const xp = baseXP + (tasksCompleted * 20) + (streak * 5) + (nicheCompleted * 30) + (extraCompleted * 10);
    const level = Math.floor(xp / 100) + 1;
    const xpProgress = xp % 100;
    
    const rank = level < 5 ? "Initiate" : level < 10 ? "Disciplined" : "Elite";

    // Hormonal Score
    let hScore = gender === "Masculino" ? 50 : 55;
    if (sleepHours >= 8) hScore += 20;
    if (dailyTasks["sunlight"]) hScore += 10;
    if (dailyTasks["workout"]) hScore += 15;
    if (energyLevel >= 8) hScore += 5;
    hScore = Math.min(100, Math.max(0, hScore));

    // Stats Generation (0-100 scale)
    const strength = Math.min(100, 40 + (dailyTasks["workout"] ? 20 : 0) + (goalType === "Strength" ? 15 : 0) + (dailyTasks["proteinGoal"] ? 10 : 0));
    const energy = Math.min(100, (sleepHours * 8) + (energyLevel * 3) + (dailyTasks["water"] ? 10 : 0));
    const focus = Math.min(100, 50 + (dailyTasks["reading"] ? 15 : 0) + (extraMissions["nophone"] ? 20 : 0));
    const recovery = Math.min(100, (sleepHours * 10) + (dailyTasks["mobility"] ? 15 : 0) + (extraMissions["cold"] ? 10 : 0));

    // Suggested Training
    let training = "";
    if (energyLevel < 5 || sleepHours < 6) {
      training = "Warning: Low energy/sleep detected. Focus on active recovery, mobility, or light steady-state cardio today to protect CNS.";
    } else {
      if (goalType === "Strength") training = "Optimal conditions. Focus on heavy compound lifts. 3-5 rep range. Prioritize CNS readiness and long rest periods.";
      else if (goalType === "Hypertrophy") training = "Prime anabolic state. Target volume training. 8-12 rep range. Push close to failure on isolation movements.";
      else if (goalType === "Fat Loss") training = "High energy state. Metabolic conditioning & heavy resistance training. Keep rest periods short.";
    }

    return { xp, level, xpProgress, rank, hormonalScore: hScore, stats: { strength, energy, focus, recovery }, suggestedTraining: training };
  }, [gender, goalType, sleepHours, energyLevel, streak, dailyTasks, nicheMissions, extraMissions]);

  return (
    <GameContext.Provider value={{
      gender, setGender, goalType, setGoalType, sleepHours, setSleepHours, energyLevel, setEnergyLevel,
      dailyTasks, toggleDailyTask, nicheMissions, toggleNicheMission, extraMissions, toggleExtraMission,
      streak, premiumUnlocked, setPremiumUnlocked,
      ...computed
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGameState = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGameState must be used within GameProvider");
  return ctx;
};
