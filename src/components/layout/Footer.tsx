"use client";

import { Col, Container, Row } from "react-bootstrap";
import { footerBottomLinks, footerLinks } from "../../data/navigation";
import { ROUTES } from "../../data/routes";
import { img } from "../../utils";
import SmartLink from "../common/SmartLink";

export interface FooterProps {
  /** "one" = classic, "two" = big PIKIZ text, "three" = logo shapes */
  variant?: "one" | "two" | "three";
}

const bigLetters = ["P", "I", "K", "I", "Z"];
const year = new Date().getFullYear();

function FooterAbout() {
  return (
    <div className="footer-widget footer-widget--about">
      <h2 className="main-footer__title">Let’s Talk</h2>
      <p className="footer-widget__text">Ready to bring your ideas to life? </p>
      <ul className="footer-widget__info list-unstyled">
        <li><a href="mailto:pikizhelp@Gmail.com">pikizhelp@Gmail.com</a></li>
        <li><a href="tel:+121-616700-51">(+121) 616700 51</a></li>
      </ul>
      <ul className="footer-widget__social-link list-unstyled">
        <li><a href="https://www.instagram.com/">Instagram</a></li>
        <li><a href="https://dribbble.com/">Dribbble</a></li>
        <li><a href="https://linkedin.com/">Linkedin</a></li>
      </ul>
    </div>
  );
}

function FooterLinks() {
  return (
    <div className="footer-widget footer-widget--links">
      <ul className="list-unstyled footer-widget__links">
        {footerLinks.map((l) => (
          <li key={l.label}>
            <SmartLink to={l.to}>{l.label}</SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterNewsletter({ children }: { children?: React.ReactNode }) {
  return (
    <div className="footer-widget footer-widget--newsletter">
      <p className="footer-widget__text-two">
        By subscribing you agree with our <br /> Privacy Policy
      </p>
      <form action="#" className="footer-widget__newsletter mc-form" onSubmit={(e) => e.preventDefault()}>
        <input type="email" name="EMAIL" placeholder="Enter Your Email" />
        <button type="submit">
          <i className="fas fa-paper-plane"></i>
        </button>
      </form>
      {children}
    </div>
  );
}

function BottomLinks({ className }: { className: string }) {
  return (
    <ul className={`list-unstyled ${className}`}>
      {footerBottomLinks.map((l) => (
        <li key={l.label}>
          <SmartLink to={l.to}>{l.label}</SmartLink>
        </li>
      ))}
    </ul>
  );
}

function FooterTwo() {
  return (
    <footer className="main-footer main-footer--two">
      <div className="main-footer__big-text">
        {bigLetters.map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
      <Container>
        <div className="main-footer__inner">
          <div className="main-footer__top">
            <Row className="gutter-y-30">
              <Col md={6} xl={4} className="wow fadeInUp" data-wow-delay="200ms">
                <FooterAbout />
              </Col>
              <Col md={6} xl={3} className="wow fadeInUp" data-wow-delay="400ms">
                <FooterLinks />
              </Col>
              <Col md={12} xl={5} className="wow fadeInUp" data-wow-delay="500ms">
                <FooterNewsletter />
              </Col>
            </Row>
          </div>
          <div className="main-footer__bottom wow fadeInUp" data-wow-delay="00ms">
            <p className="main-footer__copyright"> &copy; <span className="dynamic-year">{year}</span> Pikiz. All right reserved</p>
          </div>
        </div>
      </Container>
      <span className="main-footer__shape"></span>
    </footer>
  );
}

function FooterOne() {
  return (
    <footer className="main-footer">
      <div className="main-footer__top">
        <Container>
          <Row className="gutter-y-30">
            <Col md={6} xl={4} className="wow fadeInUp" data-wow-delay="00ms">
              <FooterAbout />
            </Col>
            <Col md={6} xl={3} className="wow fadeInUp" data-wow-delay="100ms">
              <FooterLinks />
            </Col>
            <Col md={6} xl={5} className="wow fadeInUp" data-wow-delay="200ms">
              <FooterNewsletter />
            </Col>
          </Row>
        </Container>
      </div>
      <div className="main-footer__bottom wow fadeInUp" data-wow-delay="300ms">
        <Container>
          <p className="main-footer__copyright"> &copy; <span className="dynamic-year">{year}</span> Pikiz. All right reserved</p>
          <Row className="gutter-y-30">
            <Col xl={5} md={6}>
              <div className="footer-widget footer-widget--links-bottom">
                <ul className="list-unstyled footer-widget__links-two">
                  <li>Mon—Fri</li>
                  <li>10am—7pm</li>
                </ul>
                <BottomLinks className="footer-widget__links-three" />
              </div>
            </Col>
            <Col xl={7} md={6}>
              <div className="footer-widget__logo">
                <SmartLink to={ROUTES.home}>
                  <img className="wow bounceInUp" data-wow-delay="500ms" src={img("shapes/logo-b-footer.png")} alt="logo" />
                </SmartLink>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
}

function FooterThree() {
  return (
    <footer className="main-footer main-footer--three">
      <div className="main-footer__top">
        <Container>
          <Row className="gutter-y-30">
            <Col md={6} xl={4} lg={4} className="wow fadeInUp" data-wow-delay="00ms">
              <FooterAbout />
            </Col>
            <Col md={6} xl={3} lg={3} className="wow fadeInUp" data-wow-delay="100ms">
              <FooterLinks />
            </Col>
            <Col md={6} xl={5} lg={5} className="wow fadeInUp" data-wow-delay="200ms">
              <FooterNewsletter>
                <ul className="list-unstyled footer-widget__links-two">
                  <li>Mon—Fri 10am—7pm</li>
                </ul>
              </FooterNewsletter>
            </Col>
          </Row>
        </Container>
      </div>
      <div className="main-footer__bottom">
        <Container>
          <div className="footer-widget__logo">
            <span><img src={img("shapes/footer-logo-shape-1-1.png")} alt="shape" /></span>
            <SmartLink to={ROUTES.home}>
              <div className="main-footer__big-text-two">
                {bigLetters.map((c, i) => (
                  <span key={i}>{c}</span>
                ))}
              </div>
            </SmartLink>
            <span><img src={img("shapes/footer-logo-shape-1-1.png")} alt="shape" /></span>
          </div>
          <div className="main-footer__bottom__inner wow fadeInUp" data-wow-delay="300ms">
            <p className="main-footer__copyright"> &copy; <span className="dynamic-year">{year}</span> Pikiz. All right reserved</p>
            <div className="footer-widget footer-widget--links-bottom">
              <BottomLinks className="footer-widget__links-three" />
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}

export default function Footer({ variant = "one" }: FooterProps) {
  if (variant === "two") return <FooterTwo />;
  if (variant === "three") return <FooterThree />;
  return <FooterOne />;
}
