import { useEffect } from "react";
import CustomSelect from "../components/CustomSelect";
import CityCard from "../components/CityCard";
import { countriesApi } from "../api/countries";
import { useStore } from "../store/store";
import { toast } from "react-toastify";
import { statesApi } from "../api/states";

const Dashboard = () => {
  const {
    setCountries,
    countries,
    selectedCountry,
    setStates,
    states,
    selectedState,
    setSelectedCountry,
    setSelectedState,
  } = useStore();

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const data = await countriesApi.getAll();
        setCountries(data);
      } catch (err) {
        toast.error("Failed to load countries.");
        console.error(err);
      }
    };
    fetchCountries();
  }, [setCountries]);

  // NOTE: Provided JSON contains countries and states in a single endpoint
  // For demo only, simulating separate state API endpoint
  useEffect(() => {
    if (!selectedCountry) return;
    const fetchStates = async () => {
      try {
        const data = await statesApi.getByCountry(selectedCountry.code);
        setStates(data);
      } catch (err) {
        toast.error("Failed to load states.");
        console.error(err);
      }
    };

    fetchStates();
  }, [selectedCountry, setStates]);

  return (
    <main className="container mx-auto p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center md:text-left">
          Explore Cities Around the World
        </h1>
        <p className="text-gray-600 text-sm text-center md:text-left md:text-lg">
          Select a country and state to view population data
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-10">
        <header className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CustomSelect
            id="country-select"
            label="Country"
            value={selectedCountry?.code || ""}
            options={countries.map((country) => ({
              value: country.code,
              label: country.name,
            }))}
            onChange={(code) => {
              const country = countries.find(
                (country) => country.code === code
              );
              if (country) setSelectedCountry(country);
              setSelectedState(undefined);
            }}
          />
          <CustomSelect
            id="state-select"
            label="State"
            value={selectedState?.code || ""}
            options={
              states?.map((state) => ({
                value: state.code,
                label: state.name,
              })) || []
            }
            onChange={(code) => {
              const state = states?.find((state) => state.code === code);
              if (state) setSelectedState(state);
            }}
            isDisabled={!selectedCountry}
          />
        </header>
      </div>

      <CityCard selectedState={selectedState} />
    </main>
  );
};

export default Dashboard;
