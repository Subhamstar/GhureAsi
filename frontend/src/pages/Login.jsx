// import React from 'react'
// import {Container, Row, Col, Form, FormGroup, Button} from 'reactstrap'
// import {Link, useNavigate} from 'react-router-dom'
// import '../styles/login.css'
// import { useState, useContext } from 'react'
// import { AiFillGoogleCircle } from 'react-icons/ai';
// import loginImg from '../assets/images/login.png'
// import userIcon from '../assets/images/user.png'

// import {AuthContext} from './../context/AuthContext'
// import {BASE_URL} from './../utils/config'
// import CardBorder from '../components/CardBorder/CardBorder'
// import OAuth from '../components/Auth/OAuth'

// const Login = () => {

//   const[credentials, setCredentials]=useState({
//     email: undefined,
//     password: undefined
//   });

//   const {dispatch} = useContext(AuthContext)
//   const navigate = useNavigate()
  
//   const handleChange = e => {
//     setCredentials(prev=>({...prev,[e.target.id]:e.target.value}))
//   };

//   const handleClick = async e => {
//     e.preventDefault();

//     dispatch({types: 'LOGIN_START'})
    
//     try {

//       const res = await fetch(`${BASE_URL}/auth/login`, {
//         method: 'post',
//         headers: {
//           'content-type': 'application/json'
//         },
//         credentials: 'include',
//         body: JSON.stringify(credentials)
//       })

//       const result = await res.json()
//       if(!res.ok) alert(result.message)

//       // console.log(result.data)

//       dispatch({type: 'LOGIN_SUCCESS', payload: result.data})
//       navigate('/')

//     } catch(err) {
//       dispatch({type: 'LOGIN_FAILURE', payload: err.message})
//     }
//   }

//   return (
//     <section>
//       <Container>
//         <Row>
//           <Col lg='8' className='m-auto'>
//             <div className="login__container d-flex justify-content-between">
//               <div className="login__img">
//                 <img src={loginImg} alt="Login Image" />
//               </div>

//               <div className="login__form-wrapper">
//                 <CardBorder/>
//                 <div className="login__form">
//                   <div className="user">
//                     <img src={userIcon} alt="User Icon" />
//                   </div>
//                   <h2>Login</h2>

//                   <Form onSubmit={handleClick}>
//                     <FormGroup>
//                       <input type="email" placeholder='Email' required id='email' 
//                       onChange={handleChange} />
//                     </FormGroup>
//                     <FormGroup>
//                       <input type="password" placeholder='Password' required id='password' 
//                       onChange={handleChange} />
//                     </FormGroup>
//                     <div className='flex flex-col space-y-3'>
//                     <Button className='btn secondary__btn auth__btn py-2 px-4 rounded-md w-full'
//                     type="submit">
//                       Login
//                     </Button>
//                     {/* {/* <Button type='button'className='btn secondary__btn auth__btn py-2 px-4 rounded-md w-full' */}
//                     {/* > */}
//                       {/* <OAuth/> */}
//                       {/* <AiFillGoogleCircle className='text-2xl mr-2' /> Google icon */}
//                      {/* </Button>  */ }

//                      <div className="mt-3">
//                           <OAuth />
//                       </div>

//                     </div>
                    
//                   </Form>
//                   <p>Don't have an Account ? <Link to='/register'>Create one now !</Link></p>
//                 </div>
//               </div>
              
//             </div>
//           </Col>
//         </Row>
//       </Container>
//     </section>
//   )
// }

// export default Login


import React, { useState } from 'react'
import { Container, Row, Col, Form, FormGroup, Button } from 'reactstrap'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/login.css'
import { AiFillGoogleCircle } from 'react-icons/ai';
import loginImg from '../assets/images/login.png'
import userIcon from '../assets/images/user.png'
import CardBorder from '../components/CardBorder/CardBorder'
import OAuth from '../components/Auth/OAuth'

// 🔥 Firebase imports
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase' // Make sure this is correctly imported

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials((prev) => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  const handleClick = async (e) => {
    e.preventDefault();

    const { email, password } = credentials;

    try {
      // 🔥 Firebase login
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      console.log("Login success:", user);

      // Redirect to home
      navigate('/');
    } catch (error) {
      console.error("Login error:", error.message);
      alert("Login failed: " + error.message);
    }
  };

  return (
    <section>
      <Container>
        <Row>
          <Col lg='8' className='m-auto'>
            <div className="login__container d-flex justify-content-between">
              <div className="login__img">
                <img src={loginImg} alt="Login" />
              </div>

              <div className="login__form-wrapper">
                <CardBorder />
                <div className="login__form">
                  <div className="user">
                    <img src={userIcon} alt="User Icon" />
                  </div>
                  <h2>Login</h2>

                  <Form onSubmit={handleClick}>
                    <FormGroup>
                      <input
                        type="email"
                        placeholder='Email'
                        required
                        id='email'
                        onChange={handleChange}
                      />
                    </FormGroup>
                    <FormGroup>
                      <input
                        type="password"
                        placeholder='Password'
                        required
                        id='password'
                        onChange={handleChange}
                      />
                    </FormGroup>
                    <div className='flex flex-col space-y-3'>
                      <Button
                        className='btn secondary__btn auth__btn py-2 px-4 rounded-md w-full'
                        type="submit"
                      >
                        Login
                      </Button>

                      <div className="mt-3">
                        <OAuth /> {/* You can configure this for Google sign-in */}
                      </div>
                    </div>
                  </Form>

                  <p>Don't have an Account? <Link to='/register'>Create one now!</Link></p>
                </div>
              </div>

            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Login
