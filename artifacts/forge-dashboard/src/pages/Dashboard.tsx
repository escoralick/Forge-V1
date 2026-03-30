import { GameProvider } from "@/context/GameContext";
import { CharacterProfile } from "@/components/forge/CharacterProfile";
import { DailyInputs } from "@/components/forge/DailyInputs";
import { QuestLog } from "@/components/forge/QuestLog";
import { StatsPanel } from "@/components/forge/StatsPanel";
import { BossBattle } from "@/components/forge/BossBattle";
import { PremiumArea } from "@/components/forge/PremiumArea";

export default function Dashboard() {
  return (
    <GameProvider>
      <div className="min-h-screen relative pb-20">
        {/* Environment Background */}
        <div className="fixed inset-0 z-[-1]">
          {/* Using a subtle dark texture via Unsplash */}
          {/* dark fantasy forge embers texture */}
          <img 
            src="https://images.unsplash.com/photo-1500673922987-e212871fec22?w=1920&q=80" 
            alt="Forge Background" 
            className="w-full h-full object-cover opacity-10 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-background/90 backdrop-blur-[2px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
          
          <div className="mb-8">
            <CharacterProfile />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Inputs */}
            <div className="lg:col-span-3 space-y-6">
              <DailyInputs />
            </div>

            {/* Center Column: Quests */}
            <div className="lg:col-span-5">
              <QuestLog />
            </div>

            {/* Right Column: Stats & Boss */}
            <div className="lg:col-span-4">
              <StatsPanel />
              <BossBattle />
            </div>

          </div>

          <PremiumArea />

        </div>
      </div>
    </GameProvider>
  );
}
