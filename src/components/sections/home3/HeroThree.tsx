"use client";

import { Container } from "react-bootstrap";
import { heroServiceLinks } from "../../../data/content";
import { ROUTES } from "../../../data/routes";
import { img } from "../../../utils";
import Counter from "../../common/Counter";
import PikizButton from "../../common/PikizButton";
import SmartLink from "../../common/SmartLink";
import { SocialWrap } from "../home1/HeroOne";

export default function HeroThree({ id }: { id?: string }) {
  return (
    <section className="hero-three" id={id}>
      <Container>
        <div className="hero-three__wrap">
          <div className="hero-three__top">
            <div className="hero-three__top__left">
              <div className="hero-three__list-wrap">
                <ul className="hero-three__list list-unstyled">
                  {heroServiceLinks.map((l) => (
                    <li key={l.label}>
                      <i className="fas fa-circle"></i> <SmartLink to={l.to}>{l.label}</SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hero-three__thumb">
                <img src={img("gif/project-1-1.gif")} alt="image" />
              </div>
            </div>
            <div className="hero-three__customer">
              <div className="hero-three__customer__thumb">
                {[1, 2, 3].map((n) => (
                  <img key={n} src={img(`resources/funfact-3-${n}.png`)} alt="image" />
                ))}
              </div>
              <div className="hero-three__customer__funfact">
                <Counter stop={156} suffix="k+" className="hero-three__customer__count" />
                <p className="hero-three__customer__text">satisfied customers</p>
              </div>
            </div>
          </div>
          <div className="hero-three__content">
            <div className="hero-three__title">
              <span className="hero-three__title__box letters-fade-in" data-delay="0.12">Digital</span>
              <div className="hero-three__title__center">
                <div className="hero-three__slider-text__box">
                  <div className="hero-three__slider-text">
                    {Array.from({ length: 5 }, (_, i) => (
                      <div className="slider-text__item" key={i}> Pikiz</div>
                    ))}
                  </div>
                </div>
                <span className="hero-three__title__box letters-fade-in" data-delay="0.12"> Strategy </span>
              </div>
              <span className="hero-three__title__box letters-fade-in" data-delay="0.12">Agency</span>
            </div>
            <p className="hero-three__text  bw-spilt-title-one" data-delay="0.01">
              Our services are designed to craft impactful digital solutions while addressing your problems through strategy, innovation, and analysis We’re a digital products design
            </p>
          </div>
          <div className="hero-three__btn-wrap wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="300ms">
            <PikizButton to={ROUTES.contact} label="Get Started" />
            <div className="hero-three__btn__shape">
              <img src={img("shapes/service-shape.png")} alt="image" />
            </div>
          </div>
        </div>
      </Container>
      <SocialWrap />
    </section>
  );
}
