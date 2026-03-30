import { useGameState } from "@/context/GameContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Activity, Dumbbell, Brain, Zap, Moon } from "lucide-react";

export function StatsPanel() {
  const { stats, hormonalScore, suggestedTraining } = useGameState();

  const statConfig = [
    { label: "Strength", value: stats.strength, icon: Dumbbell, color: "from-red-600 to-red-400" },
    { label: "Energy", value: stats.energy, icon: Zap, color: "from-yellow-500 to-amber-300" },
    { label: "Focus", value: stats.focus, icon: Brain, color: "from-blue-600 to-cyan-400" },
    { label: "Recovery", value: stats.recovery, icon: Moon, color: "from-indigo-600 to-purple-400" },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-orange-500" />
            Character Stats
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5 pt-4">
          {statConfig.map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <div className="flex justify-between items-center text-sm font-medium">
                <div className="flex items-center gap-2 text-zinc-300">
                  <stat.icon className="w-4 h-4 opacity-70" />
                  {stat.label}
                </div>
                <span className="text-zinc-400 font-bold">{stat.value}/100</span>
              </div>
              <Progress 
                value={stat.value} 
                className="h-1.5 bg-zinc-900 border-none"
                indicatorClassName={`bg-gradient-to-r ${stat.color} shadow-lg`} 
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-orange-900/40 relative overflow-hidden bg-gradient-to-b from-zinc-900 to-orange-950/20">
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl rounded-full" />
        <CardHeader className="pb-2 text-center">
          <CardTitle className="text-orange-400">Hormonal Score</CardTitle>
          <p className="text-xs text-zinc-500 mt-1">Metabolic & Endocrine Readiness</p>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-6">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                className="text-zinc-800"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
                r="40"
                cx="50"
                cy="50"
              />
              <circle
                className={`${hormonalScore > 80 ? 'text-orange-500' : hormonalScore > 50 ? 'text-yellow-500' : 'text-zinc-500'} transition-all duration-1000 ease-out`}
                strokeWidth="8"
                strokeDasharray={251.2}
                strokeDashoffset={251.2 - (251.2 * hormonalScore) / 100}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="40"
                cx="50"
                cy="50"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-display font-bold text-white">{hormonalScore}</span>
              <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest">/ 100</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-zinc-700/50 bg-zinc-900/80">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-zinc-300">Oracle's Directive</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-400 leading-relaxed font-medium italic border-l-2 border-orange-500 pl-3 py-1">
            "{suggestedTraining}"
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
