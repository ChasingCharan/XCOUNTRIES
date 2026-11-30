import CountryCard from "./CountryCard";

const Countries = ({ countries }) => {
    return (
        <>
            {countries.map((country) => (
                <CountryCard key={country.common} country={country} />
            ))}
        </>
    );
};

export default Countries;