import { Check, ChevronsUpDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface FilterOption {
  id: string;
  name: string;
  code?: string;
}

interface HierarchyMultiFilterProps {
  label: string;
  icon: LucideIcon;
  colorClass: string;
  options: FilterOption[];
  values: string[];
  onChange: (values: string[]) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function HierarchyMultiFilter({
  label,
  icon: Icon,
  colorClass,
  options,
  values,
  onChange,
  disabled = false,
  placeholder,
}: HierarchyMultiFilterProps) {
  const [open, setOpen] = useState(false);

  const selectedOptions = options.filter((opt) => values.includes(opt.id));

  const toggleOption = (optionId: string) => {
    if (values.includes(optionId)) {
      onChange(values.filter((v) => v !== optionId));
    } else {
      onChange([...values, optionId]);
    }
  };

  const clearAll = () => {
    onChange([]);
  };

  const selectAll = () => {
    onChange(options.map((o) => o.id));
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-2 p-4 rounded-xl border bg-card transition-all duration-300",
        disabled ? "opacity-50" : "card-shadow hover:card-shadow-hover"
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn("p-2 rounded-lg", colorClass)}>
            <Icon className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-sm font-medium text-foreground">{label}</span>
        </div>
        {values.length > 0 && (
          <Badge variant="secondary" className="text-xs">
            {values.length} selected
          </Badge>
        )}
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            disabled={disabled || options.length === 0}
            className="w-full justify-between bg-background border-input h-auto min-h-10"
          >
            <div className="flex flex-wrap gap-1 flex-1 text-left">
              {selectedOptions.length === 0 ? (
                <span className="text-muted-foreground">
                  {placeholder || `Select ${label.toLowerCase()}`}
                </span>
              ) : selectedOptions.length <= 2 ? (
                selectedOptions.map((opt) => (
                  <Badge
                    key={opt.id}
                    variant="secondary"
                    className="mr-1 text-xs"
                  >
                    {opt.name}
                    {opt.code && ` (${opt.code})`}
                  </Badge>
                ))
              ) : (
                <Badge variant="secondary" className="text-xs">
                  {selectedOptions.length} {label.toLowerCase()} selected
                </Badge>
              )}
            </div>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[300px] p-0 dropdown-shadow" align="start">
          <Command>
            <CommandInput placeholder={`Search ${label.toLowerCase()}...`} />
            <div className="flex items-center gap-2 p-2 border-b">
              <Button
                variant="ghost"
                size="sm"
                onClick={selectAll}
                className="text-xs h-7"
              >
                Select All
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAll}
                className="text-xs h-7"
              >
                Clear All
              </Button>
            </div>
            <CommandList>
              <CommandEmpty>No {label.toLowerCase()} found.</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.id}
                    value={option.name}
                    onSelect={() => toggleOption(option.id)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        values.includes(option.id)
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                    <span>{option.name}</span>
                    {option.code && (
                      <span className="ml-auto text-xs text-muted-foreground">
                        {option.code}
                      </span>
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {/* Selected items quick view */}
      {selectedOptions.length > 2 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {selectedOptions.slice(0, 3).map((opt) => (
            <Badge
              key={opt.id}
              variant="outline"
              className="text-xs cursor-pointer hover:bg-destructive/10"
              onClick={() => toggleOption(opt.id)}
            >
              {opt.name}
              <X className="ml-1 h-3 w-3" />
            </Badge>
          ))}
          {selectedOptions.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{selectedOptions.length - 3} more
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
