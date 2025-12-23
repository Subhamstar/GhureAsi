import React, { useState, useEffect } from 'react';
import '../styles/home.css';
import { Link } from "react-router-dom";
import { Button } from 'reactstrap';
import { Container, Row, Col } from 'reactstrap';
import heroImg from '../assets/images/hero-img01.jpg';
import heroImg02 from '../assets/images/hero-img02.jpg';
import heroVideo from '../assets/images/hero-video.mp4';
// import logo from "../../assets/images/logo.png";
import worldImg from '../assets/images/world.png';
import experienceImg from '../assets/images/experience.png';
import Subtitle from '../shared/Subtitle';
import SearchBar from '../shared/SearchBar';
import ServiceList from '../services/ServiceList';
import FeaturedTourList from '../components/Featured-tours/FeaturedTourList';
import MasonryImagesGallery from '../components/Image-gallery/MasonryImagesGallery';
import Testimonials from '../components/Testimonial/Testimonials';
import Newsletter from '../shared/Newsletter';
import FeaturedBlogsList from '../components/FeaturedBlogs/FeaturedBlogsList'
import BlogCard from 'shared/BlogCard';
const Home = () => {
  const [text, setText] = useState("...");
  const [showAdventure, setShowAdventure] = useState(false);
  const [showMemories, setShowMemories] = useState(false);

  useEffect(() => {
    // Start typing "Adventure" after 3 seconds
    const timer = setTimeout(() => {
      setText("Adventure");
      setShowAdventure(true);
    }, 3000); // 3 seconds delay for Adventure

    // Change text to "Memories" after "Adventure" has been typed
    const memoryTimer = setTimeout(() => {
      if (showAdventure) {
        setText("Memories");
        setShowMemories(true);
      }
    }, 6000); // 6 seconds delay for Memories

    return () => {
      clearTimeout(timer);
      clearTimeout(memoryTimer);
    };
  }, [showAdventure]);

  return (
    <>
      <section>
        <Container>
          <Row>
            <Col lg="6">
              <div className="hero_content">
                <div className="hero_subtitle d-flex align-items-center">
                  <Subtitle subtitle={"Know Before You Die"} />
                  <img src={worldImg} alt="" />
                </div>
                <h1>
                  Travelling opens the door to creating{" "}
                  <span className="highlight typing-text">{text}</span>
                </h1>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
                  est sit sint suscipit iure rem libero magnam nisi impedit tempore
                  accusantium exercitationem deleniti
                </p>
                <Button className="btn primary__btn ai-water-button">
  <Link to="/create-trip" style={{ textDecoration: 'none', color: 'inherit',fontSize: '1.2rem',}}>
    <span>Start with AI ✨</span>
  </Link>
</Button>


              </div>
            </Col>
            <Col lg="2">
              <div className="hero_img-box image1">
                <img src={heroImg} alt="" />
              </div>
            </Col>
            <Col lg="2">
              <div className="hero_img-box hero__video-box">
                <video src={heroVideo} alt="" loop muted autoPlay />
              </div>
            </Col>
            <Col lg="2">
              <div className="hero_img-box image2">
                <img src={heroImg02} alt="" />
              </div>
            </Col>
            <SearchBar />
          </Row>
        </Container>
      </section>

      <section>
      <Container>
        <Row>
          <Col lg="12">
            <h5 className="services__subtitle">What We Serve</h5>
            <h2 className="services__title">We Offer Our Best Services</h2>
          </Col>
          </Row>
          <ServiceList/>
      </Container>
    </section>

    <section>
      <Container>
        <Row>
          <Col lg="12" className='mb-5'>
            <Subtitle subtitle={"Explore"}/>
            <h2 className="featured__tour-title">Our Featured Tours</h2>
          </Col>
        </Row>
        <Row>
          <FeaturedTourList />
      </Row>

      </Container>
    </section>


    <section>
      <Container>
        <Row>
          <Col lg="6">
            <div className="experience__content">
              <Subtitle subtitle={"Experience"}/>
              <h2>Will our all experience <br /> we will serve you</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                <br />
                 Phasellus tempus massa vitae elit consectetur, ut convallis massa ultricies. 
              </p>
            </div>

            <div className="couter__wrapper d-flex align-items-center gap-5">
              <div className="counter__box">
                <span className='color:white'>12k+</span>
                <h6>Successful Trips</h6>
              </div>
              <div className="counter__box">
                <span>2k+</span>
                <h6>Regular Clients</h6>
              </div>
              <div className="counter__box">
                <span>15+</span>
                <h6>Years Experience</h6>
              </div>
            </div>

          </Col>
          <Col lg="6">
            <div className="experience__img">
              <img src={experienceImg} alt="" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    <section>
      <Container>
        <Row>
          <Col lg="12">
            <Subtitle subtitle={"Gallery"}/>
            <h2 className="gallery__title py-5">
              Visit Our Customers Tour Gallery
            </h2>
          </Col>
          <Col lg="12">
            <MasonryImagesGallery/>
          </Col>
        </Row>
      </Container>
    </section>
    <section>
      <Container>
        <div className="title">
          <Subtitle subtitle={"Enjoy Your Tour"} />
        </div>
        <Row>
      <FeaturedBlogsList lg={4} md={6} sm={6}/>
        </Row>
      </Container>
    </section>
    <section>
      <Container>
        <Row>
          <Col lg="12">
            <Subtitle subtitle={"Testimonial"}/>
            <h2 className="testmonials__title">What our Customers Say about us</h2>
          </Col>
          <Testimonials/>
        </Row>
      </Container>
    </section>

      <Newsletter />
    </>
  );
};

export default Home;
