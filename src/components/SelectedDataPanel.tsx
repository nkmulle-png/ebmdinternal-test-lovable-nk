import { Terminal } from "@/data/mockData";
import { Plane, DoorOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SelectedDataPanelProps {
  selectedPath: {
    client: string | null;
    brand: string | null;
    territory: string | null;
    country: string | null;
    city: string | null;
    airport: string | null;
    terminal: string | null;
  };
  terminals: Terminal[];
  airportName?: string;
  airportCode?: string;
}

export function SelectedDataPanel({
  selectedPath,
  terminals,
  airportName,
  airportCode,
}: SelectedDataPanelProps) {
  if (!selectedPath.airport) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed rounded-xl bg-muted/30">
        <Plane className="h-12 w-12 text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium text-muted-foreground">
          No Airport Selected
        </h3>
        <p className="text-sm text-muted-foreground/70 max-w-sm mt-2">
          Select a client and navigate through the hierarchy to view terminal
          data
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl level-airport">
          <Plane className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            {airportName}
          </h3>
          <p className="text-sm text-muted-foreground">Airport Code: {airportCode}</p>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-2">
          <DoorOpen className="h-4 w-4" />
          Terminals ({terminals.length})
        </h4>
        <div className="grid gap-2">
          {terminals.map((terminal, index) => (
            <div
              key={terminal.id}
              className={cn(
                "flex items-center justify-between p-4 rounded-lg border bg-card",
                "hover:border-accent/50 transition-all cursor-pointer group",
                selectedPath.terminal === terminal.id && "border-accent bg-accent/5"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full level-terminal" />
                <span className="font-medium">{terminal.name}</span>
              </div>
              <Badge variant="secondary" className="group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                View Data
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
