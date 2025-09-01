import React, { useState, useEffect, useCallback } from 'react';

const debounce = (fn, delay) => {
  let timerId;
  function wrapper(...args) {
    const ctx = this; // dynamic this
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(ctx, args), delay);
  }
  wrapper.clear = () => clearTimeout(timerId);
  return wrapper;
};

const useFetch = (fetchApi) => {
  const [results, setResults] = useState([]);
  const [query, setQuery] = useState('');
  const debouncedFecth = useCallback(
    debounce((q) => fetchApi(q).then((options) => setResults(options)), 1000),
    []
  );

  useEffect(() => {
    if (!query) return;
    debouncedFecth(query);

    return () => debouncedFecth.clear();
  }, [query]);

  return { results, setQuery, query };
};

function Search(props) {
  const { fetchApi, labelClassName } = props;
  const { results, setQuery, query } = useFetch(fetchApi);
  const handleSearchChange = (event) => {
    setQuery(event.target.value);
  };

  return (
    <div>
      <input type="text" onChange={handleSearchChange} value={query} />
      <div>
        {results.map((result) => (
          <div key={result.key} className={labelClassName}>
            {result.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;
