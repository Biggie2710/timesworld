import { useEffect, useRef, useState } from 'react';
import { Button, Card, Col, Container, Row, Tab, Tabs } from 'react-bootstrap';
import { FaBars } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import Slider from "react-slick";
import { fetchCountries, loadMoreCountries } from '../../redux/features/countriesSlice';
import './HomePage.css';

const HomePage = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentYear = new Date().getFullYear();
  const sliderRef = useRef(null);
  const dispatch = useDispatch();
  const { displayedCountries, loading, error } = useSelector((state) => state.countries);
  const slides = [1, 2, 3, 4];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  const handleLoadMore = () => {
    dispatch(loadMoreCountries());
  };

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    beforeChange: (oldIndex, newIndex) => setCurrentIndex(newIndex),
  };

  const renderCountryCard = (country) => (
    <Col xs={12} md={6} key={country.name} className="mb-4">
      <Card className="country-card h-100">
        <Row className="g-0">
          <Col xs={3} className="d-flex align-items-center justify-content-center p-3">
            <div className="flag-container">
              <img src={country.flag} alt={`${country.name} flag`} className="img-fluid country-flag" />
            </div>
          </Col>
          <Col xs={9}>
            <Card.Body>
              <Card.Title className="country-name">{country.name}</Card.Title>
              <Card.Text className="country-region text-muted">{country.region}</Card.Text>
            </Card.Body>
          </Col>
        </Row>
      </Card>
    </Col>
  );

  return (
    <div className="home-page">
      <Container>
        <div className="page-header d-flex align-items-center justify-content-between">
          <h2 className="mb-0">Countries</h2>
          <div className="d-flex">
            {isMobile ? (
              <div
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
                onClick={() => console.log('Menu clicked')}
              >
                <FaBars size={22} />
              </div>
            ) : (
              <Tabs defaultActiveKey="all" id="countries-tabs" className="border-0">
                <Tab eventKey="all" title="All" />
                <Tab eventKey="asia" title="Asia" />
                <Tab eventKey="europe" title="Europe" />
              </Tabs>
            )}
          </div>
        </div>
        <Container className="my-3 my-md-5">
          {/* Desktop / Tablet View */}
          <Row className="text-center d-none d-md-flex" style={{ minHeight: '60px' }}>
            <Col xs={5} className="d-flex flex-column justify-content-start p-0">
              <hr
                style={{
                  margin: 0,
                  borderTop: '3px solid #212529',
                  width: '100%',
                }}
              />
            </Col>
            <Col xs={2} className="d-flex align-items-center justify-content-center">
              <h2
                style={{
                  fontWeight: 'bold',
                  letterSpacing: '2px',
                  margin: 0,
                }}
              >
                WELCOME
              </h2>
            </Col>
            <Col xs={5} className="d-flex flex-column justify-content-end p-0">
              <hr
                style={{
                  margin: 0,
                  borderTop: '3px solid #212529',
                  width: '100%',
                }}
              />
            </Col>
          </Row>
          {/* Mobile View */}
          <Row className="text-center d-flex d-md-none flex-column">
            <Col className='p-0'>
              <hr
                style={{
                  margin: 0,
                  borderTop: '3px solid #212529',
                  width: '100%',
                }}
              />
            </Col>
            <Col>
              <h2
                style={{
                  fontWeight: 'bold',
                  letterSpacing: '2px',
                  margin: '10px 0',
                }}
              >
                WELCOME
              </h2>
            </Col>
            <Col className='p-0'>
              <hr
                style={{
                  margin: 0,
                  borderTop: '3px solid #212529',
                  width: '100%',
                }}
              />
            </Col>
          </Row>
        </Container>

        {/* <Row className="main-content mb-4">
          <Col lg={9}>
            <div className="countries-slider position-relative">
              <Slider ref={sliderRef} {...settings}>
                {slides.map((item, index) => (
                  <Card className="featured-card" key={index}>
                    <Card.Img
                      className="equal-img-height"
                      variant="top"
                      src={`/images/placeholder.svg`}
                    />
                  </Card>
                ))}
              </Slider>
              <div className="slider-overlay-controls d-flex justify-content-center align-items-center">
                <button
                  className="slider-arrow me-3"
                  onClick={() => sliderRef.current?.slickPrev()}
                >
                  &#8592;
                </button>

                <div className="slider-dots d-flex gap-2">
                  {slides.map((_, idx) => (
                    <div
                      key={idx}
                      className={`dot ${currentIndex === idx ? "active" : ""}`}
                      onClick={() => sliderRef.current?.slickGoTo(idx)}
                    />
                  ))}
                </div>

                <button
                  className="slider-arrow ms-3"
                  onClick={() => sliderRef.current?.slickNext()}
                >
                  &#8594;
                </button>
              </div>

            </div>
          </Col>
          <Col lg={3} className="d-none d-lg-block">
            <Card className="featured-sidebar-card">
              <Card.Img className="equal-img-height" variant="top" src="/images/sidebar-placeholder.svg" />
            </Card>
          </Col>
        </Row> */}

        <Row className="main-content mb-4 flex-column flex-lg-row">
          {/* Featured Image Slider */}
          <Col lg={9} className="order-2 order-lg-1">
            <div className="countries-slider position-relative">
              <Slider ref={sliderRef} {...settings}>
                {slides.map((item, index) => (
                  <Card className="featured-card" key={index}>
                    <Card.Img
                      className="equal-img-height"
                      variant="top"
                      src={`/images/placeholder.svg`}
                    />
                  </Card>
                ))}
              </Slider>

              <div className="slider-overlay-controls d-flex justify-content-center align-items-center">
                <button
                  className="slider-arrow me-3"
                  onClick={() => sliderRef.current?.slickPrev()}
                >
                  &#8592;
                </button>
                <div className="slider-dots d-flex gap-2">
                  {slides.map((_, idx) => (
                    <div
                      key={idx}
                      className={`dot ${currentIndex === idx ? "active" : ""}`}
                      onClick={() => sliderRef.current?.slickGoTo(idx)}
                    />
                  ))}
                </div>
                <button
                  className="slider-arrow ms-3"
                  onClick={() => sliderRef.current?.slickNext()}
                >
                  &#8594;
                </button>
              </div>
            </div>
          </Col>

          {/* Sidebar Image */}
          <Col lg={3} className="order-1 order-lg-2">
            <Card className="featured-sidebar-card d-block">
              <Card.Img
                className="equal-img-height"
                variant="top"
                src="/images/sidebar-placeholder.svg"
              />
            </Card>
          </Col>
        </Row>

        
        <Row className="countries-grid">
          {loading && <p className="text-center">Loading countries...</p>}
          {error && <p className="text-center text-danger">Error: {error}</p>}
          {!loading && !error && displayedCountries.map(renderCountryCard)}
        </Row>
        {!loading && !error && displayedCountries.length > 0 && (
          <div className="text-center mt-4 mb-5">
            <Button
              variant="dark"
              onClick={handleLoadMore}
              className="load-more-btn"
            >
              Load more
            </Button>
          </div>
        )}
      </Container>
      <footer className="footer mt-5 py-4">
        <Container className="text-center">
          <div className="social-icons mb-5">
            <Button variant="outline-secondary" className="social-btn">
              <i className="bi bi-facebook"></i>
            </Button>
            <Button variant="outline-secondary" className="social-btn">
              <i className="bi bi-twitter"></i>
            </Button>
            <Button variant="outline-secondary" className="social-btn">
              <i className="bi bi-linkedin"></i>
            </Button>
            <Button variant="outline-secondary" className="social-btn">
              <i className="bi bi-youtube"></i>
            </Button>
          </div>
          <p className="text-muted mb-2">
            Example@email.com
          </p>
          <p className="text-muted text-nowrap mb-3">
            Copyright © {currentYear} TimesWorld. All rights reserved.
          </p>
        </Container>
      </footer>
    </div>
  );
};

export default HomePage;