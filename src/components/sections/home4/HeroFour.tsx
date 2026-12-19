"use client";

import { Container } from "react-bootstrap";
import { heroServiceLinks } from "../../../data/content";
import { img } from "../../../utils";
import SmartLink from "../../common/SmartLink";

export default function HeroFour({ id }: { id?: string }) {
  return (
    <section className="hero-four" id={id}>
      <Container>
        <div className="hero-four__wrap">
          <div className="hero-four__top">
            <h2 className="hero-four__title text-anim-header">
              <span className="hero-four__title-box"><strong>Desig</strong>n.</span>
              <span className="hero-four__title-box">Create.</span>
              <span className="hero-four__title-box">Vision...</span>
            </h2>
          </div>
          <div className="hero-four__bottom">
            <div className="hero-four__thumb">
              <img src={img("resources/hero-4-1.jpg")} alt="image" />
            </div>
            <div className="hero-four__bottom__inner">
              <p className="hero-four__text">
                Our services are designed to craft impactful digital solutions while addressing your problems through strategy, innovation, and analysis We’re a digital products design
              </p>
              <div className="hero-four__list-wrap">
                <ul className="hero-four__list list-unstyled">
                  {heroServiceLinks.map((l) => (
                    <li key={l.label}>
                      <i className="fas fa-circle"></i> <SmartLink to={l.to}>{l.label}</SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <div className="hero-four__banner">
        <div className="hero-four__banner__move">
          <div className="hero-four__banner__box">
            <img src={img("backgrounds/hero-banner-4-1.jpg")} alt="image" />
          </div>
        </div>
      </div>
    </section>
  );
}
