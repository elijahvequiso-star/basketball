import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getTeam, type Player } from "@/data/mockData";

interface PlayerStatCardProps {
  player: Player;
}

const PlayerStatCard = ({ player }: PlayerStatCardProps) => {
  const team = getTeam(player.teamId);

  return (
    <div className="glass-card p-4 hover:border-primary/30 transition-all duration-300">
      <div className="flex items-center gap-3 mb-4">
        <Avatar className="h-11 w-11">
          <AvatarFallback className="bg-primary/10 text-primary font-bold text-sm">
            {player.name.split(" ").map(n => n[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="font-display font-bold text-sm text-foreground truncate">{player.name}</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{team?.abbreviation}</span>
            <Badge variant="outline" className="text-[10px] px-1.5 py-0">
              {player.position}
            </Badge>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <StatBox label="PPG" value={player.ppg} />
        <StatBox label="RPG" value={player.rpg} />
        <StatBox label="APG" value={player.apg} />
      </div>
    </div>
  );
};

function StatBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-secondary/50 rounded-md p-2 text-center">
      <p className="text-lg font-display font-bold text-foreground">{value}</p>
      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{label}</p>
    </div>
  );
}

export default PlayerStatCard;
