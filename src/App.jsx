import { useState, useEffect } from 'react'
import random from 'random'
import './App.css'
import Character from './components/Character'

async function getRandomCharacter() {
  const url = new URL('https://rickandmortyapi.com/api/character');
  const page = random.int(1, 42);
  url.search = new URLSearchParams({
    page: page.toString(),
  }).toString()
  const response = await fetch(url, {
    method: 'GET'
  })
  if (!response.ok) {
    throw new Error(response.statusText);
  }
  const result = await response.json();
  const id = random.int(1, result.results.length);
  return(result.results[id - 1]);
}

function App() {
  const [char, setChar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError("");
        const c = await getRandomCharacter();
        if (!cancelled) setChar(c);
      } catch (e) {
        if (!cancelled) setError(e?.message || "Failed to load");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  if (loading) return <div className='loading'>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!char) return <div>No characters...</div>;
  return (
    <>
        <h1>RANDOM CHARACTER</h1>
        <Character obj={char} />
    </>
  )
}

export default App
