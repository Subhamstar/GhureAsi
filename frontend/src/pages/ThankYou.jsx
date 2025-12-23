// import React from "react";
// import {Container, Row, Col, Button} from 'reactstrap'
// import {Link} from 'react-router-dom'
// import '../styles/thank-you.css'

// const ThankYou = () => {
//     return(
//         <>
//             <section>
//                 <Container>
//                     <Row>
//                         <Col lg='12' className="pt-5 text-center">
//                             <div className="thank__you">
//                                 <span>
//                                     <i className="ri-checkbox-circle-line"></i>
//                                 </span>
//                                 <h1 className="mb-3 fw-semibold">Thank You</h1>
//                                 <h3 className="mb-4">Your Tour is booked</h3>

//                                 <Button className="btn primary__btn w-25 home-button">
//                                     <Link to='/home'>
//                                         Back to Home
//                                     </Link>
//                                 </Button>
//                             </div>
//                         </Col>
//                     </Row>
//                 </Container>
//             </section>
//         </>
//     )
// }

// export default ThankYou;

// import React from "react";
// import { Container, Row, Col, Button } from 'reactstrap';
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import '../styles/thank-you.css';

// const ThankYou = () => {
//     return (
//         <section>
//             <Container>
//                 <Row>
//                     <Col lg='12' className="pt-5 text-center">
//                         <motion.div
//                             className="thank__you"
//                             initial={{ opacity: 0, scale: 0.8 }}
//                             animate={{ opacity: 1, scale: 1 }}
//                             transition={{ duration: 0.6, ease: "easeOut" }}
//                         >
//                             <motion.span
//                                 initial={{ scale: 0, rotate: 180 }}
//                                 animate={{ scale: 1, rotate: 0 }}
//                                 transition={{ type: "spring", stiffness: 200 }}
//                             >
//                                 <i className="ri-checkbox-circle-line" style={{ fontSize: "4rem", color: "green" }}></i>
//                             </motion.span>

//                             <motion.h1
//                                 className="mb-3 fw-semibold"
//                                 initial={{ y: -30, opacity: 0 }}
//                                 animate={{ y: 0, opacity: 1 }}
//                                 transition={{ delay: 0.2 }}
//                             >
//                                 Thank You
//                             </motion.h1>

//                             <motion.h3
//                                 className="mb-4"
//                                 initial={{ y: -20, opacity: 0 }}
//                                 animate={{ y: 0, opacity: 1 }}
//                                 transition={{ delay: 0.4 }}
//                             >
//                                 Your Tour is booked
//                             </motion.h3>

//                             <motion.div
//                                 initial={{ opacity: 0, y: 20 }}
//                                 animate={{ opacity: 1, y: 0 }}
//                                 transition={{ delay: 0.6 }}
//                             >
//                                 <Button className="btn primary__btn w-25 home-button">
//                                     <Link to='/home' style={{ color: 'white', textDecoration: 'none' }}>
//                                         Back to Home
//                                     </Link>
//                                 </Button>
//                             </motion.div>
//                         </motion.div>
//                     </Col>
//                 </Row>
//             </Container>
//         </section>
//     );
// };

// export default ThankYou;



import React from "react";
import { Container, Row, Col, Button } from 'reactstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/thank-you.css';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

const ThankYou = () => {

    const title = "Thank You ❤️".split("");

    return (
        <section className="animated__bg">
            <Container>
                <Row>
                    <Col lg="12" className="pt-5 text-center">
                        <motion.div
                            className="thank__you"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {/* Icon Animation */}
                            <motion.div
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                            >
                                <motion.i
                                    className="ri-checkbox-circle-line"
                                    style={{ fontSize: "4rem", color: "limegreen" }}
                                    animate={{ scale: [1, 1.2, 1], boxShadow: ["0 0 0", "0 0 20px lime", "0 0 0"] }}
                                    transition={{
                                        repeat: Infinity,
                                        repeatType: "loop",
                                        duration: 1.5
                                    }}
                                />
                            </motion.div>

                            {/* Animated Letters */}
                            <motion.h1 className="mb-3 fw-semibold" style={{ display: "inline-block" }}>
                                {title.map((char, index) => (
                                    <motion.span
                                        key={index}
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        style={{ display: "inline-block" }}
                                    >
                                        {char}
                                    </motion.span>
                                ))}
                            </motion.h1>

                            <motion.h3
                                className="mb-4"
                                variants={itemVariants}
                            >
                                Your Tour is Booked 🥂🚀
                            </motion.h3>

                            <motion.div variants={itemVariants}>
                                <Button className="btn primary__btn w-25 home-button">
                                    <Link to="/payment" style={{ color: 'white', textDecoration: 'none' }}>
                                        Continue With Payment
                                    </Link>
                                </Button>
                            </motion.div>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default ThankYou;
