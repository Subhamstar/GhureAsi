// import React, {useState, useContext} from "react";
// import './booking.css';
// import { Form, FormGroup , ListGroup, ListGroupItem, Button} from 'reactstrap';

// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../../context/AuthContext";
// import { BASE_URL } from "../../utils/config";
// import CardBorder from "../CardBorder/CardBorder";

// function getCurrentDate() {
//     const today = new Date();
//     const year = today.getFullYear();
//     let month = today.getMonth() + 1;
//     let day = today.getDate();
  
//     // Add leading zero if month or day is a single digit
//     month = month < 10 ? `0₹{month}` : month;
//     day = day < 10 ? `0₹{day}` : day;
  
//     return `₹{year}-₹{month}-₹{day}`;
//   }

// const Booking = ({tour,avgRating}) =>{

//     const {price, reviews, title} = tour;
//     const navigate = useNavigate()

//     const {user} = useContext(AuthContext)
    
//     const[booking, setBooking]=useState({
//         userId: user && user._id,
//         userEmail: user && user.email,
//         tourName: title,
//         fullName:'',
//         phone:'',
//         guestSize:1,
//         bookAt:''
//     })

//     const handleChange = e=>{
//         setBooking(prev=>({...prev,[e.target.id]:e.target.value}))
//     };

//     const serviceFee = 10;
//     const totalAmount = Number(price) * Number(booking.guestSize) + Number(serviceFee);

//     // Send data to the Server
//     const handleClick = async e=>{
//         e.preventDefault()

//         console.log(booking);

//         try {
//             if(!user || user === undefined || user === null) {
//                 return alert('Please Sign In')
//             }
//             const res = await fetch(`${BASE_URL}/booking`, {
//                 method: 'post',
//                 headers: {
//                     'content-type': 'application/json'
//                 }, 
//                 credentials: 'include',
//                 body: JSON.stringify(booking)
//             })
//             const result = await res.json()
            
//             if(!res.ok){
//                 return alert(result.message)
//             }
//             navigate("/thank-you");

//         } catch(err) {
//             alert(err.message)
//         }

        
//     }

//     return(
//         <div className="booking">
//             <CardBorder/>
//             <div className="booking__bg"></div>
//             <div className="booking__top d-flex align-items-center justify-content-between">
//                 <h3>₹{price} <span>/per person</span></h3>
//                 <span className="tour__rating d-flex align-items-center ">
//                     <i className="ri-star-fill"></i>
//                     {avgRating  === 0 ? null: avgRating} ({reviews ?.length})
//                 </span>
//             </div>

//             <div className="booking__form">
//                 <h5>Information</h5>
//                 <Form className="booking__info-form" onSubmit={handleClick}>
//                     <FormGroup>
//                         <input type="text" placeholder="Full Name" id="fullName" required onChange={handleChange} />
//                     </FormGroup>
//                     <FormGroup>
//                         <input type="number" placeholder="Phone" id="phone" required onChange={handleChange} />
//                     </FormGroup>
//                     <FormGroup className="d-flex align-items-center gap-3">
//                         <input type="date" placeholder="" id="bookAt" required onChange={handleChange} min={getCurrentDate()} className="custom-date-input"/>
//                         <input type="number" placeholder="Guest" id="guestSize" required onChange={handleChange} min="0" />
//                     </FormGroup>
//                 </Form>
//             </div>

//             <div className="booking__bottom">
//                 <ListGroup>
//                     <ListGroupItem className="border-0 px-0">
//                         <h5 className="d-flex align-items-center gap-1">₹{price} <i className="ri-close-line"></i> 1 person</h5>
//                         <span>₹{price}</span>
//                     </ListGroupItem>
//                     <ListGroupItem className="border-0 px-0">
//                         <h5>Service Charge</h5>
//                         <span>₹{serviceFee}</span>
//                     </ListGroupItem>
//                     <ListGroupItem className="border-0 px-0 total">
//                         <h5>Total</h5>
//                         <span>₹{totalAmount}</span>
//                     </ListGroupItem>
//                 </ListGroup>
//                 <Button className="btn primary__btn w-100 mt-4" onClick={handleClick}>Book Now</Button>
//             </div>
//         </div>
//     );
// };

// export default Booking;






// 2nd time 


// import React, { useState, useContext } from "react";
// import "./booking.css";
// import {
//   Form,
//   FormGroup,
//   ListGroup,
//   ListGroupItem,
//   Button,
// } from "reactstrap";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../../context/AuthContext";
// import { BASE_URL } from "../../utils/config";
// import CardBorder from "../CardBorder/CardBorder";

// // ✅ Fix: Correct date string format
// function getCurrentDate() {
//   const today = new Date();
//   const year = today.getFullYear();
//   let month = today.getMonth() + 1;
//   let day = today.getDate();

//   month = month < 10 ? `0${month}` : month;
//   day = day < 10 ? `0${day}` : day;

//   return `${year}-${month}-${day}`;
// }

// const Booking = ({ tour, avgRating }) => {
//   const { price, reviews, title } = tour;
//   const navigate = useNavigate();
//   const { user } = useContext(AuthContext);

//   const [booking, setBooking] = useState({
//     userId: user && user._id,
//     userEmail: user && user.email,
//     tourName: title,
//     fullName: "",
//     phone: "",
//     guestSize: 1,
//     bookAt: "",
//   });

//   const handleChange = (e) => {
//     setBooking((prev) => ({
//       ...prev,
//       [e.target.id]: e.target.value,
//     }));
//   };

//   const serviceFee = 10;
//   const totalAmount =
//     Number(price) * Number(booking.guestSize) + Number(serviceFee);

//   // ✅ Fix: Use only form onSubmit, not button onClick
//   const handleClick = async (e) => {
//     e.preventDefault();

//     if (!user || user === undefined || user === null) {
//       return alert("Please Sign In");
//     }

//     try {
//       const res = await fetch(`${BASE_URL}/booking`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "include", // ✅ Important for sending cookies
//         body: JSON.stringify(booking),
//       });

//       const result = await res.json();

//       if (!res.ok) {
//         return alert(result.message);
//       }

//       navigate("/thank-you");
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   return (
//     <div className="booking">
//       <CardBorder />
//       <div className="booking__bg"></div>

//       <div className="booking__top d-flex align-items-center justify-content-between">
//         <h3>₹{price} <span>/per person</span></h3>
//         <span className="tour__rating d-flex align-items-center">
//           <i className="ri-star-fill"></i>
//           {avgRating === 0 ? null : avgRating} ({reviews?.length})
//         </span>
//       </div>

//       <div className="booking__form">
//         <h5>Information</h5>
//         <Form className="booking__info-form" onSubmit={handleClick}>
//           <FormGroup>
//             <input
//               type="text"
//               placeholder="Full Name"
//               id="fullName"
//               required
//               onChange={handleChange}
//             />
//           </FormGroup>
//           <FormGroup>
//             <input
//               type="number"
//               placeholder="Phone"
//               id="phone"
//               required
//               onChange={handleChange}
//             />
//           </FormGroup>
//           <FormGroup className="d-flex align-items-center gap-3">
//             <input
//               type="date"
//               id="bookAt"
//               required
//               onChange={handleChange}
//               min={getCurrentDate()}
//               className="custom-date-input"
//             />
//             <input
//               type="number"
//               placeholder="Guest"
//               id="guestSize"
//               required
//               onChange={handleChange}
//               min="1"
//             />
//           </FormGroup>
//           {/* ✅ Submit via form */}
//           <Button type="submit" className="btn primary__btn w-100 mt-4">
//             Book Now
//           </Button>
//         </Form>
//       </div>

//       <div className="booking__bottom">
//         <ListGroup>
//           <ListGroupItem className="border-0 px-0">
//             <h5 className="d-flex align-items-center gap-1">
//               ₹{price} <i className="ri-close-line"></i> 1 person
//             </h5>
//             <span>₹{price}</span>
//           </ListGroupItem>
//           <ListGroupItem className="border-0 px-0">
//             <h5>Service Charge</h5>
//             <span>₹{serviceFee}</span>
//           </ListGroupItem>
//           <ListGroupItem className="border-0 px-0 total">
//             <h5>Total</h5>
//             <span>₹{totalAmount}</span>
//           </ListGroupItem>
//         </ListGroup>
//       </div>
//     </div>
//   );
// };

// export default Booking;





// 3rd time
import React, { useState, useContext } from 'react'
import './booking.css'
import { Form, FormGroup, ListGroup, ListGroupItem, Button } from 'reactstrap'

import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { BASE_URL } from '../../utils/config'

const Booking = ({ tour, avgRating }) => {
   const { price, reviews, title } = tour
   const navigate = useNavigate()

   const { user } = useContext(AuthContext)

   const [booking, setBooking] = useState({
      userId: user && user._id,
      userEmail: user && user.email,
      tourName: title,
      fullName: '',
      phone: '',
      guestSize: 1,
      bookAt: ''
   })

   const handleChange = e => {
      setBooking(prev => ({ ...prev, [e.target.id]: e.target.value }))
   }

   const serviceFee = 99
   const totalAmount = Number(price) * Number(booking.guestSize) + Number(serviceFee)

   const handleClick = async e => {
      e.preventDefault()
      console.log(booking)

      try {
         if (!user || user === undefined || user === null) {
            return alert('Please sign in')
         }

         const res = await fetch(`${BASE_URL}/booking`, {
            method: 'post',
            headers: {
               'content-type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(booking)
         })

         const result = await res.json()

         if(!res.ok) {
            return alert(result.message)
         }
         navigate('/thank-you')
      } catch (error) {
         alert(error.message)
      }   
   }

   return (
      <div className='booking'>
         <div className="booking__top d-flex align-items-center justify-content-between">
            <h3>₹{price} <span>/per person</span></h3>
            <span className="tour__rating d-flex align-items-center">
               <i class='ri-star-fill' style={{ 'color': 'var(--secondary-color)' }}></i>
               {avgRating === 0 ? null : avgRating} ({reviews?.length})
            </span>
         </div>

         {/* =============== BOOKING FORM START ============== */}
         <div className="booking__form text-white" >
            <h5>Information</h5>
            <Form className='booking__info-form' onSubmit={handleClick}>
               <FormGroup>
                  <input type="text" placeholder='Full Name' id='fullName' required
                     onChange={handleChange} />
               </FormGroup>
               <FormGroup>
                  <input type="tel" placeholder='Phone' id='phone' required
                     onChange={handleChange} />
               </FormGroup>
               <FormGroup className='d-flex align-items-center gap-3 '>
                <div className=' text-pink-400 p-2 rounded'>
                  <input type="date" placeholder='' id='bookAt' required 
                     onChange={handleChange} />
                     </div>
                  <input type="number" placeholder='Guest' id='guestSize' required
                     onChange={handleChange} />
               </FormGroup>
            </Form>
         </div>
         {/* =============== BOOKING FORM END ================ */}


         {/* =============== BOOKING BOTTOM ================ */}
         <div className="booking__bottom">
            <ListGroup>
               <ListGroupItem className='border-0 px-0'>
                  <h5 className='d-flex align-items-center gap-1'>${price} <i class='ri-close-line'></i> 1 person</h5>
                  <span> ₹{price}</span>
               </ListGroupItem>
               <ListGroupItem className='border-0 px-0'>
                  <h5>Service charge</h5>
                  <span>₹{serviceFee}</span>
               </ListGroupItem>
               <ListGroupItem className='border-0 px-0 total'>
                  <h5>Total</h5>
                  <span>₹{totalAmount}</span>
               </ListGroupItem>
            </ListGroup>

            <Button className='btn primary__btn w-100 mt-4' onClick={handleClick}>Book Now</Button>
         </div>
      </div>
   )
}

export default Booking