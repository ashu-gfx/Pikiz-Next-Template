"use client";

import { Col, Container, Row } from "react-bootstrap";
import { SECTION_INTRO } from "../../data/content";
import { img } from "../../utils";
import Counter from "../common/Counter";
import SectionTitle from "../common/SectionTitle";

const stats = [
  { text: "Successful Projects", stop: 15, suffix: "K+", delay: "100ms" },
  { text: "businesses web\nsupport", stop: 7.1, suffix: "K", delay: "300ms" },
  { text: "Reached over $14\nmilion", stop: 5, suffix: "M", prefix: "$", delay: "500ms" },
];

/** "Strategic Actions" stats block (about + home four) */
export default function FunfactOne() {
  return (
    <section className="funfact-one">
      <Container>
        <div className="funfact-one__top">
          <SectionTitle title="Strategic Actions" />
        </div>
        <Row className="gutter-y-30">
          <Col xl={5}>
            <div className="funfact-one__content">
              <p className="funfact-one__text bw-split-text">{SECTION_INTRO} We’re a digital products design</p>
              <div className="funfact-one__shape">
                <img src={img("shapes/shape-round.png")} alt="shape" />
              </div>
            </div>
          </Col>
          <Col xl={7}>
            <div className="funfact-one__content-box">
              {stats.map((s) => (
                <div className="funfact-one__content-box__item wow bounceInUp" data-wow-duration="1500ms" data-wow-delay={s.delay} key={s.text}>
                  <p className="funfact-one__content-box__text">
                    {s.text.split("\n").map((l, i, a) => (
                      <span key={i}>
                        {l}
                        {i < a.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                  <Counter stop={s.stop} prefix={s.prefix} suffix={s.suffix} className="funfact-one__content-box__count" />
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
