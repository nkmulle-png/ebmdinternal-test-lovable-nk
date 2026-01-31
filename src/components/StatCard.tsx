import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  colorClass: string;
  delay?: number;
}

export function StatCard({ label, value, icon: Icon, colorClass, delay = 0 }: StatCardProps) {
  return (
    <div 
      className="flex items-center gap-4 p-4 rounded-xl bg-card border card-shadow animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={cn("p-3 rounded-xl", colorClass)}>
        <Icon className="h-5 w-5 text-primary-foreground" />
      </div>
      <div>
        <p className="text-2xl font-semibold text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
