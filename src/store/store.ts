import { create } from 'zustand';
import type { Country, State } from '../types';

interface CountriesState {
    countries: Country[];
    selectedCountry?: Country;
    states: State[];
    selectedState?: State;
    setStates: (states: State[]) => void;
    setCountries: (countries: Country[]) => void;
    setSelectedCountry: (country: Country) => void;
    setSelectedState: (state?: State) => void;
}

export const useStore = create<CountriesState>((set) => ({
    countries: [],
    states: [],
    selectedCountry: undefined,
    selectedState: undefined,
    setStates: (states) => set({ states }),
    setCountries: (countries) => set({ countries}),
    setSelectedCountry: (country) => set({ selectedCountry: country, selectedState: undefined }),
    setSelectedState: (state) => set({ selectedState: state }),
}))