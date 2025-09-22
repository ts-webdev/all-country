import { Suspense } from 'react';
import './App.css'
import Countries from './components/countries/Countries';

const countriesDataPromise = fetch('https://openapi.programming-hero.com/api/all').then(res => res.json());


function App() {

  return (
    <>
      <h1>All Countries Information</h1>
      <Suspense fallback={<p className='loading'>Loading...</p>}>
        <Countries countriesDataPromise={countriesDataPromise}></Countries>
      </Suspense>
    </>
  )
}

export default App
