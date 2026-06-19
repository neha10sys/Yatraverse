import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Container, Form, Button, Card } from "react-bootstrap";
import "../../components/Common/Header/header.css"; // existing CSS

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email, "Password:", password);
    navigate("/");
  };

  return (
    <section
      className="sign-in-section d-flex align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #434343, #000000)",
      }}
    >
      <Container className="d-flex justify-content-center">
        <Card
          className="p-4 shadow-lg"
          style={{
            maxWidth: "400px",
            width: "100%",
            borderRadius: "15px",
            backgroundColor: "rgba(255,255,255,0.95)",
          }}
        >
          <h2 className="mb-4 text-center" style={{ color: "#333" }}>
            Sign In
          </h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="py-2"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="py-2"
              />
            </Form.Group>

            <Button
              variant="primary"
              type="submit"
              className="w-100 py-2 fw-bold"
              style={{
                background: "linear-gradient(90deg, #667eea, #764ba2)",
                border: "none",
              }}
            >
              Sign In
            </Button>

            <p className="mt-3 text-center" style={{ color: "#555" }}>
              Don't have an account?{" "}
              <NavLink to="/signup" className="text-decoration-none" style={{ color: "#764ba2" }}>
                Sign Up
              </NavLink>
            </p>
          </Form>
        </Card>
      </Container>
    </section>
  );
};

export default SignIn;
