import { ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface BreadcrumbItem {
  level: string;
  values: string[];
  labels: string[];
  colorClass: string;
  isMulti?: boolean;
}

interface HierarchyBreadcrumbProps {
  items: BreadcrumbItem[];
  onClear: (level: string) => void;
}

export function HierarchyBreadcrumb({ items, onClear }: HierarchyBreadcrumbProps) {
  const activeItems = items.filter((item) => item.values.length > 0);

  if (activeItems.length === 0) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <span>Select a client to begin filtering</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {activeItems.map((item, index) => (
        <div key={item.level} className="flex items-center animate-slide-in">
          {index > 0 && (
            <ChevronRight className="h-4 w-4 text-muted-foreground mx-1" />
          )}
          <div
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium",
              "bg-primary/10 text-primary border border-primary/20"
            )}
          >
            <div
              className={cn("w-2 h-2 rounded-full", item.colorClass)}
            />
            <span className="text-xs text-muted-foreground uppercase tracking-wide">
              {item.level}:
            </span>
            {item.labels.length === 1 ? (
              <span>{item.labels[0]}</span>
            ) : item.labels.length <= 2 ? (
              <span>{item.labels.join(", ")}</span>
            ) : (
              <Badge variant="secondary" className="text-xs py-0">
                {item.labels.length} selected
              </Badge>
            )}
            <button
              onClick={() => onClear(item.level)}
              className="ml-1 p-0.5 rounded-full hover:bg-primary/20 transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
