import { useGameState, Gender, GoalType } from "@/context/GameContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function DailyInputs() {
  const { 
    gender, setGender, 
    goalType, setGoalType, 
    sleepHours, setSleepHours, 
    energyLevel, setEnergyLevel 
  } = useGameState();

  const genders: Gender[] = ["Masculino", "Feminino"];
  const goals: GoalType[] = ["Strength", "Hypertrophy", "Fat Loss"];

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Vital Metrics</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label className="text-zinc-400 uppercase text-xs font-bold tracking-wider">Archetype (Goal)</Label>
          <div className="grid grid-cols-1 gap-2">
            {goals.map(g => (
              <button
                key={g}
                onClick={() => setGoalType(g)}
                className={`py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 border ${
                  goalType === g 
                    ? "bg-orange-500/10 border-orange-500 text-orange-400 shadow-[inset_0_0_15px_rgba(234,88,12,0.1)]" 
                    : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-zinc-400 uppercase text-xs font-bold tracking-wider">Gender Base</Label>
          <div className="flex gap-2">
            {genders.map(g => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-all border ${
                  gender === g 
                    ? "bg-zinc-800 border-zinc-500 text-white" 
                    : "bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-zinc-700"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-zinc-400 uppercase text-xs font-bold tracking-wider flex justify-between">
            <span>Sleep Duration</span>
            <span className="text-orange-400">{sleepHours}h</span>
          </Label>
          <input 
            type="range" 
            min="0" max="12" step="0.5"
            value={sleepHours}
            onChange={(e) => setSleepHours(parseFloat(e.target.value))}
            className="w-full accent-orange-500"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-zinc-400 uppercase text-xs font-bold tracking-wider flex justify-between">
            <span>Morning Energy</span>
            <span className={energyLevel >= 8 ? "text-green-400" : energyLevel < 5 ? "text-red-400" : "text-yellow-400"}>
              {energyLevel}/10
            </span>
          </Label>
          <input 
            type="range" 
            min="1" max="10" step="1"
            value={energyLevel}
            onChange={(e) => setEnergyLevel(parseInt(e.target.value))}
            className="w-full accent-orange-500"
          />
        </div>
      </CardContent>
    </Card>
  );
}
