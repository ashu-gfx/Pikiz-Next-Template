"use client";

import { Col, Container, Row } from "react-bootstrap";
import { ROUTES } from "../../../data/routes";
import { img } from "../../../utils";
import SmartLink from "../../common/SmartLink";

const works = [
  { title: "CT Marketing", image: "project-3-1.jpg", to: ROUTES.serviceResearch, style: "one" },
  { title: "Online organic view", image: "project-3-2.jpg", to: ROUTES.serviceConsultation, style: "two" },
  { title: "Inventory Audit Tool", image: "project-3-3.jpg", to: ROUTES.serviceCommunication, style: "one" },
  { title: "Point of Sale System", image: "project-3-4.jpg", to: ROUTES.serviceBrand, style: "two" },
];

export default function WorkThree({ id }: { id?: string }) {
  return (
    <section className="work-three" id={id}>
      <Container>
        <div className="work-three__top">
          <Row className="align-items-center gutter-y-30">
            <Col lg={4} md={6}>
              <div className="sec-title">
                <p className="sec__title-subtitle wow fadeInRight" data-wow-duration="1500ms" data-wow-delay="300ms">Featured works</p>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className="sec-title">
                <h2 className="sec__title-title bw-spilt-title-one" data-delay="0.8">Work</h2>
              </div>
            </Col>
            <Col lg={4} md={12}>
              <div className="sec-title">
                <p className="sec__title-text bw-split-text">Lorem ipsum dolor sit amet ectetur adipiscing elit. Duis cursus work</p>
              </div>
            </Col>
          </Row>
        </div>
        <div className="work-three-wrap">
          {works.map((w) => (
            <div className="item" key={w.title}>
              <div className={`work-three-item work-three-style-${w.style}`}>
                <div className="work-three-item__thumb scale cursor-text" data-cursor-text="View Project">
                  <SmartLink to={w.to}>
                    <img src={img(`project/${w.image}`)} alt="image" />
                  </SmartLink>
                </div>
                <div className="work-three-item__content-box">
                  <div className="work-three-item__content">
                    <h2 className="work-three-item__title">
                      <SmartLink to={w.to}>{w.title}</SmartLink>
                    </h2>
                    <p className="work-three-item__text">2025 . Marketing Business</p>
                  </div>
                  <div className="tag">
                    <SmartLink to="#">Business</SmartLink>
                    <SmartLink to="#">Marketing</SmartLink>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
