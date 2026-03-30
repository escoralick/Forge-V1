import { useGameState } from "@/context/GameContext";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Flame, Shield, Trophy } from "lucide-react";
import { motion } from "framer-motion";

export function CharacterProfile() {
  const { level, xpProgress, rank, streak, xp } = useGameState();

  return (
    <Card className="relative overflow-hidden border-orange-900/30">
      {/* Background flare */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      
      <CardContent className="p-6 pt-6 relative z-10 flex flex-col md:flex-row items-center gap-6">
        {/* Avatar Ring */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity" />
          <div className="w-24 h-24 rounded-full border-2 border-orange-500/50 bg-zinc-900 flex items-center justify-center relative z-10 overflow-hidden shadow-xl shadow-orange-900/20">
            <Shield className="w-10 h-10 text-orange-500" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-zinc-950 border border-orange-500/50 text-orange-400 text-xs font-bold px-2 py-1 rounded-full z-20 font-display">
            LVL {level}
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 w-full text-center md:text-left space-y-2">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-2">
            <div>
              <h2 className="text-3xl font-display font-black text-white tracking-wider text-glow">
                THE FORGE
              </h2>
              <p className="text-orange-400 font-semibold tracking-wide text-sm uppercase mt-1">
                Rank: {rank}
              </p>
            </div>
            
            <div className="flex items-center gap-4 justify-center md:justify-end">
              <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3 py-1.5 rounded-lg border border-orange-900/50">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-bold text-orange-100">{streak} Day Streak</span>
              </div>
              <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3 py-1.5 rounded-lg border border-yellow-900/50">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-bold text-yellow-100">{xp} Total XP</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 pt-2">
            <div className="flex justify-between text-xs font-medium text-zinc-400 px-1">
              <span>XP to next level</span>
              <span>{xpProgress} / 100</span>
            </div>
            <Progress 
              value={xpProgress} 
              className="h-2.5 bg-zinc-900 border-zinc-800"
              indicatorClassName="bg-gradient-to-r from-orange-600 to-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.5)]" 
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
