import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import "../AdvanceSearch/search.css";
import { Container, Row, Col, Button } from "react-bootstrap";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import BudgetDropdown from "../BudgetDropdown/BudgetDropdown";

const AdvanceSearch = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  const selectedLocation = (value) => {
    console.log("Location:", value);
  };

  const selectedGuest = (value) => {
    console.log("Guest:", value);
  };

  return (
    <section className="box-search-advance">
      <Container style={{ maxWidth: "1200px" }}>
        <div className="box-search shadow-lg p-4">
          <Row className="gx-3 gy-3 align-items-end">
            {/* Location */}
            <Col md={3} sm={6}>
              <CustomDropdown
                label="Location"
                onSelect={selectedLocation}
                options={[
                  "Gangtok, Sikkim",
                  "New Delhi, Delhi",
                  "Varanasi, Uttar Pradesh",
                  "Kerala, Kerala",
                  "Nainital, Uttarakhand",
                  "Jammu & Kashmir",
                ]}
              />
            </Col>

            {/* Check-in */}
            <Col md={2} sm={6}>
              <label className="item-search-label">Check in</label>
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                dateFormat="dd, MMMM, yyyy"
                className="form-control"
              />
            </Col>

            {/* Check-out */}
            <Col md={2} sm={6}>
              <label className="item-search-label">Check Out</label>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                dateFormat="dd, MMMM, yyyy"
                className="form-control"
              />
            </Col>

            {/* Guests */}
            <Col md={2} sm={6}>
              <CustomDropdown
                label="Guest"
                onSelect={selectedGuest}
                options={[
                  "2 adults, 1 child",
                  "2 adults, 2 children",
                  "2 adults, 3 children",
                ]}
              />
            </Col>

            {/* Budget + Search in same row */}
            <Col md={3} sm={6} className="d-flex align-items-end">
              <div style={{ flex: 1, marginRight: "10px" }}>
                <BudgetDropdown />
              </div>
              <Button className="primaryBtn d-flex align-items-center justify-content-center">
                <i className="bi bi-search me-2"></i> Search
              </Button>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default AdvanceSearch;
