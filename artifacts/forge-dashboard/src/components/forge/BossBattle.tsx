import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useGameState } from "@/context/GameContext";

export function BossBattle() {
  const { streak } = useGameState();
  
  // Fake weekly boss math based on streak for demo purposes
  const bossTotalHp = 1000;
  const bossDamageDealt = Math.min(bossTotalHp, streak * 150);
  const bossHpPercent = Math.max(0, 100 - (bossDamageDealt / bossTotalHp) * 100);

  return (
    <Card className="border-red-900/40 relative overflow-hidden bg-black mt-6">
      {/* Boss Background Image via Unsplash placeholder for dark fantasy feel */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {/* dark fantasy boss monster */}
        <img 
          src="https://pixabay.com/get/g9d907788405ae81f53aa18f84472bf94dc15fe969412d104981782a7c6c44bd816d313aa6b140129bcfb9a17d4bdf231acab88fb2db84a932fae0a06bea12977_1280.jpg" 
          alt="Boss Background" 
          className="w-full h-full object-cover grayscale mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      <CardHeader className="relative z-10 text-center pb-2">
        <div className="inline-block mx-auto px-3 py-1 bg-red-950 border border-red-900 rounded-full mb-2">
          <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Weekly Boss</p>
        </div>
        <CardTitle className="text-2xl text-red-50 text-glow font-black font-display">
          The Sloth Behemoth
        </CardTitle>
      </CardHeader>
      
      <CardContent className="relative z-10 pt-4 pb-6">
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-red-300 px-1">
            <span>Boss HP</span>
            <span>{Math.floor(bossHpPercent)}%</span>
          </div>
          <Progress 
            value={bossHpPercent} 
            className="h-4 bg-zinc-950 border border-red-900/50 rounded-sm"
            indicatorClassName="bg-gradient-to-r from-red-800 to-red-500" 
          />
          <p className="text-xs text-center text-zinc-500 mt-3 font-medium">
            Deal damage by maintaining your daily streak and completing high-yield missions.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
