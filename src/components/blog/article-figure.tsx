import type { BlogPost } from '@/types/blog';
import { BoilerFigure, DishwasherCodesFigure, PowerFigure } from './code-figures';
import { AreaFigure, DishwasherUseFigure, FridgeFigure, VacuumFigure, WaterFigure } from './label-figures';
import { GuideVisualSummary } from './guide-visual-summary';

export function ArticleFigure({ post }: { post: BlogPost }) {
  switch (post.slug) {
    case 'restart-after-error-code': return <PowerFigure />;
    case 'kiturami-codes-by-product': return <BoilerFigure />;
    case 'dishwasher-codes-cuckoo-skmagic': return <DishwasherCodesFigure />;
    case 'samsung-washer-check-codes':
      return post.visualSummary && <GuideVisualSummary slug={post.slug} summary={post.visualSummary} />;
    case 'dehumidifier-liters-measurement': return <WaterFigure />;
    case 'fridge-monthly-kwh-measurement': return <FridgeFigure />;
    case 'air-purifier-area-numbers': return <AreaFigure />;
    case 'robot-vacuum-suction-numbers': return <VacuumFigure />;
    case 'dishwasher-water-per-person': return <DishwasherUseFigure />;
  }
}
