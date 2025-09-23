import React, { useState } from 'react';

const Country = ({country, handleVisitedCountry}) => {
    // console.log(country)
    const [visited, setVisited] = useState(false)
    const handleButton = ()=>{
        setVisited(!visited)
        handleVisitedCountry(country)
    }
    return (
        <div className={`card ${visited && 'visited-card'}`}>
            <img style={{height: '130px'}} src={country.flags.flags.png} alt="" />
            <h2>Name: {country.name.common}</h2>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area}, {country.area.area <= 111369 ? 'Small Country' : 'Big Country'}</p>
            <button onClick={handleButton}>{visited === false? 'Not Visited' : 'Visited'}</button>
        </div>
    );
};

export default Country;