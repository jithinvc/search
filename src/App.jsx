import { useEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';

import Search from './Search';
import './App.css';

const fetchBooks = async (query) => {
  const response = await fetch(
    `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${query}&format=json&origin=*`
  );
  const data = await response.json();
  const results = data?.query?.search;
  return results.map((value) => ({ label: value.title, key: value.timeStamp }));
};

function App() {
  const [list, setList] = useState([]);

  //
  // useEffect(async () => {
  //   const fetchPokemon = async () => {
  //     const response = await fetch(
  //       'https://pokeapi.co/api/v2/pokemon?limit=1000'
  //     );
  //     const data = await response.json();
  //     setList(data.results); // ✅ Use results array
  //   };

  //   fetchPokemon();
  // }, []);

  return (
    <div>
      <div>hello</div>
      <Search fetchApi={fetchBooks} labelClassName={'textColorBlue'} />
    </div>
  );
}

export default App;
