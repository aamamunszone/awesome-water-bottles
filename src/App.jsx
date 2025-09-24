import './App.css';
import React, { Suspense, useEffect, useState } from 'react';
import Bottles from './components/Bottles/Bottles';

const App = () => {
  // const [bottles, setBottles] = useState([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);

  // const fetchBottles = async () => {
  //   try {
  //     setLoading(true);
  //     const res = await fetch('/bottles.json');
  //     if (!res.ok) throw new Error('Failed to fetch Bottles.');
  //     const data = await res.json();
  //     setBottles(data);
  //     setError(null);
  //   } catch (err) {
  //     setError(err.message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchBottles();
  // }, []);


  const fetchBottles = async () => {
    const res = await fetch('/bottles.json');
    return await res.json();
  }

  return (
    <>
      <h1>Buy Awesome Water Bottle</h1>
      {/* {loading && <h1>Loading Bottles...</h1>}
      {error && <p style={{ color: 'red' }}>Error</p>}
      <Bottles bottles={bottles} /> */}

      <Suspense fallback={<h1>Loading Bottles...</h1>}>
        <Bottles fetchBottles={fetchBottles()} />
      </Suspense>
    </>
  );
};

export default App;
