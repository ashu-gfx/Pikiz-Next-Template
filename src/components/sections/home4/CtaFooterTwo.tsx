"use client";

import { Container } from "react-bootstrap";
import { ROUTES } from "../../../data/routes";
import { img } from "../../../utils";
import PikizButton from "../../common/PikizButton";

export default function CtaFooterTwo({ id }: { id?: string }) {
  return (
    <div className="cta-footer-two" id={id}>
      <div className="cta-footer-two__bg" style={{ backgroundImage: `url(${img("backgrounds/cta-4-1.jpg")})` }}></div>
      <Container>
        <div className="cta-footer-two__content">
          <h2 className="cta-footer-two__title">
            <span>Design</span> is Our Passion.
          </h2>
          <div className="cta-footer-two__btn">
            <PikizButton to={ROUTES.contact} label="Let’s Talk" />
          </div>
        </div>
      </Container>
    </div>
  );
}
