"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import type { MenuItem } from "../../data/navigation";
import SmartLink from "../common/SmartLink";
import MegaMenu from "./MegaMenu";

interface Props {
  items: MenuItem[];
  className?: string;
  /** mobile drawer mode: dropdowns toggle with a button instead of hover */
  mobile?: boolean;
  onNavigate?: () => void;
  onePage?: boolean;
}

function hasCurrent(item: MenuItem, path: string): boolean {
  if (item.to === path) return true;
  return !!item.children?.some((c) => hasCurrent(c, path));
}

function Item({ item, mobile, onNavigate, onePage, path, first }: { item: MenuItem; mobile?: boolean; onNavigate?: () => void; onePage?: boolean; path: string; first: boolean }) {
  const [open, setOpen] = useState(false);
  const isDropdown = !!item.children || item.megamenu;
  const current = onePage ? first : hasCurrent(item, path);
  const cls = [
    isDropdown ? "dropdown" : "",
    item.megamenu ? "megamenu" : "",
    onePage ? "scrollToLink" : "",
    current ? "current" : "",
    mobile && open ? "expanded" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={cls}>
      <SmartLink to={item.to ?? "#"} onClick={(e) => { if (!item.to) e.preventDefault(); else onNavigate?.(); }}>
        {item.label}
        {mobile && isDropdown && (
          <button
            aria-label="dropdown toggler"
            className={open ? "expanded" : ""}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setOpen((o) => !o);
            }}
          >
            <i className="fa fa-angle-down"></i>
          </button>
        )}
      </SmartLink>
      {isDropdown && (
        <ul className={item.children ? "sub-menu" : undefined} style={mobile ? { display: open ? "block" : "none" } : undefined}>
          {item.megamenu ? (
            <li>
              <MegaMenu />
            </li>
          ) : (
            item.children!.map((child) => (
              <Item key={child.label} item={child} mobile={mobile} onNavigate={onNavigate} path={path} first={false} />
            ))
          )}
        </ul>
      )}
    </li>
  );
}

export default function NavMenu({ items, className = "", mobile, onNavigate, onePage }: Props) {
  const pathname = usePathname();
  return (
    <ul className={`main-menu__list ${className}`.trim()}>
      {items.map((item, i) => (
        <Item key={item.label} item={item} mobile={mobile} onNavigate={onNavigate} onePage={onePage} path={pathname} first={i === 0} />
      ))}
    </ul>
  );
}
