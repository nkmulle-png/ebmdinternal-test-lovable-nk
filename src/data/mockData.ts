export interface Terminal {
  id: string;
  name: string;
}

export interface Airport {
  id: string;
  name: string;
  code: string;
  terminals: Terminal[];
}

export interface City {
  id: string;
  name: string;
  airports: Airport[];
}

export interface Country {
  id: string;
  name: string;
  code: string;
  cities: City[];
}

export interface Territory {
  id: string;
  name: string;
  countries: Country[];
}

export interface Brand {
  id: string;
  name: string;
  logo?: string;
  territories: Territory[];
}

export interface Client {
  id: string;
  name: string;
  logo?: string;
  brands: Brand[];
}

export const mockClients: Client[] = [
  {
    id: "client-1",
    name: "Global Aviation Corp",
    brands: [
      {
        id: "brand-1",
        name: "SkyFirst Premium",
        territories: [
          {
            id: "territory-1",
            name: "Europe",
            countries: [
              {
                id: "country-1",
                name: "United Kingdom",
                code: "GB",
                cities: [
                  {
                    id: "city-1",
                    name: "London",
                    airports: [
                      {
                        id: "airport-1",
                        name: "Heathrow",
                        code: "LHR",
                        terminals: [
                          { id: "terminal-1", name: "Terminal 1" },
                          { id: "terminal-2", name: "Terminal 2" },
                          { id: "terminal-3", name: "Terminal 3" },
                          { id: "terminal-4", name: "Terminal 4" },
                          { id: "terminal-5", name: "Terminal 5" },
                        ],
                      },
                      {
                        id: "airport-2",
                        name: "Gatwick",
                        code: "LGW",
                        terminals: [
                          { id: "terminal-6", name: "North Terminal" },
                          { id: "terminal-7", name: "South Terminal" },
                        ],
                      },
                    ],
                  },
                  {
                    id: "city-2",
                    name: "Manchester",
                    airports: [
                      {
                        id: "airport-3",
                        name: "Manchester Airport",
                        code: "MAN",
                        terminals: [
                          { id: "terminal-8", name: "Terminal 1" },
                          { id: "terminal-9", name: "Terminal 2" },
                          { id: "terminal-10", name: "Terminal 3" },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                id: "country-2",
                name: "France",
                code: "FR",
                cities: [
                  {
                    id: "city-3",
                    name: "Paris",
                    airports: [
                      {
                        id: "airport-4",
                        name: "Charles de Gaulle",
                        code: "CDG",
                        terminals: [
                          { id: "terminal-11", name: "Terminal 1" },
                          { id: "terminal-12", name: "Terminal 2A" },
                          { id: "terminal-13", name: "Terminal 2B" },
                          { id: "terminal-14", name: "Terminal 2C" },
                        ],
                      },
                      {
                        id: "airport-5",
                        name: "Orly",
                        code: "ORY",
                        terminals: [
                          { id: "terminal-15", name: "Orly 1" },
                          { id: "terminal-16", name: "Orly 2" },
                          { id: "terminal-17", name: "Orly 3" },
                          { id: "terminal-18", name: "Orly 4" },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "territory-2",
            name: "North America",
            countries: [
              {
                id: "country-3",
                name: "United States",
                code: "US",
                cities: [
                  {
                    id: "city-4",
                    name: "New York",
                    airports: [
                      {
                        id: "airport-6",
                        name: "John F. Kennedy",
                        code: "JFK",
                        terminals: [
                          { id: "terminal-19", name: "Terminal 1" },
                          { id: "terminal-20", name: "Terminal 4" },
                          { id: "terminal-21", name: "Terminal 5" },
                          { id: "terminal-22", name: "Terminal 7" },
                          { id: "terminal-23", name: "Terminal 8" },
                        ],
                      },
                      {
                        id: "airport-7",
                        name: "LaGuardia",
                        code: "LGA",
                        terminals: [
                          { id: "terminal-24", name: "Terminal A" },
                          { id: "terminal-25", name: "Terminal B" },
                          { id: "terminal-26", name: "Terminal C" },
                        ],
                      },
                    ],
                  },
                  {
                    id: "city-5",
                    name: "Los Angeles",
                    airports: [
                      {
                        id: "airport-8",
                        name: "Los Angeles International",
                        code: "LAX",
                        terminals: [
                          { id: "terminal-27", name: "Terminal 1" },
                          { id: "terminal-28", name: "Terminal 2" },
                          { id: "terminal-29", name: "Tom Bradley International" },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                id: "country-4",
                name: "Canada",
                code: "CA",
                cities: [
                  {
                    id: "city-6",
                    name: "Toronto",
                    airports: [
                      {
                        id: "airport-9",
                        name: "Pearson International",
                        code: "YYZ",
                        terminals: [
                          { id: "terminal-30", name: "Terminal 1" },
                          { id: "terminal-31", name: "Terminal 3" },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "brand-2",
        name: "BudgetAir Express",
        territories: [
          {
            id: "territory-3",
            name: "Asia Pacific",
            countries: [
              {
                id: "country-5",
                name: "Japan",
                code: "JP",
                cities: [
                  {
                    id: "city-7",
                    name: "Tokyo",
                    airports: [
                      {
                        id: "airport-10",
                        name: "Narita International",
                        code: "NRT",
                        terminals: [
                          { id: "terminal-32", name: "Terminal 1" },
                          { id: "terminal-33", name: "Terminal 2" },
                          { id: "terminal-34", name: "Terminal 3" },
                        ],
                      },
                      {
                        id: "airport-11",
                        name: "Haneda",
                        code: "HND",
                        terminals: [
                          { id: "terminal-35", name: "Terminal 1" },
                          { id: "terminal-36", name: "Terminal 2" },
                          { id: "terminal-37", name: "Terminal 3" },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                id: "country-6",
                name: "Singapore",
                code: "SG",
                cities: [
                  {
                    id: "city-8",
                    name: "Singapore",
                    airports: [
                      {
                        id: "airport-12",
                        name: "Changi Airport",
                        code: "SIN",
                        terminals: [
                          { id: "terminal-38", name: "Terminal 1" },
                          { id: "terminal-39", name: "Terminal 2" },
                          { id: "terminal-40", name: "Terminal 3" },
                          { id: "terminal-41", name: "Terminal 4" },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "client-2",
    name: "TransWorld Holdings",
    brands: [
      {
        id: "brand-3",
        name: "Elite Airways",
        territories: [
          {
            id: "territory-4",
            name: "Middle East",
            countries: [
              {
                id: "country-7",
                name: "United Arab Emirates",
                code: "AE",
                cities: [
                  {
                    id: "city-9",
                    name: "Dubai",
                    airports: [
                      {
                        id: "airport-13",
                        name: "Dubai International",
                        code: "DXB",
                        terminals: [
                          { id: "terminal-42", name: "Terminal 1" },
                          { id: "terminal-43", name: "Terminal 2" },
                          { id: "terminal-44", name: "Terminal 3" },
                        ],
                      },
                      {
                        id: "airport-14",
                        name: "Al Maktoum International",
                        code: "DWC",
                        terminals: [
                          { id: "terminal-45", name: "Passenger Terminal" },
                        ],
                      },
                    ],
                  },
                  {
                    id: "city-10",
                    name: "Abu Dhabi",
                    airports: [
                      {
                        id: "airport-15",
                        name: "Zayed International",
                        code: "AUH",
                        terminals: [
                          { id: "terminal-46", name: "Terminal A" },
                          { id: "terminal-47", name: "Terminal B" },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "client-3",
    name: "Pacific Wings Inc",
    brands: [
      {
        id: "brand-4",
        name: "Island Hopper",
        territories: [
          {
            id: "territory-5",
            name: "Oceania",
            countries: [
              {
                id: "country-8",
                name: "Australia",
                code: "AU",
                cities: [
                  {
                    id: "city-11",
                    name: "Sydney",
                    airports: [
                      {
                        id: "airport-16",
                        name: "Sydney Kingsford Smith",
                        code: "SYD",
                        terminals: [
                          { id: "terminal-48", name: "Terminal 1" },
                          { id: "terminal-49", name: "Terminal 2" },
                          { id: "terminal-50", name: "Terminal 3" },
                        ],
                      },
                    ],
                  },
                  {
                    id: "city-12",
                    name: "Melbourne",
                    airports: [
                      {
                        id: "airport-17",
                        name: "Melbourne Airport",
                        code: "MEL",
                        terminals: [
                          { id: "terminal-51", name: "Terminal 1" },
                          { id: "terminal-52", name: "Terminal 2" },
                          { id: "terminal-53", name: "Terminal 3" },
                          { id: "terminal-54", name: "Terminal 4" },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                id: "country-9",
                name: "New Zealand",
                code: "NZ",
                cities: [
                  {
                    id: "city-13",
                    name: "Auckland",
                    airports: [
                      {
                        id: "airport-18",
                        name: "Auckland Airport",
                        code: "AKL",
                        terminals: [
                          { id: "terminal-55", name: "Domestic Terminal" },
                          { id: "terminal-56", name: "International Terminal" },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
