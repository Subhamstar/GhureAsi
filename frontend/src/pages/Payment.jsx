
// // import axios from 'axios'
// // import React, { useEffect } from 'react';

// // function Payment() {
// //   const [responseId, setResponseId] = React.useState("");
// //   const [responseState, setResponseState] = React.useState([]);

// //   const loadScript = (src) => {
// //     return new Promise((resolve) => {
// //       const script = document.createElement("script");

// //       script.src = src;

// //       script.onload = () => {
// //         resolve(true)
// //       }   
// //       script.onerror = () => {
// //         resolve(false)
// //       }

// //       document.body.appendChild(script);
// //     })
// //   }

// //   const createRazorpayOrder = (amount) => {
// //     let data = JSON.stringify({
// //       amount: amount * 100,
// //       currency: "INR"
// //     })

// //     let config = {
// //       method: "post",
// //       maxBodyLength: Infinity,
// //       url: "http://localhost:3000/orders",
// //       headers: {
// //         'Content-Type': 'application/json'
// //       },
// //       data: data
// //     }

// //     axios.request(config)
// //     .then((response) => {
// //       console.log(JSON.stringify(response.data))
// //       handleRazorpayScreen(response.data.amount)
// //     })
// //     .catch((error) => {
// //       console.log("error at", error)
// //     })
// //   }

// //   const handleRazorpayScreen = async(amount) => {
// //     const res = await loadScript("https:/checkout.razorpay.com/v1/checkout.js")

// //     if (!res) {
// //       alert("Some error at razorpay screen loading")
// //       return;
// //     }

// //     const options = {
// //       key: 'rzp_test_GcZZFDPP0jHtC4',
// //       amount: amount,
// //       currency: 'INR',
// //       name: "papaya coders",
// //       description: "payment to Ghuse Asi",
// //       image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRboeyCGmthH1UzyYOPRNmkHINQ7exH1A9wjA&s",
// //       handler: function (response){
// //         setResponseId(response.razorpay_payment_id)
// //       },
// //       prefill: {
// //         name: "Subham Das",
// //         email: "subham@gmail.com"
// //       },
// //       theme: {
// //         color: "#F4C430"
// //       }
// //     }

// //     const paymentObject = new window.Razorpay(options)
// //     paymentObject.open()
// //   }

// //   const paymentFetch = (e) => {
// //     e.preventDefault();

// //     const paymentId = e.target.paymentId.value;

// //     axios.get(`http://localhost:3000/payment/${paymentId}`)
// //     .then((response) => {
// //       console.log(response.data);
// //       setResponseState(response.data)
// //     })
// //     .catch((error) => {
// //       console.log("error occures", error)
// //     })
// //   }

// //   // useEffect(() => {
// //   //   let data = JSON.stringify({
// //   //     amount: amount * 100,
// //   //   })

// //   //   let config = {
// //   //     method: "post",
// //   //     maxBodyLength: Infinity,
// //   //     url: `http://localhost:5000/capture/${responseId}`,
// //   //     headers: {
// //   //       'Content-Type': 'application/json'
// //   //     },
// //   //     data: data
// //   //   }

// //   //   axios.request(config)
// //   //   .then((response) => {
// //   //     console.log(JSON.stringify(response.data))
// //   //   })
// //   //   .catch((error) => {
// //   //     console.log("error at", error)
// //   //   })
// //   // }, [responseId])

// //   return (
// //     <div className='flex flex-col items-center  h-screen bg-black'>
// //     <div className="Payment">
// //       <button onClick={() => createRazorpayOrder(100)}>Payment of 100Rs.</button>
// //       {responseId && <p>{responseId}</p>}
// //       <h1>This is payment verification form</h1>
// //       <form onSubmit={paymentFetch}>
// //         <input type="text" name="paymentId"className='text-white' />
// //         <button type="submit">Fetch Payment</button>
// //         {responseState.length !==0 && (
// //           <ul>
// //             <li>Amount: {responseState.amount / 100} Rs.</li>
// //             <li>Currency: {responseState.currency}</li>
// //             <li>Status: {responseState.status}</li>
// //             <li>Method: {responseState.method}</li>
// //           </ul>
// //         )}
// //       </form>
// //     </div>
// //     </div>
// //   );
// // }

// // export default Payment;


// import React from "react";
// import {
//   MDBBtn,
//   MDBCard,
//   MDBCardBody,
//   MDBCol,
//   MDBContainer,
//   MDBInput,
//   MDBRow,
// } from "mdb-react-ui-kit";

// export default function Payment() {
//   return (
//     <MDBContainer
//       className="py-5"
//       fluid
//       style={{
//         backgroundImage:
//           // "url(https://mdbcdn.b-cdn.net/img/Photos/Others/background3.webp)",
//           // "url(https://i.pinimg.com/originals/8a/07/95/8a079590b67bbc16dbf732990a91677a.gif)",
//           "url(https://i.pinimg.com/originals/ec/dd/aa/ecddaa6697f57d4406c1b1058822f0f7.gif)",
//           backgroundSize: "cover",       // ensures full coverage
//     backgroundPosition: "center",  // centers the image
//     backgroundRepeat: "no-repeat", // prevents tiling
//     minHeight: "100vh",     
//     backgroundColor: "#198754"       
//       }}
      
//     >
//       <MDBRow className=" d-flex justify-content-center align-items-center h-100">
//         <MDBCol md="10" lg="8" xl="5">
//           <MDBCard className="rounded-5 "style={{ backgroundColor: "green" }}>
//             <MDBCardBody className="p-4 text-white"style={{ backgroundColor: "#198754" }}>
//               <div className="text-center mb-4 pb-2 ">
//                 <h3>Congratulations 🚀🚀</h3>
//                 <h6>Payment Page 💳</h6>
//               </div>
//               <p className="fw-bold mb-4 pb-2">Saved cards:</p>
//               <div className="d-flex flex-row align-items-center mb-4 pb-1">
//                 <img
//                   className="img-fluid"
//                   src="https://img.icons8.com/color/48/000000/mastercard-logo.png"
//                 />
//                 <div className="flex-fill mx-3">
//                   <div className="form-outline">
//                     <MDBInput
//                       label="Card Number"
//                       id="form1"
//                       type="text"
//                       size="lg"
//                       value="**** **** **** 3193"
//                     />
//                   </div>
//                 </div>
//                 <a href="#!">Remove card</a>
//               </div>
//               <div className="d-flex flex-row align-items-center mb-4 pb-1">
//                 <img
//                   className="img-fluid"
//                   src="https://img.icons8.com/color/48/000000/visa.png"
//                 />
//                 <div className="flex-fill mx-3">
//                   <div className="form-outline">
//                     <MDBInput
//                       label="Card Number"
//                       id="form2"
//                       type="text"
//                       size="lg"
//                       value="**** **** **** 4296"
//                     />
//                   </div>
//                 </div>
//                 <a href="#! ">Remove card</a>
//               </div>
//               <p className="fw-bold mb-4">Add new card:</p>
//               <MDBInput
//                 label="Cardholder's Name"
//                 id="form3"
//                 type="text"
//                 size="lg"
//                 defaultValue="Subham Das"
//               />
//               <MDBRow className="my-4">
//                 <MDBCol size="7">
//                   <MDBInput
//                     label="Card Number"
//                     id="form4"
//                     type="text"
//                     size="lg"
//                     defaultValue="1234 5678 1234 5678"
//                   />
//                 </MDBCol>
//                 <MDBCol size="3">
//                   <MDBInput
//                     label="Expire"
//                     id="form5"
//                     type="password"
//                     size="lg"
//                     placeholder="MM/YYYY"
//                     max={3}
//                   />
//                 </MDBCol>
//                 <MDBCol size="2">
//                   <MDBInput
//                     label="CVV"
//                     id="form6"
//                     type="password"
//                     size="lg"
//                     placeholder="CVV"
//                   />
//                 </MDBCol>
//               </MDBRow>
//               <MDBBtn color="success" size="lg" block>
//                 Add card
//               </MDBBtn>
//             </MDBCardBody>
//           </MDBCard>
//         </MDBCol>
//       </MDBRow>
//     </MDBContainer>
//   );
// }

import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe('pk_test_51N2v5aSByxk1J0X3Z4Y6g7Q8e9z5f3d');

const CARD_OPTIONS = {
  style: {
    base: {
      color: 'gray',
      fontSize: '16px',
      '::placeholder': {
        color: '#aaa',
      },
    },
    invalid: {
      color: '#ff4d4d',
    },
  },
};

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [paymentError, setPaymentError] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (error) {
      setPaymentError(error.message);
      setPaymentSuccess(null);
    } else {
      // Simulated response (Replace with your backend call)
      setPaymentSuccess('✅ Payment successful!');
      setPaymentError(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      <label className="block text-sm font-semibold mb-1">Card Details</label>
      <div className="p-3 border rounded bg-white text-black">
        <CardElement options={CARD_OPTIONS} />
      </div>
      <button
        type="submit"
        disabled={!stripe}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded transition duration-300"
      >
        Pay
      </button>
      {paymentError && <div className="text-red-400 font-medium">{paymentError}</div>}
      {paymentSuccess && <div className="text-green-400 font-medium">{paymentSuccess}</div>}
    </form>
  );
};

const Payment = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black px-4">
      <div className="bg-[#1e1e1e] rounded-xl p-8 shadow-xl w-full max-w-md text-white">
        <div className="flex items-center justify-center mb-6">
          <img
            src="https://img.icons8.com/color/48/000000/mastercard-logo.png"
            alt="Card Icon"
            className="mr-2 w-6 h-6"
          />
          <h2 className="text-2xl font-bold bg-green-600 px-3 py-1 rounded">
            Stripe Payment
          </h2>
        </div>
        <Elements stripe={stripePromise}>
          <PaymentForm />
        </Elements>
      </div>
    </div>
  );
};

export default Payment;

