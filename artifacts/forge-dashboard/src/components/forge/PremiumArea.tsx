import { useGameState } from "@/context/GameContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock, Sparkles, LineChart, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function PremiumArea() {
  const { premiumUnlocked, setPremiumUnlocked } = useGameState();

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-display font-bold text-zinc-300 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-500" />
          The Inner Sanctum
        </h3>
        {!premiumUnlocked && (
          <Button 
            variant="forge" 
            size="sm" 
            onClick={() => setPremiumUnlocked(true)}
            className="bg-gradient-to-r from-yellow-600 to-yellow-400 text-black shadow-yellow-900/50 border-yellow-300"
          >
            Unlock Premium
          </Button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!premiumUnlocked ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Card className="border-dashed border-zinc-700 bg-zinc-950/50">
              <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
                  <Lock className="w-6 h-6 text-zinc-500" />
                </div>
                <h4 className="text-zinc-300 font-bold mb-2">Premium Features Locked</h4>
                <p className="text-sm text-zinc-500 max-w-sm">
                  Unlock the AI Weekly Report, advanced adaptive plans, deep hormonal analysis, and monthly body projections.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="unlocked"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <Card className="border-yellow-900/30 bg-gradient-to-br from-zinc-900 to-zinc-950">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <Cpu className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <h4 className="font-bold text-yellow-50 mb-1">AI Adaptive Plan</h4>
                  <p className="text-xs text-zinc-400">Your macro split has been adjusted based on your recent energy dip. Increased carbs by 15%.</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-yellow-900/30 bg-gradient-to-br from-zinc-900 to-zinc-950">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <LineChart className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-50 mb-1">Monthly Projection</h4>
                  <p className="text-xs text-zinc-400">At your current pace, you are projected to reach Elite Rank and hit your 1RM target by day 28.</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
