import { FaCity, FaUsers } from "react-icons/fa";
import type { State } from "../types";

interface CityCardProps {
  selectedState?: State;
}


const CityCard = ({ selectedState }: CityCardProps) => {
  if (!selectedState) {
    return (
      <div className="text-center py-14 md:py-20">
        <FaCity className="text-6xl text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-md md:text-lg">
          Please select a country and a state to view the list.
        </p>
      </div>
    );
  }

  const totalPopulation = selectedState.cities.reduce(
    (acc, city) => acc + city.population,
    0
  );

  return (
    <section>
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl p-6 mb-8 shadow-lg">
        <div className="flex items-center gap-5 md:gap-6 lg:gap-7">
          <FaUsers className="text-4xl" />
          <div>
            <p className="text-sm opacity-90">Total Citizens</p>
            <h2 className="text-3xl font-bold">
              {totalPopulation.toLocaleString()}
            </h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6">
        {selectedState.cities.map((city) => (
          <article
            key={city.name}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-md hover:shadow-xl duration-300 transition-all "
          >
            <div className="flex items-start gap-5 md:gap-6 lg:gap-7">
              <FaCity className="text-3xl text-indigo-500 mt-1" />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {city.name}
                </h3>
                <div className="flex items-center gap-2 text-gray-600">
                  <FaUsers className="text-sm" />
                  <p className="text-sm">
                    {city.population.toLocaleString()} people
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CityCard;
