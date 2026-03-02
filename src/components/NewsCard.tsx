import { Button } from "@/components/ui/button";
import type { NewsArticle } from "@/data/mockData";

interface NewsCardProps {
  article: NewsArticle;
}

const NewsCard = ({ article }: NewsCardProps) => {
  return (
    <div className="glass-card overflow-hidden hover:border-primary/30 transition-all duration-300 group">
      {/* Image placeholder */}
      <div className="h-40 bg-gradient-to-br from-primary/20 via-secondary to-accent/10 flex items-center justify-center">
        <span className="text-3xl">🏀</span>
      </div>
      <div className="p-4">
        <p className="text-xs text-muted-foreground mb-2">
          {article.date} • {article.author}
        </p>
        <h3 className="font-display font-bold text-sm text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {article.headline}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
          {article.summary}
        </p>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 px-0 text-xs">
          Read more →
        </Button>
      </div>
    </div>
  );
};

export default NewsCard;
