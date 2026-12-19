"use client";

import { Col, Container, Row } from "react-bootstrap";
import { blogPostsTwo } from "../../../data/blog";
import { img } from "../../../utils";
import BlogCardTwo from "../../cards/BlogCardTwo";

export default function BlogThree({ id }: { id?: string }) {
  const post = blogPostsTwo[0];
  return (
    <section className="blog-three" id={id}>
      <Container>
        <Row className="gutter-y-30 gutter-x-70">
          <Col lg={6}>
            <div className="blog-three__top">
              <div className="sec-title">
                <h2 className="sec-title__title bw-spilt-title-one" data-delay="0.8">Article</h2>
                <p className="sec-title__text bw-split-text">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis cursus mi quis viverra ornare.
                </p>
              </div>
            </div>
            <BlogCardTwo {...post} variant="two" side="left" />
          </Col>
          <Col lg={6}>
            <BlogCardTwo {...post} variant="two" side="right" />
            <div className="blog-three__shape">
              <img src={img("shapes/blog-shape-1-1.png")} alt="spane" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
