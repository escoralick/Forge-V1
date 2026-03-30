import { useGameState, defaultDailyTasks, nicheMissionsMap, extraMissionsList } from "@/context/GameContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle } from "lucide-react";
import { motion } from "framer-motion";

function QuestItem({ 
  id, 
  label, 
  xp, 
  checked, 
  onToggle, 
  variant = "default" 
}: { 
  id: string, label: string, xp: number, checked: boolean, onToggle: () => void, variant?: "default" | "niche" | "extra" 
}) {
  const colors = {
    default: checked ? "text-orange-400 bg-orange-950/30 border-orange-900/50" : "text-zinc-300 bg-zinc-900/50 border-zinc-800",
    niche: checked ? "text-red-400 bg-red-950/30 border-red-900/50" : "text-zinc-300 bg-zinc-900/50 border-zinc-800",
    extra: checked ? "text-amber-400 bg-amber-950/30 border-amber-900/50" : "text-zinc-400 bg-zinc-900/30 border-zinc-800/50",
  };

  const xpColors = {
    default: "text-orange-500/80",
    niche: "text-red-500/80",
    extra: "text-amber-500/80",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
      className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-300 ${colors[variant]}`}
    >
      <div className="flex items-center gap-3">
        {checked ? (
          <CheckCircle2 className={`w-5 h-5 ${variant === 'niche' ? 'text-red-500' : 'text-orange-500'}`} />
        ) : (
          <Circle className="w-5 h-5 text-zinc-600" />
        )}
        <span className={`font-medium ${checked ? 'line-through opacity-70' : ''}`}>{label}</span>
      </div>
      <span className={`text-xs font-bold ${xpColors[variant]}`}>+{xp} XP</span>
    </motion.button>
  );
}

export function QuestLog() {
  const { 
    goalType, 
    dailyTasks, toggleDailyTask, 
    nicheMissions, toggleNicheMission,
    extraMissions, toggleExtraMission
  } = useGameState();

  const currentNicheMissions = nicheMissionsMap[goalType];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3 border-b border-zinc-800/50 mb-4">
          <div className="flex items-center justify-between">
            <CardTitle>Daily Vanguard</CardTitle>
            <span className="text-xs font-bold px-2 py-1 rounded bg-zinc-800 text-zinc-400">Main Quests</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {defaultDailyTasks.map(task => (
            <QuestItem 
              key={task.id}
              id={task.id}
              label={task.label}
              xp={20}
              checked={!!dailyTasks[task.id]}
              onToggle={() => toggleDailyTask(task.id)}
            />
          ))}
        </CardContent>
      </Card>

      <Card className="border-red-900/20">
        <CardHeader className="pb-3 border-b border-red-900/20 mb-4 bg-red-950/10 rounded-t-xl">
          <div className="flex items-center justify-between">
            <CardTitle className="text-red-400 text-glow">Class Specific: {goalType}</CardTitle>
            <span className="text-xs font-bold px-2 py-1 rounded bg-red-950/50 text-red-400 border border-red-900/50">High Yield</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {currentNicheMissions.map(mission => (
            <QuestItem 
              key={mission.id}
              id={mission.id}
              label={mission.label}
              xp={30}
              checked={!!nicheMissions[mission.id]}
              onToggle={() => toggleNicheMission(mission.id)}
              variant="niche"
            />
          ))}
        </CardContent>
      </Card>

      <Card className="border-amber-900/20 opacity-90">
        <CardHeader className="pb-3 border-b border-amber-900/20 mb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-amber-500/80 text-lg">Side Quests</CardTitle>
            <span className="text-xs font-bold px-2 py-1 rounded bg-zinc-900 text-amber-600/70 border border-amber-900/30">Optional</span>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {extraMissionsList.map(mission => (
            <QuestItem 
              key={mission.id}
              id={mission.id}
              label={mission.label}
              xp={10}
              checked={!!extraMissions[mission.id]}
              onToggle={() => toggleExtraMission(mission.id)}
              variant="extra"
            />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
