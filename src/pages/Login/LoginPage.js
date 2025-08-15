import { useState } from 'react';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess } from '../../redux/features/authSlice';
import { validateEmail, validatePassword } from '../../utils/validation';
import './LoginPage.css';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    const newValue = name === 'rememberMe' ? checked : value;

    setFormData({
      ...formData,
      [name]: newValue,
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username) {
      newErrors.username = 'Username or email is required';
    } else {
      if (formData.username.includes('@')) {
        const emailValidation = validateEmail(formData.username);
        if (!emailValidation.isValid) {
          newErrors.username = emailValidation.message;
        }
      }
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else {
      const passwordValidation = validatePassword(formData.password);
      if (!passwordValidation.isValid) {
        newErrors.password = passwordValidation.message;
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);

    if (validateForm()) {
      dispatch(loginSuccess({ username: formData.username }));
      navigate('/home');
    }
  };

  return (
    <div className="login-page">
      <Container>
        <Row className="justify-content-evenly align-items-center">
          <Col md={4} className="login-form-container">
            <div className="login-form">
              <h2 className="mb-4">Sign In</h2>
              <p className="text-muted mb-4">
                New user? <a href="#" className="create-account-link">Create an account</a>
              </p>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formUsername">
                  <Form.Control
                    type="text"
                    placeholder="Username or email"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    isInvalid={formSubmitted && !!errors.username}
                    className="no-border-radius"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.username}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPassword">
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    isInvalid={formSubmitted && !!errors.password}
                    className="no-border-radius"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.password}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4" controlId="formRememberMe">
                  <Form.Check
                    type="checkbox"
                    label="Keep me signed in"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="custom-checkbox"
                  />
                </Form.Group>

                <Button variant="dark" type="submit" className="w-100 py-2 sign-in-btn">
                  Sign In
                </Button>
              </Form>

              <div className="mt-4 text-center">
                <div className="divider-text">
                  <span>Or Sign In With</span>
                </div>
                <div className="social-login">
                  <Button variant="outline-secondary" className="social-btn">
                    <i className="bi bi-google"></i>
                  </Button>
                  <Button variant="outline-secondary" className="social-btn">
                    <i className="bi bi-facebook"></i>
                  </Button>
                  <Button variant="outline-secondary" className="social-btn">
                    <i className="bi bi-linkedin"></i>
                  </Button>
                  <Button variant="outline-secondary" className="social-btn">
                    <i className="bi bi-twitter"></i>
                  </Button>
                </div>
              </div>
            </div>
          </Col>

          <Col md={4} className="d-none d-md-block">
            <div className="login-illustration">
              <img src="/images/login-illustration.png" alt="Login" className="img-fluid login-img" />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginPage;