"use client";

import { Col, Container, Row } from "react-bootstrap";
import { blogPostsTwo } from "../../../data/blog";
import { ROUTES } from "../../../data/routes";
import BlogCardTwo from "../../cards/BlogCardTwo";
import SectionTitleThree from "../../common/SectionTitleThree";

export default function BlogFour({ id }: { id?: string }) {
  return (
    <section className="blog-four blog-four" id={id}>
      <Container>
        <div className="blog-four__top">
          <SectionTitleThree title="Our Article" subtitle="Latest Inside Blog" btnLabel="All Blog Post" btnTo={ROUTES.blogGrid} />
        </div>
        <Row className="gutter-y-30 gutter-x-70">
          {blogPostsTwo.map((p, i) => (
            <Col lg={6} key={p.image}>
              <BlogCardTwo {...p} variant="two" iconWrapped side={i === 0 ? "left" : "right"} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
