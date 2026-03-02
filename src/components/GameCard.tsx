import { Badge } from "@/components/ui/badge";
import { getTeam, type Game } from "@/data/mockData";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface GameCardProps {
  game: Game;
}

const GameCard = ({ game }: GameCardProps) => {
  const home = getTeam(game.homeTeamId);
  const away = getTeam(game.awayTeamId);
  if (!home || !away) return null;

  const isLive = game.status === "live";
  const isFinal = game.status === "final";

  return (
    <div className="glass-card p-4 hover:border-primary/30 transition-all duration-300 group">
      {/* Status */}
      <div className="flex items-center justify-between mb-3">
        {isLive ? (
          <Badge variant="destructive" className="flex items-center gap-1.5 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-primary-foreground animate-pulse" />
            LIVE • Q{game.quarter}
          </Badge>
        ) : isFinal ? (
          <Badge variant="secondary" className="text-xs">FINAL</Badge>
        ) : (
          <Badge variant="outline" className="text-xs">{game.clock}</Badge>
        )}
        {isLive && (
          <span className="text-xs text-muted-foreground font-mono">{game.clock}</span>
        )}
      </div>

      {/* Teams */}
      <div className="space-y-3">
        <TeamRow
          abbreviation={away.abbreviation}
          name={away.name}
          score={game.awayScore}
          color={away.color}
          isWinning={game.awayScore > game.homeScore}
          showScore={game.status !== "upcoming"}
        />
        <div className="border-t border-border/30" />
        <TeamRow
          abbreviation={home.abbreviation}
          name={home.name}
          score={game.homeScore}
          color={home.color}
          isWinning={game.homeScore > game.awayScore}
          showScore={game.status !== "upcoming"}
        />
      </div>

      {/* Venue */}
      <p className="text-[11px] text-muted-foreground mt-3 truncate">{game.venue}</p>
    </div>
  );
};

function TeamRow({ abbreviation, name, score, color, isWinning, showScore }: {
  abbreviation: string;
  name: string;
  score: number;
  color: string;
  isWinning: boolean;
  showScore: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8">
          <AvatarFallback
            className="text-xs font-bold"
            style={{ backgroundColor: `hsl(${color} / 0.2)`, color: `hsl(${color})` }}
          >
            {abbreviation}
          </AvatarFallback>
        </Avatar>
        <span className={`text-sm font-semibold ${isWinning && showScore ? "text-foreground" : "text-muted-foreground"}`}>
          {name}
        </span>
      </div>
      {showScore && (
        <span className={`text-lg font-display font-bold tabular-nums ${isWinning ? "text-foreground" : "text-muted-foreground"}`}>
          {score}
        </span>
      )}
    </div>
  );
}

export default GameCard;
