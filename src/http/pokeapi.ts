import { Cache } from "./pokecache.js"

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private static readonly locationURL = `${PokeAPI.baseURL}/location-area`;
  private static readonly pokemonURL = `${PokeAPI.baseURL}/pokemon`;

  #cache = new Cache(1000 * 60 * 5);

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ? pageURL : PokeAPI.locationURL;
    let data = this.#cache.get(url);
    if (data) {
      return data as Promise<ShallowLocations>;
    }
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }
    data = response.json();
    this.#cache.add(url, data);
    return data as Promise<ShallowLocations>;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.locationURL}/${locationName}`;
    let data = this.#cache.get(url);
    if (data) {
      return data as Promise<Location>;
    }
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }
    data = response.json();
    this.#cache.add(url, data);
    return data as Promise<Location>;
  }

  async fetchPokemon(name: string): Promise<Pokemon> {
    const url = `${PokeAPI.pokemonURL}/${name}`;
    let data = this.#cache.get(url);
    if (data) {
      return data as Promise<Pokemon>;
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    data = response.json();
    this.#cache.add(url, data);
    return data as Promise<Pokemon>;
  }
}

export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: [
        {
            name: string;
            url: string;
        }
    ];
};

export type Location = {
  id: number;
  name: string;
  location: {
    name: string;
    url: string;
  };
  pokemon_encounters: [
    {
        pokemon: {
          name: string;
        };
    }
  ];
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: [
    {
      base_stat: number;
      stat: {
        name: string;
      };
    }
  ];
  types: [
    {
      type: {
        name: string;
      };
    }
  ];
};