import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Team } from "@/data/mockData";

interface TeamCardProps {
  team: Team;
  onClick: () => void;
}

const TeamCard = ({ team, onClick }: TeamCardProps) => {
  const winPct = ((team.wins / (team.wins + team.losses)) * 100).toFixed(1);

  return (
    <button
      onClick={onClick}
      className="glass-card p-5 text-left hover:border-primary/40 transition-all duration-300 group w-full"
    >
      <div className="flex items-center gap-4 mb-3">
        <Avatar className="h-12 w-12">
          <AvatarFallback
            className="text-sm font-bold font-display"
            style={{ backgroundColor: `hsl(${team.color} / 0.2)`, color: `hsl(${team.color})` }}
          >
            {team.abbreviation}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-display font-bold text-foreground group-hover:text-primary transition-colors">
            {team.name}
          </p>
          <p className="text-xs text-muted-foreground">{team.city}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 text-xs">
        <span className="text-win font-semibold">{team.wins}W</span>
        <span className="text-loss font-semibold">{team.losses}L</span>
        <span className="text-muted-foreground">({winPct}%)</span>
      </div>
    </button>
  );
};

export default TeamCard;
