import axios from "axios";
import { APP_CONFIG } from "../configs/config";
import type { Country } from "../types";

const api = axios.create({ baseURL: APP_CONFIG.API_URL });

// NOTE: Provided JSON contains countries and states in a single endpoint
// For demo only, simulating separate state API endpoint
export const statesApi = {
  getByCountry: async (countryCode: string) => {
    const response = await api.get<Country[]>("/countriesArray"); 
    const country = response.data.find(c => c.code === countryCode);
    return country?.states || [];
  },
};