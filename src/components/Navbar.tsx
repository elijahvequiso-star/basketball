import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { value: "live", label: "Live" },
  { value: "scores", label: "Scores" },
  { value: "teams", label: "Teams" },
  { value: "players", label: "Players" },
  { value: "standings", label: "Standings" },
  { value: "news", label: "News" },
];

const Navbar = ({ activeTab, onTabChange }: NavbarProps) => {
  return (
    <header className="sticky top-0 z-50 nav-blur">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">🏀</span>
          <h1 className="font-display font-bold text-xl text-foreground">
            Hoops<span className="text-primary">Hub</span>
          </h1>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={onTabChange}>
          <TabsList className="bg-secondary/50 border border-border/50">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {tab.value === "live" && (
                  <span className="w-1.5 h-1.5 rounded-full bg-live mr-1.5 animate-pulse" />
                )}
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </header>
  );
};

export default Navbar;
