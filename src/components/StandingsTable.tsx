import { useState, useMemo } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { teams } from "@/data/mockData";
import { ArrowUpDown } from "lucide-react";

type SortKey = "name" | "wins" | "losses" | "pct";

const StandingsTable = () => {
  const [sortKey, setSortKey] = useState<SortKey>("pct");
  const [sortAsc, setSortAsc] = useState(false);

  const sorted = useMemo(() => {
    return [...teams].sort((a, b) => {
      const pctA = a.wins / (a.wins + a.losses);
      const pctB = b.wins / (b.wins + b.losses);
      let cmp = 0;
      switch (sortKey) {
        case "name": cmp = a.name.localeCompare(b.name); break;
        case "wins": cmp = a.wins - b.wins; break;
        case "losses": cmp = a.losses - b.losses; break;
        case "pct": cmp = pctA - pctB; break;
      }
      return sortAsc ? cmp : -cmp;
    });
  }, [sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(false); }
  };

  const SortHeader = ({ label, field }: { label: string; field: SortKey }) => (
    <TableHead
      className="cursor-pointer hover:text-foreground transition-colors select-none"
      onClick={() => toggleSort(field)}
    >
      <div className="flex items-center gap-1">
        {label}
        <ArrowUpDown className="h-3 w-3" />
      </div>
    </TableHead>
  );

  return (
    <div className="glass-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border/50 hover:bg-transparent">
            <TableHead className="w-12 text-center">#</TableHead>
            <SortHeader label="Team" field="name" />
            <SortHeader label="W" field="wins" />
            <SortHeader label="L" field="losses" />
            <SortHeader label="PCT" field="pct" />
            <TableHead>CONF</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((team, i) => {
            const pct = (team.wins / (team.wins + team.losses)).toFixed(3).slice(1);
            return (
              <TableRow key={team.id} className="border-border/30 hover:bg-secondary/50 transition-colors">
                <TableCell className="text-center text-muted-foreground text-xs">{i + 1}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback
                        className="text-[10px] font-bold"
                        style={{ backgroundColor: `hsl(${team.color} / 0.2)`, color: `hsl(${team.color})` }}
                      >
                        {team.abbreviation}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-semibold text-sm">{team.city} {team.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-win font-semibold">{team.wins}</TableCell>
                <TableCell className="text-loss font-semibold">{team.losses}</TableCell>
                <TableCell className="font-mono text-sm">{pct}</TableCell>
                <TableCell className="text-muted-foreground text-xs">{team.conference}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default StandingsTable;
