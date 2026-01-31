import { Airport, Terminal } from "@/data/mockData";
import { Plane, DoorOpen, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";

interface SelectedDataPanelProps {
  airports: Airport[];
  selectedTerminals: string[];
  onTerminalSelect?: (terminalId: string) => void;
}

export function SelectedDataPanel({
  airports,
  selectedTerminals,
  onTerminalSelect,
}: SelectedDataPanelProps) {
  const [openAirports, setOpenAirports] = useState<string[]>(
    airports.slice(0, 2).map((a) => a.id)
  );

  const toggleAirport = (airportId: string) => {
    setOpenAirports((prev) =>
      prev.includes(airportId)
        ? prev.filter((id) => id !== airportId)
        : [...prev, airportId]
    );
  };

  if (airports.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed rounded-xl bg-muted/30">
        <Plane className="h-12 w-12 text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium text-muted-foreground">
          No Airports Selected
        </h3>
        <p className="text-sm text-muted-foreground/70 max-w-sm mt-2">
          Select a client and navigate through the hierarchy to view terminal
          data
        </p>
      </div>
    );
  }

  const totalTerminals = airports.reduce(
    (acc, a) => acc + a.terminals.length,
    0
  );

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <DoorOpen className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">
            {airports.length} Airport{airports.length !== 1 ? "s" : ""} •{" "}
            {totalTerminals} Terminal{totalTerminals !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
        {airports.map((airport, airportIndex) => (
          <Collapsible
            key={airport.id}
            open={openAirports.includes(airport.id)}
            onOpenChange={() => toggleAirport(airport.id)}
          >
            <div
              className="rounded-lg border bg-card overflow-hidden animate-fade-in"
              style={{ animationDelay: `${airportIndex * 50}ms` }}
            >
              <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between p-3 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg level-airport">
                      <Plane className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-sm">{airport.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {airport.code} • {airport.terminals.length} terminal
                        {airport.terminals.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-muted-foreground transition-transform",
                      openAirports.includes(airport.id) && "rotate-180"
                    )}
                  />
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="border-t bg-muted/20 p-2 space-y-1">
                  {airport.terminals.map((terminal, termIndex) => (
                    <div
                      key={terminal.id}
                      className={cn(
                        "flex items-center justify-between p-2.5 rounded-md",
                        "hover:bg-background transition-all cursor-pointer group",
                        selectedTerminals.includes(terminal.id) &&
                          "bg-accent/10 border border-accent/30"
                      )}
                      onClick={() => onTerminalSelect?.(terminal.id)}
                      style={{ animationDelay: `${termIndex * 30}ms` }}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full level-terminal" />
                        <span className="text-sm">{terminal.name}</span>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Select
                      </Badge>
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </div>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}
