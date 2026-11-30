import { useEffect, useState } from 'react'
import Countries from './components/Countries'
import './App.css'

function App() {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() =>{
    fetch("https://xcountries-backend.labs.crio.do/all")
      .then(response => response.json())
      .then(data => setCountries(data))
      .catch((error) => {console.error("Error fetching data:", error)});
  }, [])

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <input
        type="text"
        class="search-bar"
        placeholder="Search for countries..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="dashbord-card">
        <Countries countries={filteredCountries} />
      </div>
    </div>
    
  )
}

export default App
