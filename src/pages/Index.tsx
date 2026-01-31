import { useState, useMemo } from "react";
import {
  Building2,
  Tag,
  Globe2,
  Flag,
  MapPin,
  Plane,
  DoorOpen,
} from "lucide-react";
import { mockClients } from "@/data/mockData";
import { DashboardHeader } from "@/components/DashboardHeader";
import { HierarchyBreadcrumb } from "@/components/HierarchyBreadcrumb";
import { HierarchyFilter } from "@/components/HierarchyFilter";
import { StatCard } from "@/components/StatCard";
import { SelectedDataPanel } from "@/components/SelectedDataPanel";

const Index = () => {
  const [selectedPath, setSelectedPath] = useState({
    client: null as string | null,
    brand: null as string | null,
    territory: null as string | null,
    country: null as string | null,
    city: null as string | null,
    airport: null as string | null,
    terminal: null as string | null,
  });

  // Computed options for each level
  const clientOptions = useMemo(() => mockClients, []);

  const selectedClient = useMemo(
    () => mockClients.find((c) => c.id === selectedPath.client),
    [selectedPath.client]
  );

  const brandOptions = useMemo(
    () => selectedClient?.brands || [],
    [selectedClient]
  );

  const selectedBrand = useMemo(
    () => brandOptions.find((b) => b.id === selectedPath.brand),
    [brandOptions, selectedPath.brand]
  );

  const territoryOptions = useMemo(
    () => selectedBrand?.territories || [],
    [selectedBrand]
  );

  const selectedTerritory = useMemo(
    () => territoryOptions.find((t) => t.id === selectedPath.territory),
    [territoryOptions, selectedPath.territory]
  );

  const countryOptions = useMemo(
    () => selectedTerritory?.countries || [],
    [selectedTerritory]
  );

  const selectedCountry = useMemo(
    () => countryOptions.find((c) => c.id === selectedPath.country),
    [countryOptions, selectedPath.country]
  );

  const cityOptions = useMemo(
    () => selectedCountry?.cities || [],
    [selectedCountry]
  );

  const selectedCity = useMemo(
    () => cityOptions.find((c) => c.id === selectedPath.city),
    [cityOptions, selectedPath.city]
  );

  const airportOptions = useMemo(
    () => selectedCity?.airports || [],
    [selectedCity]
  );

  const selectedAirport = useMemo(
    () => airportOptions.find((a) => a.id === selectedPath.airport),
    [airportOptions, selectedPath.airport]
  );

  const terminalOptions = useMemo(
    () => selectedAirport?.terminals || [],
    [selectedAirport]
  );

  // Stats calculation
  const stats = useMemo(() => {
    if (!selectedClient) {
      return {
        brands: 0,
        territories: 0,
        countries: 0,
        cities: 0,
        airports: 0,
        terminals: 0,
      };
    }

    let brands = selectedClient.brands.length;
    let territories = 0;
    let countries = 0;
    let cities = 0;
    let airports = 0;
    let terminals = 0;

    const brandsToCount = selectedBrand ? [selectedBrand] : selectedClient.brands;
    territories = brandsToCount.reduce((acc, b) => acc + b.territories.length, 0);

    const territoriesToCount = selectedTerritory
      ? [selectedTerritory]
      : brandsToCount.flatMap((b) => b.territories);
    countries = territoriesToCount.reduce((acc, t) => acc + t.countries.length, 0);

    const countriesToCount = selectedCountry
      ? [selectedCountry]
      : territoriesToCount.flatMap((t) => t.countries);
    cities = countriesToCount.reduce((acc, c) => acc + c.cities.length, 0);

    const citiesToCount = selectedCity
      ? [selectedCity]
      : countriesToCount.flatMap((c) => c.cities);
    airports = citiesToCount.reduce((acc, c) => acc + c.airports.length, 0);

    const airportsToCount = selectedAirport
      ? [selectedAirport]
      : citiesToCount.flatMap((c) => c.airports);
    terminals = airportsToCount.reduce((acc, a) => acc + a.terminals.length, 0);

    return { brands, territories, countries, cities, airports, terminals };
  }, [
    selectedClient,
    selectedBrand,
    selectedTerritory,
    selectedCountry,
    selectedCity,
    selectedAirport,
  ]);

  // Handlers
  const handleSelectChange = (
    level: keyof typeof selectedPath,
    value: string | null
  ) => {
    const levels = [
      "client",
      "brand",
      "territory",
      "country",
      "city",
      "airport",
      "terminal",
    ] as const;
    const levelIndex = levels.indexOf(level);

    setSelectedPath((prev) => {
      const newPath = { ...prev };
      newPath[level] = value;
      // Clear all downstream selections
      for (let i = levelIndex + 1; i < levels.length; i++) {
        newPath[levels[i]] = null;
      }
      return newPath;
    });
  };

  const handleClearFromLevel = (level: string) => {
    const levels = [
      "client",
      "brand",
      "territory",
      "country",
      "city",
      "airport",
      "terminal",
    ] as const;
    const levelIndex = levels.indexOf(level as any);

    setSelectedPath((prev) => {
      const newPath = { ...prev };
      for (let i = levelIndex; i < levels.length; i++) {
        newPath[levels[i]] = null;
      }
      return newPath;
    });
  };

  const breadcrumbItems = [
    {
      level: "client",
      value: selectedPath.client,
      label: selectedClient?.name || "",
      colorClass: "level-client",
    },
    {
      level: "brand",
      value: selectedPath.brand,
      label: selectedBrand?.name || "",
      colorClass: "level-brand",
    },
    {
      level: "territory",
      value: selectedPath.territory,
      label: selectedTerritory?.name || "",
      colorClass: "level-territory",
    },
    {
      level: "country",
      value: selectedPath.country,
      label: selectedCountry?.name || "",
      colorClass: "level-country",
    },
    {
      level: "city",
      value: selectedPath.city,
      label: selectedCity?.name || "",
      colorClass: "level-city",
    },
    {
      level: "airport",
      value: selectedPath.airport,
      label: selectedAirport?.name || "",
      colorClass: "level-airport",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="mb-8 p-4 rounded-xl bg-card border card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-medium text-muted-foreground mb-2">
                Current Selection
              </h2>
              <HierarchyBreadcrumb
                items={breadcrumbItems}
                onClear={handleClearFromLevel}
              />
            </div>
          </div>
        </div>

        {/* Stats Row */}
        {selectedPath.client && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            <StatCard
              label="Brands"
              value={stats.brands}
              icon={Tag}
              colorClass="level-brand"
              delay={0}
            />
            <StatCard
              label="Territories"
              value={stats.territories}
              icon={Globe2}
              colorClass="level-territory"
              delay={50}
            />
            <StatCard
              label="Countries"
              value={stats.countries}
              icon={Flag}
              colorClass="level-country"
              delay={100}
            />
            <StatCard
              label="Cities"
              value={stats.cities}
              icon={MapPin}
              colorClass="level-city"
              delay={150}
            />
            <StatCard
              label="Airports"
              value={stats.airports}
              icon={Plane}
              colorClass="level-airport"
              delay={200}
            />
            <StatCard
              label="Terminals"
              value={stats.terminals}
              icon={DoorOpen}
              colorClass="level-terminal"
              delay={250}
            />
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Filters Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Hierarchy Filters
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <HierarchyFilter
                label="Client"
                icon={Building2}
                colorClass="level-client"
                options={clientOptions}
                value={selectedPath.client}
                onChange={(v) => handleSelectChange("client", v)}
                placeholder="Select client"
              />
              <HierarchyFilter
                label="Brand"
                icon={Tag}
                colorClass="level-brand"
                options={brandOptions}
                value={selectedPath.brand}
                onChange={(v) => handleSelectChange("brand", v)}
                disabled={!selectedPath.client}
                placeholder={
                  !selectedPath.client ? "Select client first" : "Select brand"
                }
              />
              <HierarchyFilter
                label="Territory"
                icon={Globe2}
                colorClass="level-territory"
                options={territoryOptions}
                value={selectedPath.territory}
                onChange={(v) => handleSelectChange("territory", v)}
                disabled={!selectedPath.brand}
                placeholder={
                  !selectedPath.brand ? "Select brand first" : "Select territory"
                }
              />
              <HierarchyFilter
                label="Country"
                icon={Flag}
                colorClass="level-country"
                options={countryOptions.map((c) => ({
                  id: c.id,
                  name: c.name,
                  code: c.code,
                }))}
                value={selectedPath.country}
                onChange={(v) => handleSelectChange("country", v)}
                disabled={!selectedPath.territory}
                placeholder={
                  !selectedPath.territory
                    ? "Select territory first"
                    : "Select country"
                }
              />
              <HierarchyFilter
                label="City"
                icon={MapPin}
                colorClass="level-city"
                options={cityOptions}
                value={selectedPath.city}
                onChange={(v) => handleSelectChange("city", v)}
                disabled={!selectedPath.country}
                placeholder={
                  !selectedPath.country ? "Select country first" : "Select city"
                }
              />
              <HierarchyFilter
                label="Airport"
                icon={Plane}
                colorClass="level-airport"
                options={airportOptions.map((a) => ({
                  id: a.id,
                  name: a.name,
                  code: a.code,
                }))}
                value={selectedPath.airport}
                onChange={(v) => handleSelectChange("airport", v)}
                disabled={!selectedPath.city}
                placeholder={
                  !selectedPath.city ? "Select city first" : "Select airport"
                }
              />
            </div>
          </div>

          {/* Data Panel */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Terminal Data
            </h2>
            <div className="p-6 rounded-xl bg-card border card-shadow">
              <SelectedDataPanel
                selectedPath={selectedPath}
                terminals={terminalOptions}
                airportName={selectedAirport?.name}
                airportCode={selectedAirport?.code}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
