import React from "react";
import { Container, Row, Col } from "reactstrap";
import Subtitle from '../shared/Subtitle';
import '../styles/About.css';
import logo1 from "../assets/images/world.png"
import Newsletter from '../shared/Newsletter';
import Contact from "./Contact.jsx";

const About = () => {
  return (
    <>
      <section className="about h-screen">
        <Container>
          <Row className="d-flex align-items-center">
            <Col lg="6">
              <div className="about__content">
                <div className="hero__subtitle d-flex align-items-center mb-3">
                  <Subtitle subtitle={"About Us"} />

                </div>
                <h1>
                  Traveling Opens The Door To Creating{" "}
                  <span className="highlight">Memories</span>
                </h1>
                {/* <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Phasellus tempus massa vitae elit consectetur, ut convallis
                  massa ultricies. Duis hendrerit turpis quis tincidunt lobortis.
                  Nullam vel faucibus mauris.
                </p> */}
                <h4 className="py-10">Welcome to <span className="text-blue-500">GhureAsi</span> - your trusted travel companion!🚀</h4>
                <p className="py-4">At GhureAsi, we believe that travel is not just about reaching a destination; it's about the journey, the experiences, and the memories you create along the way. Our mission is to make your travel dreams a reality by providing you with the best travel deals, expert advice, and personalized service.</p>
                <div>
  <h5 class="text-lg font-semibold mb-2">Why Choose Us 🚀🥂</h5>
  <ul class="list-none space-y-2">
    <li className="text-white">✅ User-friendly platform</li>
    <li className="text-white">✅ Personalized travel recommendations</li>
    <li className="text-white">✅ Expert customer support</li>
    <li className="text-white">✅ Secure and easy bookings</li>
    <li className="text-white">✅ Trusted by 10,000+ travelers</li>
  </ul>
</div>

                  
              </div>
            </Col>

            <Col lg="6">
              <div className="about__image d-flex align-items-center">
                <img src={"https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdjhrcmQ3dTcxa3R3YnEyd2lkeWRvanh1MXIwbDJpa2c1MmR0dzEyMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/mIMsLsQTJzAn6/giphy.gif"} alt="about" className="about-img" />
                {/* <img src={"https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2lmM2hlNTNjb2J3MWl5dDF4Y2tnMGE4aXR0OXM3Y3NzMHBwNG8wMCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3ov9jWu7BuHufyLs7m/giphy.gif "} alt="about" className="about-img" /> */}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <Contact />
      <Newsletter />
    </>
  );
};

export default About;
