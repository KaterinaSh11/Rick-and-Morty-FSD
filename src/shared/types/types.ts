export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  image: string;
  created: string;
};

export type Location = {
  id: number;
  name: string;
  type: string;
  dimension: string;
  created: string;
};

export type Episode = {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  created: string;
};

export type BaseItem = {
  id: number;
  name: string;
};

export type CategoryType = "characters" | "locations" | "episodes";

export type CategoryItem = Character | Location | Episode;
