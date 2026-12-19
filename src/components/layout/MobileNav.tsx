"use client";

import { mainMenu, onePageMenu } from "../../data/navigation";
import { ROUTES } from "../../data/routes";
import { img } from "../../utils";
import SmartLink from "../common/SmartLink";
import NavMenu from "./NavMenu";
import { useLayout } from "./LayoutContext";

const socials = [
  { icon: "icon-facebook", label: "Facebook", href: "https://facebook.com" },
  { icon: "icon-pinterest", label: "Pinterest", href: "https://pinterest.com" },
  { icon: "icon-twitter", label: "Twitter", href: "https://twitter.com" },
  { icon: "icon-youtube", label: "Youtube", href: "https://youtube.com" },
];

export default function MobileNav({ onePage }: { onePage?: boolean }) {
  const { mobileNavOpen, toggleMobileNav, closeMobileNav } = useLayout();
  return (
    <div className={`mobile-nav__wrapper ${mobileNavOpen ? "expanded" : ""}`}>
      <div className="mobile-nav__overlay mobile-nav__toggler" onClick={toggleMobileNav}></div>
      <div className="mobile-nav__content">
        <button type="button" className="mobile-nav__close mobile-nav__toggler" onClick={toggleMobileNav}>
          <i className="fas fa-times"></i>
        </button>
        <div className="logo-box">
          <SmartLink to={ROUTES.home} aria-label="logo image" onClick={closeMobileNav}>
            <img src={img("logo-light.png")} width={110} alt="logo" />
          </SmartLink>
        </div>
        <div className="mobile-nav__container">
          <NavMenu items={onePage ? onePageMenu : mainMenu} mobile onePage={onePage} onNavigate={closeMobileNav} />
        </div>
        <ul className="mobile-nav__contact list-unstyled">
          <li>
            <i className="fa fa-envelope"></i>
            <a href="mailto:needhelp@pikiz.com">needhelp@pikiz.com</a>
          </li>
          <li>
            <i className="fa fa-phone-alt"></i>
            <a href="tel:666-888-0000">666 888 0000</a>
          </li>
        </ul>
        <div className="mobile-nav__social">
          {socials.map((s) => (
            <a href={s.href} key={s.label}>
              <i className={s.icon}></i>
              <span className="sr-only">{s.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
