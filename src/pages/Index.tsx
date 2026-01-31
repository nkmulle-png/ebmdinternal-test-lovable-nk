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
import { mockClients, Airport } from "@/data/mockData";
import { DashboardHeader } from "@/components/DashboardHeader";
import { HierarchyBreadcrumb } from "@/components/HierarchyBreadcrumb";
import { HierarchyFilter } from "@/components/HierarchyFilter";
import { HierarchyMultiFilter } from "@/components/HierarchyMultiFilter";
import { StatCard } from "@/components/StatCard";
import { SelectedDataPanel } from "@/components/SelectedDataPanel";

const Index = () => {
  // Client is single-select, rest are multi-select
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedTerritories, setSelectedTerritories] = useState<string[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedAirports, setSelectedAirports] = useState<string[]>([]);
  const [selectedTerminals, setSelectedTerminals] = useState<string[]>([]);

  // Computed options - union of all children from selected parents
  const clientOptions = useMemo(() => mockClients, []);

  const client = useMemo(
    () => mockClients.find((c) => c.id === selectedClient),
    [selectedClient]
  );

  const brandOptions = useMemo(() => client?.brands || [], [client]);

  const selectedBrandObjects = useMemo(
    () => brandOptions.filter((b) => selectedBrands.includes(b.id)),
    [brandOptions, selectedBrands]
  );

  // Territory options: union from all selected brands (or all if none selected)
  const territoryOptions = useMemo(() => {
    const brandsToUse =
      selectedBrandObjects.length > 0 ? selectedBrandObjects : brandOptions;
    const territories = brandsToUse.flatMap((b) => b.territories);
    // Dedupe by id
    return Array.from(new Map(territories.map((t) => [t.id, t])).values());
  }, [selectedBrandObjects, brandOptions]);

  const selectedTerritoryObjects = useMemo(
    () => territoryOptions.filter((t) => selectedTerritories.includes(t.id)),
    [territoryOptions, selectedTerritories]
  );

  // Country options: union from selected territories
  const countryOptions = useMemo(() => {
    const territoriesToUse =
      selectedTerritoryObjects.length > 0
        ? selectedTerritoryObjects
        : territoryOptions;
    const countries = territoriesToUse.flatMap((t) => t.countries);
    return Array.from(new Map(countries.map((c) => [c.id, c])).values());
  }, [selectedTerritoryObjects, territoryOptions]);

  const selectedCountryObjects = useMemo(
    () => countryOptions.filter((c) => selectedCountries.includes(c.id)),
    [countryOptions, selectedCountries]
  );

  // City options: union from selected countries
  const cityOptions = useMemo(() => {
    const countriesToUse =
      selectedCountryObjects.length > 0
        ? selectedCountryObjects
        : countryOptions;
    const cities = countriesToUse.flatMap((c) => c.cities);
    return Array.from(new Map(cities.map((c) => [c.id, c])).values());
  }, [selectedCountryObjects, countryOptions]);

  const selectedCityObjects = useMemo(
    () => cityOptions.filter((c) => selectedCities.includes(c.id)),
    [cityOptions, selectedCities]
  );

  // Airport options: union from selected cities
  const airportOptions = useMemo(() => {
    const citiesToUse =
      selectedCityObjects.length > 0 ? selectedCityObjects : cityOptions;
    const airports = citiesToUse.flatMap((c) => c.airports);
    return Array.from(new Map(airports.map((a) => [a.id, a])).values());
  }, [selectedCityObjects, cityOptions]);

  const selectedAirportObjects = useMemo(
    () => airportOptions.filter((a) => selectedAirports.includes(a.id)),
    [airportOptions, selectedAirports]
  );

  // Final airports to display (selected or all available)
  const displayedAirports: Airport[] = useMemo(() => {
    return selectedAirportObjects.length > 0
      ? selectedAirportObjects
      : airportOptions;
  }, [selectedAirportObjects, airportOptions]);

  // Stats calculation
  const stats = useMemo(() => {
    if (!client) {
      return {
        brands: 0,
        territories: 0,
        countries: 0,
        cities: 0,
        airports: 0,
        terminals: 0,
      };
    }

    const brandsCount =
      selectedBrands.length > 0 ? selectedBrands.length : brandOptions.length;
    const territoriesCount =
      selectedTerritories.length > 0
        ? selectedTerritories.length
        : territoryOptions.length;
    const countriesCount =
      selectedCountries.length > 0
        ? selectedCountries.length
        : countryOptions.length;
    const citiesCount =
      selectedCities.length > 0 ? selectedCities.length : cityOptions.length;
    const airportsCount =
      selectedAirports.length > 0
        ? selectedAirports.length
        : airportOptions.length;
    const terminalsCount = displayedAirports.reduce(
      (acc, a) => acc + a.terminals.length,
      0
    );

    return {
      brands: brandsCount,
      territories: territoriesCount,
      countries: countriesCount,
      cities: citiesCount,
      airports: airportsCount,
      terminals: terminalsCount,
    };
  }, [
    client,
    selectedBrands,
    selectedTerritories,
    selectedCountries,
    selectedCities,
    selectedAirports,
    brandOptions,
    territoryOptions,
    countryOptions,
    cityOptions,
    airportOptions,
    displayedAirports,
  ]);

  // Handlers
  const handleClientChange = (value: string | null) => {
    setSelectedClient(value);
    // Clear all downstream selections
    setSelectedBrands([]);
    setSelectedTerritories([]);
    setSelectedCountries([]);
    setSelectedCities([]);
    setSelectedAirports([]);
    setSelectedTerminals([]);
  };

  const handleBrandsChange = (values: string[]) => {
    setSelectedBrands(values);
    // Clear downstream selections
    setSelectedTerritories([]);
    setSelectedCountries([]);
    setSelectedCities([]);
    setSelectedAirports([]);
    setSelectedTerminals([]);
  };

  const handleTerritoriesChange = (values: string[]) => {
    setSelectedTerritories(values);
    setSelectedCountries([]);
    setSelectedCities([]);
    setSelectedAirports([]);
    setSelectedTerminals([]);
  };

  const handleCountriesChange = (values: string[]) => {
    setSelectedCountries(values);
    setSelectedCities([]);
    setSelectedAirports([]);
    setSelectedTerminals([]);
  };

  const handleCitiesChange = (values: string[]) => {
    setSelectedCities(values);
    setSelectedAirports([]);
    setSelectedTerminals([]);
  };

  const handleAirportsChange = (values: string[]) => {
    setSelectedAirports(values);
    setSelectedTerminals([]);
  };

  const handleTerminalSelect = (terminalId: string) => {
    setSelectedTerminals((prev) =>
      prev.includes(terminalId)
        ? prev.filter((t) => t !== terminalId)
        : [...prev, terminalId]
    );
  };

  const handleClearFromLevel = (level: string) => {
    switch (level) {
      case "client":
        handleClientChange(null);
        break;
      case "brand":
        handleBrandsChange([]);
        break;
      case "territory":
        handleTerritoriesChange([]);
        break;
      case "country":
        handleCountriesChange([]);
        break;
      case "city":
        handleCitiesChange([]);
        break;
      case "airport":
        handleAirportsChange([]);
        break;
      case "terminal":
        setSelectedTerminals([]);
        break;
    }
  };

  const breadcrumbItems = [
    {
      level: "client",
      values: selectedClient ? [selectedClient] : [],
      labels: client ? [client.name] : [],
      colorClass: "level-client",
    },
    {
      level: "brand",
      values: selectedBrands,
      labels: selectedBrandObjects.map((b) => b.name),
      colorClass: "level-brand",
      isMulti: true,
    },
    {
      level: "territory",
      values: selectedTerritories,
      labels: selectedTerritoryObjects.map((t) => t.name),
      colorClass: "level-territory",
      isMulti: true,
    },
    {
      level: "country",
      values: selectedCountries,
      labels: selectedCountryObjects.map((c) => c.name),
      colorClass: "level-country",
      isMulti: true,
    },
    {
      level: "city",
      values: selectedCities,
      labels: selectedCityObjects.map((c) => c.name),
      colorClass: "level-city",
      isMulti: true,
    },
    {
      level: "airport",
      values: selectedAirports,
      labels: selectedAirportObjects.map((a) => a.name),
      colorClass: "level-airport",
      isMulti: true,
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
        {selectedClient && (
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
              {/* Client is single-select */}
              <HierarchyFilter
                label="Client"
                icon={Building2}
                colorClass="level-client"
                options={clientOptions}
                value={selectedClient}
                onChange={handleClientChange}
                placeholder="Select client"
              />

              {/* Brand onwards are multi-select */}
              <HierarchyMultiFilter
                label="Brands"
                icon={Tag}
                colorClass="level-brand"
                options={brandOptions}
                values={selectedBrands}
                onChange={handleBrandsChange}
                disabled={!selectedClient}
                placeholder={
                  !selectedClient ? "Select client first" : "Select brands"
                }
              />
              <HierarchyMultiFilter
                label="Territories"
                icon={Globe2}
                colorClass="level-territory"
                options={territoryOptions}
                values={selectedTerritories}
                onChange={handleTerritoriesChange}
                disabled={!selectedClient}
                placeholder={
                  !selectedClient
                    ? "Select client first"
                    : "Select territories"
                }
              />
              <HierarchyMultiFilter
                label="Countries"
                icon={Flag}
                colorClass="level-country"
                options={countryOptions.map((c) => ({
                  id: c.id,
                  name: c.name,
                  code: c.code,
                }))}
                values={selectedCountries}
                onChange={handleCountriesChange}
                disabled={!selectedClient}
                placeholder={
                  !selectedClient ? "Select client first" : "Select countries"
                }
              />
              <HierarchyMultiFilter
                label="Cities"
                icon={MapPin}
                colorClass="level-city"
                options={cityOptions}
                values={selectedCities}
                onChange={handleCitiesChange}
                disabled={!selectedClient}
                placeholder={
                  !selectedClient ? "Select client first" : "Select cities"
                }
              />
              <HierarchyMultiFilter
                label="Airports"
                icon={Plane}
                colorClass="level-airport"
                options={airportOptions.map((a) => ({
                  id: a.id,
                  name: a.name,
                  code: a.code,
                }))}
                values={selectedAirports}
                onChange={handleAirportsChange}
                disabled={!selectedClient}
                placeholder={
                  !selectedClient ? "Select client first" : "Select airports"
                }
              />
            </div>
          </div>

          {/* Data Panel */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Airports & Terminals
            </h2>
            <div className="p-6 rounded-xl bg-card border card-shadow">
              <SelectedDataPanel
                airports={displayedAirports}
                selectedTerminals={selectedTerminals}
                onTerminalSelect={handleTerminalSelect}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
