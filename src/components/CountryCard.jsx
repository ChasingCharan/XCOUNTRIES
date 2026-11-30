const CountryCard = ({country}) =>{
    return (
        <div className="country-card">
            <img src={country.png} alt={`${country.common} flag`} className="country-flag" />
            <h2 className="country-name">{country.common}</h2>
        </div>
    );

}

export default CountryCard;