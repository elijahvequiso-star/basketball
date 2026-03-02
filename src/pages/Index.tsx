import { useState } from "react";
import Navbar from "@/components/Navbar";
import GameCard from "@/components/GameCard";
import TeamCard from "@/components/TeamCard";
import PlayerStatCard from "@/components/PlayerStatCard";
import NewsCard from "@/components/NewsCard";
import StandingsTable from "@/components/StandingsTable";
import TeamModal from "@/components/TeamModal";
import { liveGames, recentGames, teams, players, newsArticles, type Team } from "@/data/mockData";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect } from "react";

const Index = () => {
  const [activeTab, setActiveTab] = useState("live");
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === "live" && (
          <Section title="Live Games" subtitle="Today's action">
            {loading ? (
              <SkeletonGrid count={6} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {liveGames.map((game, i) => (
                  <div key={game.id} className="animate-fade-in" style={{ animationDelay: `${i * 60}ms`, animationFillMode: "backwards" }}>
                    <GameCard game={game} />
                  </div>
                ))}
              </div>
            )}
          </Section>
        )}

        {activeTab === "scores" && (
          <Section title="Recent Results" subtitle="Latest final scores">
            {loading ? (
              <SkeletonGrid count={6} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentGames.map((game, i) => (
                  <div key={game.id} className="animate-fade-in" style={{ animationDelay: `${i * 60}ms`, animationFillMode: "backwards" }}>
                    <GameCard game={game} />
                  </div>
                ))}
              </div>
            )}
          </Section>
        )}

        {activeTab === "teams" && (
          <Section title="Teams" subtitle="All NBA teams">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {teams.map((team, i) => (
                <div key={team.id} className="animate-fade-in" style={{ animationDelay: `${i * 50}ms`, animationFillMode: "backwards" }}>
                  <TeamCard team={team} onClick={() => setSelectedTeam(team)} />
                </div>
              ))}
            </div>
            <TeamModal team={selectedTeam} open={!!selectedTeam} onClose={() => setSelectedTeam(null)} />
          </Section>
        )}

        {activeTab === "players" && (
          <Section title="Player Stats" subtitle="Top performers">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {players.map((player, i) => (
                <div key={player.id} className="animate-fade-in" style={{ animationDelay: `${i * 50}ms`, animationFillMode: "backwards" }}>
                  <PlayerStatCard player={player} />
                </div>
              ))}
            </div>
          </Section>
        )}

        {activeTab === "standings" && (
          <Section title="Standings" subtitle="Season rankings">
            <div className="animate-fade-in">
              <StandingsTable />
            </div>
          </Section>
        )}

        {activeTab === "news" && (
          <Section title="Basketball News" subtitle="Latest headlines">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {newsArticles.map((article, i) => (
                <div key={article.id} className="animate-fade-in" style={{ animationDelay: `${i * 60}ms`, animationFillMode: "backwards" }}>
                  <NewsCard article={article} />
                </div>
              ))}
            </div>
          </Section>
        )}
      </main>
    </div>
  );
};

function Section({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

function SkeletonGrid({ count }: { count: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="h-40 rounded-lg" />
      ))}
    </div>
  );
}

export default Index;
