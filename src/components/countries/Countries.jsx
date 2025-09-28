import React, { use, useState } from 'react';
import Country from './Country';

const Countries = ({ countriesDataPromise }) => {
    const countriesData = use(countriesDataPromise)
    const countries = countriesData.countries;
    const [visitedCountry, setVisitedCountry] = useState([]);
    const handleVisitedCountry = (data)=>{
        const newCountry = [...visitedCountry, data];
        setVisitedCountry(newCountry)
    }
    return (
        <div>
            <h2>Country Info: {countries.length}</h2>
            <h2>Total Visited Country : {visitedCountry.length}</h2>
            <ol className='name-list'>
                {
                    visitedCountry.map(visited => <li>{visited.name.common}</li>)
                }
            </ol>
            <div className='country-container'>
                {
                    countries.map(country => <Country handleVisitedCountry={handleVisitedCountry} key={country.ccn3.ccn3} country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;