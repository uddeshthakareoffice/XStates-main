
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // Fetch all countries on initial render
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(
          "https://location-selector.labs.crio.do/countries"
        );
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

    fetchCountries();
  }, []);

  // Fetch states whenever country changes
  useEffect(() => {
    if (!selectedCountry) return;

    const fetchStates = async () => {
      try {
        const response = await fetch(
          `https://location-selector.labs.crio.do/country=${encodeURIComponent(selectedCountry)}/states`
        );

        const data = await response.json();
        setStates(data);
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };

    fetchStates();
  }, [selectedCountry]);

  // Fetch cities whenever country or state changes
  useEffect(() => {
    if (!selectedCountry || !selectedState) return;

    const fetchCities = async () => {
      try {
        const response = await fetch(
          `https://location-selector.labs.crio.do/country=${encodeURIComponent(selectedCountry)}/state=${encodeURIComponent(selectedState)}/cities`
        );

        const data = await response.json();
        setCities(data);
      } catch (error) {
        console.error("Error fetching cities:", error);
      }
    };

    fetchCities();
  }, [selectedCountry, selectedState]);

  // Handle country selection
  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);

    // Reset dependent dropdowns
    setSelectedState("");
    setSelectedCity("");
    setStates([]);
    setCities([]);
  };

  // Handle state selection
  const handleStateChange = (e) => {
    setSelectedState(e.target.value);

    // Reset city selection
    setSelectedCity("");
    setCities([]);
  };

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
  };

  return (
    <div className="container">
      <h2>Location Selector</h2>

      <div className="dropdown-container">

        {/* Country Dropdown */}
        <select
          value={selectedCountry}
          onChange={handleCountryChange}
        >
          <option value="">Select Country</option>

          {countries.map((country) => (
            <option
              key={country}
              value={country}
            >
              {country}
            </option>
          ))}
        </select>

        {/* State Dropdown */}
        <select
          value={selectedState}
          onChange={handleStateChange}
          disabled={!selectedCountry}
        >
          <option value="">Select State</option>

          {states.map((state) => (
            <option
              key={state}
              value={state}
            >
              {state}
            </option>
          ))}
        </select>

        {/* City Dropdown */}
        <select
          value={selectedCity}
          onChange={handleCityChange}
          disabled={!selectedState}
        >
          <option value="">Select City</option>

          {cities.map((city) => (
            <option
              key={city}
              value={city}
            >
              {city}
            </option>
          ))}
        </select>

      </div>

      {/* Display selected location */}
      {selectedCity && (
        <h3>
          You selected {selectedCity}, {selectedState},{" "}
          {selectedCountry}
        </h3>
      )}
    </div>
  );
}

export default App;
