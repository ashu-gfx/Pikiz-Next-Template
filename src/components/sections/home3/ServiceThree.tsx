"use client";

import { Col, Container, Row } from "react-bootstrap";
import { ROUTES } from "../../../data/routes";
import { img } from "../../../utils";
import CircleButton from "../../common/CircleButton";
import Lines from "../../common/Lines";
import PikizButton from "../../common/PikizButton";
import SmartLink from "../../common/SmartLink";

const LOREM = "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.velit esse cillum dolore eu fugiat nulla pariatur.";

const items = [
  { title: "Search Engine\nOptimization", image: "service-3-1.jpg" },
  { title: "Social\nMarketing", image: "service-3-2.jpg" },
  { title: "Content\nMarketing", image: "service-3-3.jpg" },
  { title: "Email\nMarketing", image: "service-3-4.jpg" },
];

export default function ServiceThree({ id }: { id?: string }) {
  return (
    <section className="service-three" id={id}>
      <Container>
        <div className="service-three__top">
          <Row className="gutter-y-30">
            <Col xs={12}>
              <div className="sec-title">
                <h2 className="sec-title__title bw-spilt-title-one" data-delay="0.8">Accelerate Growth Through Our Corporate Solutions</h2>
              </div>
            </Col>
            <Col lg={6}>
              <div className="service-three__top__left">
                <div className="service-three__top__shape">
                  <img src={img("shapes/service-shape.png")} alt="image" />
                </div>
                <div className="service-three__top__btn wow bounceInDown" data-wow-delay="500ms">
                  <PikizButton to={ROUTES.services} label="All Services" />
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="sec-title">
                <p className="sec-title__text bw-split-text">
                  Our services are designed to craft impactful digital solutions while addressing your problems through strategy, innovation, and analysis We’re a digital products design
                </p>
              </div>
            </Col>
          </Row>
        </div>
        <div className="service-three__wrap">
          {items.map((s) => (
            <div className="service-three__item" key={s.image}>
              <Row className="gutter-y-30 align-items-center">
                <Col lg={6}>
                  <div className="service-three__item__left">
                    <div className="service-three__item__thumb">
                      <img src={img(`service/${s.image}`)} alt="image" />
                    </div>
                    <div className="service-three__item__left__content">
                      <h2 className="service-three__item__title">
                        <SmartLink to="#">
                          <Lines text={s.title} />
                        </SmartLink>
                      </h2>
                      <div className="service-three__item__tag">
                        <SmartLink to="#">Marketing</SmartLink>
                        <SmartLink to="#">Business</SmartLink>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="service-three__item__right">
                    <p className="service-three__item__text">{LOREM}</p>
                    <CircleButton to={ROUTES.services} labelClass="blog-card-two__btn__text" label={<>View <br /> More</>} />
                  </div>
                </Col>
              </Row>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
