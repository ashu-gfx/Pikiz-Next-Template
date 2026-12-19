"use client";

import { ROUTES } from "../../data/routes";
import { img } from "../../utils";
import PikizButton from "../common/PikizButton";
import SmartLink from "../common/SmartLink";
import { useLayout } from "./LayoutContext";

/** Slide-in right panel opened by the "Menu" trigger (home 3 & 4) */
export default function HeaderSidebar() {
  const { sidebarOpen, setSidebarOpen } = useLayout();
  const close = () => setSidebarOpen(false);
  return (
    <div className={`header-right-sidebar ${sidebarOpen ? "isActive" : ""}`}>
      <div className="header-right-sidebar__overlay header-right-sidebar__toggler" onClick={close}></div>
      <div className="header-right-sidebar__content">
        <button type="button" className="header-right-sidebar__close header-right-sidebar__toggler" onClick={close}>
          <i className="fa fa-times"></i>
        </button>
        <div className="header-right-sidebar__logo-box">
          <SmartLink to={ROUTES.home} aria-label="logo image">
            <img src={img("logo-light.png")} width={200} alt="pikiz" />
          </SmartLink>
        </div>
        <div className="header-right-sidebar__container">
          <div className="header-right-sidebar__container__about wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="300ms">
            <p className="header-right-sidebar__container__text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam nam quo corporis magni assumenda dolores inventore, quam voluptatem rem deserunt cumque ipsum tempora error accusantium, aliquid consequuntur quis aspernatur cum est atque temporibus ducimus dolor. Placeat hic laudantium amet.
            </p>
          </div>
          <div className="header-right-sidebar__thumb">
            {["blog-1-1.jpg", "blog-1-2.jpg", "blog-1-3.jpg"].map((f) => (
              <div className="header-right-sidebar__thumb__item" key={f}>
                <img src={img(`blog/${f}`)} alt="image" />
              </div>
            ))}
          </div>
          <div className="header-right-sidebar__container__newsletter-box wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="900ms">
            <h3 className="header-right-sidebar__container__title">get notification</h3>
            <form action="#" className="newsletter-box mc-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" name="EMAIL" placeholder="Email" />
              <PikizButton type="submit" label="subscribe now" />
            </form>
            <div className="mc-form__response"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
