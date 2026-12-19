"use client";

import { Container } from "react-bootstrap";
import { ROUTES } from "../../../data/routes";
import { img } from "../../../utils";
import SectionTitleThree from "../../common/SectionTitleThree";
import SmartLink from "../../common/SmartLink";

const works = [
  { title: "CT Marketing", image: "work-4-1.jpg", to: ROUTES.serviceResearch },
  { title: "Online organic view", image: "work-4-2.jpg", to: ROUTES.serviceBrand },
  { title: "Online organic view", image: "work-4-3.jpg", to: ROUTES.serviceResearch, full: true },
  { title: "CT Marketing", image: "work-4-4.jpg", to: ROUTES.serviceCommunication },
  { title: "Online organic view", image: "work-4-5.jpg", to: ROUTES.serviceConsultation },
];

export default function WorkFour({ id }: { id?: string }) {
  return (
    <section className="work-four" id={id}>
      <Container>
        <div className="work-four__top">
          <SectionTitleThree border title="REACH Work" subtitle="Featured works" btnLabel="All Work" btnTo={ROUTES.work} />
        </div>
        <div className="work-four__wrap bwfade-anim">
          {works.map((w, i) => (
            <div className={`work-four__item ${w.full ? "work-four__item--full" : ""}`.trim()} key={i}>
              <div className="work-four__item__thumb scale cursor-text" data-cursor-text="View Project">
                <SmartLink to={w.to}>
                  <img src={img(`resources/${w.image}`)} alt="image" />
                </SmartLink>
              </div>
              <div className="work-four__item__content">
                <div className="work-four__item__content-box">
                  <h3 className="work-four__item__title">
                    <SmartLink to={w.to}>{w.title}</SmartLink>
                  </h3>
                  <p className="work-four__item__subtitle">2025 . Marketing Business</p>
                </div>
                <div className="tag">
                  <span>Marketing</span>
                  <span>design</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
