import React from 'react';
import TourCard from '../../shared/TourCard';
import { Button, Col } from 'reactstrap';
import useFetch from '../../hooks/useFetch';
import { NavLink } from 'react-router-dom';

const FeaturedTourList = () => {
  const { data: featuredTours, loading } = useFetch(`tours/featured`);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader" />
        <div className="loading-text">Loading...</div>
      </div>
    );
  }

  return (
    <>
      {Array.isArray(featuredTours) &&
        featuredTours.map((tour) => (
          <Col lg="3" md="6" sm="6" className="mb-4" key={tour._id}>
            <TourCard tour={tour} />
          </Col>
        ))}

      {/* Button in a new full-width column */}
      <Col lg="12" className="text-center mt-4">
        <NavLink to="/tours">
          <Button className="btn primary__btn">View All Tours</Button>
        </NavLink>
      </Col>
    </>
  );
};

export default FeaturedTourList;
