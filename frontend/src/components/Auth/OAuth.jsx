// // import React from 'react';
// // import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth';
// // import { app } from '../../firebase';
// // import { useDispatch } from 'react-redux';
// // import { signInSuccess } from '../../redux/user/userSlice';

// // const OAuth = () => {
// //   const dispatch = useDispatch();

// //   const handleGoogleClick = async () => {
// //     try {
// //       // Initialize the Google Auth provider
// //       const provider = new GoogleAuthProvider();
// //       const auth = getAuth(app);

// //       // Open the Google sign-in popup
// //       const result = await signInWithPopup(auth, provider);

// //       // Make a request to your backend with the Google user details
// //       const res = await fetch(`http://localhost:4000/api/v1/auth/google`, {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json',
// //         },
// //         body: JSON.stringify({
// //           name: result.user.displayName,
// //           email: result.user.email,
// //         }),
// //       });

// //       // Parse the response from the backend
// //       const data = await res.json();

// //       // Dispatch the user data to Redux store on successful sign-in
// //       dispatch(signInSuccess(data));

// //     } catch (error) {
// //       console.error('Could not sign in with Google, Error: ', error);
// //     }
// //   };

// //   return (
// //     <button
// //       type="button"
// //       onClick={handleGoogleClick}
// //       className="bg-white text-black p-2 rounded-md border-2 border-gray-500"
// //     >
// //       Continue with Google
// //     </button>
// //   );
// // };

// // export default OAuth;
// import React from 'react';
// import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth';
// import { app } from '../../firebase';
// import { useDispatch } from 'react-redux';
// import { signInSuccess } from '../../redux/user/userSlice';
// import { useNavigate } from 'react-router-dom'; // ✅ import

// const OAuth = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate(); // ✅ initialize

//   const handleGoogleClick = async () => {
//     try {
//       const provider = new GoogleAuthProvider();
//       const auth = getAuth(app);

//       const result = await signInWithPopup(auth, provider);

//       const res = await fetch(`http://localhost:4000/api/v1/auth/google`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           name: result.user.displayName,
//           email: result.user.email,
//         }),
//       });

//       const data = await res.json();

//       dispatch(signInSuccess(data));

//       // ✅ Redirect to home page after successful login
//       navigate('/');

//     } catch (error) {
//       console.error('Could not sign in with Google, Error: ', error);
//     }
//   };

//   return (
//     <button
//       type="button"
//       onClick={handleGoogleClick}
//       className="bg-white text-black p-2 rounded-md border-2 border-gray-500"
//     >
//       Continue with Google
//     </button>
//   );
// };

// export default OAuth;
import React, { useContext } from 'react';
import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { auth } from '../../firebase'; // ✅ make sure this is named export from firebase.js
import './OAuth.css'; // ✅ import your CSS file
const OAuth = () => {
  const navigate = useNavigate();
  const { dispatch } = useContext(AuthContext);

  const handleGoogleClick = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      // Optional: send data to your backend
      await fetch(`http://localhost:4000/api/v1/auth/google`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: result.user.displayName,
          email: result.user.email,
        }),
      });

      // Dispatch to AuthContext
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {
          username: result.user.displayName,
          email: result.user.email,
        },
      });

      // Redirect to home
      navigate('/');

    } catch (error) {
      console.error('Could not sign in with Google, Error: ', error.message);
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: error.message,
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleClick}
      className="google-button"
    >
      Continue with Google
    </button>
  );
};

export default OAuth;
