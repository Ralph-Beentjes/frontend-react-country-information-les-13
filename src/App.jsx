import './App.css';
import axios from 'axios';
import React from "react";
import worldMap from './assets/world_map.png'
import countryContinent from "./helpers/CountryContinent.jsx";
import millionCalculator from "./helpers/MillionCalculator.jsx";

function App() {
    const [countries, setCountries] = React.useState([]);
    const [singleCountry, setSingleCountry] = React.useState([]);
    const [error, toggleError] = React.useState(false);

    async function handleClick(){
        try {
            const result = await axios.get('https://restcountries.com/v3.1/all?fields=flags,name,population,continents');
            setCountries(result.data)
            console.log(result);
        } catch (e){
            console.error(e);
        }
    }

    async function handleSearch(e){
        e.preventDefault();

        let countryInput = e.target.countryInput.value;

        try {
            toggleError(false);
            setSingleCountry([]);
            const result = await axios.get(`https://restcountries.com/v3.1/name/${countryInput}`)
            setSingleCountry(result.data);
            console.log(result.data);
        } catch (e){
            console.error(e);
            toggleError(true);
        }
    }

    return (
        <>
            <img src={worldMap} alt="Wereldkaart" />

            <form onSubmit={handleSearch}>
                <label htmlFor="countryInput">Land:</label>
                <input type="text" name="countryInput" id="countryInput" />
                <button type="submit">Zoeken</button>
            </form>

            {singleCountry.map((country) =>(
                <React.Fragment key={country.name.common}>
                    <div className="single-country-header">
                        <img src={country.flags.png} alt="Vlag van het land" className="single-flag" />
                        <h2>{country.name.common}</h2>
                    </div>
                    <p>{country.name.common} is situated in {country.subregion} and the capital is {country.capital}.</p>
                    <p>It has a population of {millionCalculator(country.population)} million people and it borders with {country.borders.length} neighboring countries.</p>
                    <p>Websites can be found on {country.tld[0]} domains.</p>
                </React.Fragment>
            ))}

            {error && <p>{countryInput.value} bestaat niet. Probeer het opnieuw.</p>}

            <button type="button" onClick={handleClick}>Landen</button>
            <ul className="countries-list">
                {countries
                    .sort((a, b) => a.population - b.population)
                    .map((country) =>(
                    <li key={country.name.common}>
                        <div className="country-flag-name">
                            <img src={country.flags.png} alt="Nationale vlag" className="country-flags" />
                            <h2 className={countryContinent(country)}>{country.name.common}</h2>
                        </div>
                        <p>Has a population of {country.population} people</p>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default App
