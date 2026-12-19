"use client";

import { Col, Container, Row } from "react-bootstrap";
import { ROUTES } from "../../../data/routes";
import { img } from "../../../utils";
import CircleButton from "../../common/CircleButton";
import SectionTitleThree from "../../common/SectionTitleThree";
import SmartLink from "../../common/SmartLink";

const TEXT =
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.velit esse cillum dolore eu fugiat nulla pariatur. Expect rapid delivery without compromising quality. Our quick turnaround times ensure you stay on track, no matter the size of the project.";

const items = [
  { title: "UX research", to: ROUTES.serviceResearch, icon: "service-4-1.png" },
  { title: "Branding", to: ROUTES.serviceBrand, icon: "service-4-2.png" },
  { title: "Graphic design", to: ROUTES.serviceConsultation, icon: "service-4-3.png" },
];

export default function ServiceFour({ id }: { id?: string }) {
  return (
    <section className="service-four" id={id}>
      <Container>
        <div className="service-four__top">
          <SectionTitleThree
            border
            title="Our Services"
            subtitle="Our Services"
            btnLabel="All Services"
            btnTo={ROUTES.services}
            titleClass="bw-spilt-title-one"
            titleDelay="0.8"
          />
        </div>
        <div className="service-four__wrap">
          {items.map((s) => (
            <div className="service-four__item" key={s.title}>
              <Row className="gutter-y-30 align-items-center">
                <Col lg={8}>
                  <div className="service-four__item__content">
                    <div className="service-four__item__top">
                      <div className="service-four__item__top__box">
                        <h3 className="service-four__item__title">
                          <SmartLink to={s.to}>{s.title}</SmartLink>
                        </h3>
                        <div className="tag">
                          <span>Marketing</span>
                          <span>design</span>
                        </div>
                      </div>
                      <CircleButton to={s.to} labelClass="blog-card-two__btn__text" label={<>View <br /> More</>} />
                    </div>
                    <p className="service-four__item__text">{TEXT}</p>
                  </div>
                </Col>
                <Col lg={4}>
                  <div className="service-four__item__thumb wow bw-animated-right fadeInRight" data-wow-duration="1500ms" data-wow-delay="500ms">
                    <img src={img(`icon/${s.icon}`)} alt="image" />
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
