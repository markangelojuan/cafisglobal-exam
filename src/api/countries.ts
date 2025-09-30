import axios from "axios";
import type { Country } from "../types";
import { APP_CONFIG } from "../configs/config";

const api = axios.create({ baseURL: APP_CONFIG.API_URL });

export const countriesApi = {
  getAll: async (): Promise<Country[]> => {
    const response = await api.get<Country[]>("/countriesArray");
    return response.data;
  },
};

