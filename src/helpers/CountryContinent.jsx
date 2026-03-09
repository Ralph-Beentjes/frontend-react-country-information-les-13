function countryContinent(country){
    switch (country.continents[0]){
        case "Africa":
            return "africa";
        case "Europe":
            return "europe";
        case "Asia":
            return "asia";
        case "North America":
            return "north-america";
        case "South America":
            return "south-america";
        case "Oceania":
            return "oceania";
        case "Antarctica":
            return "antarctica";
        default:
            console.log("Continent not found");
    }
}

export default countryContinent;