"use client";

import { Container } from "react-bootstrap";
import Counter from "../common/Counter";
import SectionTitle from "../common/SectionTitle";

const features = [
  { icon: "icon-megaphone", title: "Problem discovery", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor", delay: "300ms" },
  { icon: "icon-settings", title: "Problem discovery", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor", delay: "500ms" },
];

/** "Approach" block with years-of-experience counter (about + home four) */
export default function ApproachArea() {
  return (
    <section className="approach-area">
      <Container>
        <div className="approach-area__content">
          <SectionTitle subtitle="Approach" />
          <div className="approach-area__content__box">
            <div className="approach-area__experience">
              <Counter stop={25} className="approach-area__experience__count" />
              <p className="approach-area__experience__text">Years of experience in this field</p>
            </div>
            <h2 className="approach-area__title bw-spilt-title-one">Let’s Shape The Future Of Your Brand,Together.</h2>
            <div className="approach-area__feature">
              {features.map((f, i) => (
                <div className="approach-area__feature__item wow fadeInUp" data-wow-duration="1500ms" data-wow-delay={f.delay} key={i}>
                  <div className="approach-area__feature__icon">
                    <i className={f.icon}></i>
                  </div>
                  <div className="approach-area__feature__content">
                    <h3 className="title">{f.title}</h3>
                    <div className="text">{f.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
