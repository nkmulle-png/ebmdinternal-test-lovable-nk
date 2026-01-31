import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface FilterOption {
  id: string;
  name: string;
  code?: string;
}

interface HierarchyFilterProps {
  label: string;
  icon: LucideIcon;
  colorClass: string;
  options: FilterOption[];
  value: string | null;
  onChange: (value: string | null) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function HierarchyFilter({
  label,
  icon: Icon,
  colorClass,
  options,
  value,
  onChange,
  disabled = false,
  placeholder,
}: HierarchyFilterProps) {
  return (
    <div className={cn(
      "flex flex-col gap-2 p-4 rounded-xl border bg-card transition-all duration-300",
      disabled ? "opacity-50" : "card-shadow hover:card-shadow-hover"
    )}>
      <div className="flex items-center gap-2">
        <div className={cn("p-2 rounded-lg", colorClass)}>
          <Icon className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="text-sm font-medium text-foreground">{label}</span>
      </div>
      <Select
        value={value || ""}
        onValueChange={(val) => onChange(val || null)}
        disabled={disabled || options.length === 0}
      >
        <SelectTrigger className="w-full bg-background border-input">
          <SelectValue placeholder={placeholder || `Select ${label.toLowerCase()}`} />
        </SelectTrigger>
        <SelectContent className="dropdown-shadow">
          {options.map((option) => (
            <SelectItem key={option.id} value={option.id}>
              <div className="flex items-center gap-2">
                <span>{option.name}</span>
                {option.code && (
                  <span className="text-xs text-muted-foreground">
                    ({option.code})
                  </span>
                )}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
