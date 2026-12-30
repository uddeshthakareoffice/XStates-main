 import React, { useState, useEffect } from "react";
import "./App.css";

const BASE_URL = "https://location-selector.labs.crio.do";

async function fetchJsonArray(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

function App() {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        const data = await fetchJsonArray(`${BASE_URL}/countries`, controller.signal);
        setCountries(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching countries:", error);
          setCountries([]);
        }
      }
    })();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!selectedCountry) return;
    const controller = new AbortController();

    (async () => {
      try {
        const url = `${BASE_URL}/country=${encodeURIComponent(selectedCountry)}/states`;
        const data = await fetchJsonArray(url, controller.signal);
        setStates(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching states:", error);
          setStates([]);
        }
      }
    })();

    return () => controller.abort();
  }, [selectedCountry]);

  useEffect(() => {
    if (!selectedCountry || !selectedState) return;
    const controller = new AbortController();

    (async () => {
      try {
        const url = `${BASE_URL}/country=${encodeURIComponent(selectedCountry)}/state=${encodeURIComponent(selectedState)}/cities`;
        const data = await fetchJsonArray(url, controller.signal);
        setCities(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching cities:", error);
          setCities([]);
        }
      }
    })();

    return () => controller.abort();
  }, [selectedCountry, selectedState]);

  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);
    setSelectedState("");
    setSelectedCity("");
    setStates([]);
    setCities([]);
  };

  const handleStateChange = (e) => {
    setSelectedState(e.target.value);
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
        <select
          aria-label="Select Country"
          value={selectedCountry}
          onChange={handleCountryChange}
        >
          <option value="">Select Country</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        <select
          aria-label="Select State"
          value={selectedState}
          onChange={handleStateChange}
          disabled={!selectedCountry}
        >
          <option value="">Select State</option>
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        <select
          aria-label="Select City"
          value={selectedCity}
          onChange={handleCityChange}
          disabled={!selectedState}
        >
          <option value="">Select City</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {selectedCity && (
        <h3>
          You selected {selectedCity}, {selectedState}, {selectedCountry}
        </h3>
      )}
    </div>
  );
}

export default App;
