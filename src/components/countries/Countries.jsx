import React, { use } from 'react';
import Country from './Country';

const Countries = ({countriesDataPromise}) => {
    const countriesData = use(countriesDataPromise)
    const countries = countriesData.countries;
    return (
        <div>
            <h2>Country Info: {countries.length}</h2>
            <div className='country-container'>
                {
                    countries.map(country => <Country key={country.ccn3.ccn3} country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;