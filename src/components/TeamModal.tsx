import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { type Team, teamRosters } from "@/data/mockData";

interface TeamModalProps {
  team: Team | null;
  open: boolean;
  onClose: () => void;
}

const TeamModal = ({ team, open, onClose }: TeamModalProps) => {
  if (!team) return null;
  const roster = teamRosters[team.id] || [];
  const pct = ((team.wins / (team.wins + team.losses)) * 100).toFixed(1);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 font-display">
            <Avatar className="h-10 w-10">
              <AvatarFallback
                className="font-bold text-sm"
                style={{ backgroundColor: `hsl(${team.color} / 0.2)`, color: `hsl(${team.color})` }}
              >
                {team.abbreviation}
              </AvatarFallback>
            </Avatar>
            {team.city} {team.name}
          </DialogTitle>
        </DialogHeader>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 my-2">
          <div className="bg-secondary/50 rounded-md p-3 text-center">
            <p className="text-xl font-display font-bold text-win">{team.wins}</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Wins</p>
          </div>
          <div className="bg-secondary/50 rounded-md p-3 text-center">
            <p className="text-xl font-display font-bold text-loss">{team.losses}</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Losses</p>
          </div>
          <div className="bg-secondary/50 rounded-md p-3 text-center">
            <p className="text-xl font-display font-bold text-primary">{pct}%</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Win %</p>
          </div>
        </div>

        {/* Roster */}
        <div>
          <h4 className="font-display font-semibold text-sm mb-2">Roster</h4>
          <div className="glass-card overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-border/50 hover:bg-transparent">
                  <TableHead className="w-12">#</TableHead>
                  <TableHead>Player</TableHead>
                  <TableHead>POS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roster.map((p) => (
                  <TableRow key={p.number} className="border-border/30">
                    <TableCell className="font-mono text-muted-foreground text-xs">{p.number}</TableCell>
                    <TableCell className="font-semibold text-sm">{p.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">{p.position}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TeamModal;
