// // components/LocationSearch.js
// import React, { useState } from 'react';

// function LocationSearch({ onSelect }) {
//   const [query, setQuery] = useState('');
//   const [results, setResults] = useState([]);

//   const handleSearch = async (e) => {
//     const value = e.target.value;
//     setQuery(value);

//     if (value.length > 2) {
//       const res = await fetch(`https://photon.komoot.io/api/?q=${value}&limit=5`);
//       const data = await res.json();
//       setResults(data.features);
//     } else {
//       setResults([]);
//     }
//   };

//   const handleSelect = (place) => {
//     setQuery(place.properties.name);
//     setResults([]);
//     onSelect(place);
//   };

//   return (
//     <div className="relative">
//       <input
//         type="text"
//         className="w-full p-2 rounded border text-black"
//         value={query}
//         onChange={handleSearch}
//         placeholder="Search destination..."
//       />
//       {results.length > 0 && (
//         <ul className="absolute bg-white border mt-1 rounded max-h-48 overflow-y-auto w-full z-10 text-black">
//           {results.map((place, index) => (
//             <li
//               key={index}
//               className="p-2 hover:bg-gray-200 cursor-pointer"
//               onClick={() => handleSelect(place)}
//             >
//               {place.properties.name}, {place.properties.city || place.properties.country}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default LocationSearch;


import React, { useState } from 'react';

const LocationSearch = ({ onSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  // const apiKey = process.env.REACT_APP_GOMAPS_API_KEY;
  // autocomplete = new google.maps.places.Autocomplete(input, options);
  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length < 2) return;

    try {
      
      const res = await fetch(`https://maps.gomaps.pro/maps/api/js?v=3.exp&libraries=${value}&apiKey=${"AlzaSyG-SUp-s52E7D9L-2qxnDDGjrecRIcBZ0j"}`);
      const data = await res.json();
      setResults(data?.features || []);
    } catch (err) {
      console.error('Error fetching from Gomaps API', err);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search location"
        className="w-full p-2 rounded border text-black"
        value={query}
        onChange={handleSearch}
      />
      <ul className="bg-white text-black rounded mt-2 max-h-40 overflow-y-auto">
        {results.map((place, idx) => (
          <li
            key={idx}
            className="p-2 cursor-pointer hover:bg-gray-300"
            onClick={() => onSelect(place)}
          >
            {place.properties.name}, {place.properties.country}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LocationSearch;
