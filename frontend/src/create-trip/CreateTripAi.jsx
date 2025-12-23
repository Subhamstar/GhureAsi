// import React from 'react';
// import GooglePlacesAutocomplete from 'react-google-places-autocomplete';

// function CreateTripAi() {
//     const [place, setPlace] =React.useState(); 
//   return (
//     <div className='sm:px-10 md:px-32 lg:px-56 xl:px-70 px-5 mt-10 bg-black text-white'>
//       <h2 className='font-bold text-3xl'>Tell Us Your Travel Preference</h2>
//       <p className='mt-3 text-white text-xl'>
//         Just provide some basic information, and our trip planner will generate a customized itinerary based on your preferences.
//       </p>

//       <div className='mt-20'>
//         <h2 className='text-xl my-3 font-medium'>What is your destination of choice?</h2>
//         <GooglePlacesAutocomplete
//   apiKey={"AIzaSyAJNM0Fgi-cg9He2flax0Ydc-RdcymATPs"}
//   selectProps={{
//     value: place,
//     onChange: (newValue) => {
//       setPlace(newValue);
//       console.log(newValue);
//     }
//   }}
// />

//       </div>
//     </div>
//   );
// }

// export default CreateTripAi;


import React, { useState } from 'react';
import LocationSearch from './components/LocationSearch.js';
import { SelectBudgetOptions,SelectNoOfPersons } from '../constants/Option.jsx';
import { Button } from 'reactstrap';
function CreateTripAi() {
  const [selectedLocation, setSelectedLocation] = useState(null);

  return (
    <div className='bg-black min-h-screen flex flex-col'>

    <div className='sm:px-10 md:px-32 lg:px-56 xl:px-70 px-10 mt-10 bg-black text-white'>
      <h2 className='font-bold text-3xl text-emerald-500 '> ☠️ Tell Us Your Travel Preference ✈️🛩️</h2>
      <p className='mt-3 mx-12 text-white text-xl'>
      ✨ Just provide a few basic details, and our smart trip planner will craft a personalized itinerary tailored to your vibe! Whether you're chasing sunsets on the beach 🌅, exploring hidden mountain trails 🏔️, or craving vibrant city adventures 🏙️—we’ve got you covered. 🌍✈️🌴🥥
Let’s make your next journey unforgettable! 💼📍💫


      </p>

      <div className='mt-20'>
        <h2 className='text-xl my-3 font-medium text-emerald-400'>What is your destination of choice ?🍒🪴</h2>
        <LocationSearch
          onSelect={(place) => {
            console.log('Selected location:', place);
            setSelectedLocation(place);
          }}
        />
        {selectedLocation && (
          <div className='mt-4 text-green-300'>
            Selected: {selectedLocation.properties.name}, {selectedLocation.properties.country}
          </div>
        )}
      </div>
      <div>
      <h2 className='text-xl my-3 font-medium text-emerald-400'>How many days are you planning your trip ?🌴🥂</h2>
        <input className='w-full p-2 rounded border text-black' placeholder={'Ex. 2'}type="number" />
      </div>

        
      <div className="fustify-start mt-10">
  {/* Budget Section */}
  <h2 className="text-xl my-4 font-medium text-emerald-400">What is Your Budget ?⛺🎋</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
    {SelectBudgetOptions.map((item, index) => (
      <div
        key={index}
        className="p-2 border border-gray-700 rounded-2xl text-center transition-transform duration-200 hover:shadow-xl hover:scale-105 bg-gray-900"
      >
        <div className="text-4xl mb-3 text-white">{item.icon}</div>
        <h2 className="font-bold text-lg mb-1 text-white">{item.title}</h2>
        <p className="text-sm text-gray-300">{item.desc}</p>
      </div>
    ))}
  </div>

  {/* Travel Companions Section */}
  <h2 className="text-xl my-4 font-medium text-emerald-400 mt-20">
    Who do you plan on traveling with on your next adventure ?🏕️🌳
  </h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
    {SelectNoOfPersons.map((item, index) => (
      <div
        key={index}
        className="p-4 border border-gray-700 rounded-2xl text-center transition-transform duration-200 hover:shadow-xl hover:scale-105 bg-gray-900"
      >
        <div className="text-4xl mb-3 text-white">{item.icon}</div>
        <h2 className="font-bold text-lg mb-1 text-white">{item.title}</h2>
        <p className="text-sm text-gray-300">{item.desc}</p>
      </div>
    ))}
  </div>
</div>
  {/* Bottom Section Spacer */}
  <div className="justify-end flex my-16 text-center">
  <a
    href="/trip-ai"
    className="inline-block bg-green-400 text-black px-6 py-2 font-semibold no-underline text-lg text-center shadow-md hover:rounded-full transition duration-300 ease-in-out hover:bg-red hover:text-white"
  >
    Generate Trip
  </a>
</div>



    </div>
    </div>
  );
}

export default CreateTripAi;

