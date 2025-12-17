import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavLink = ({ href, children }) => {
  const pathname = usePathname();

  const isActive = pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`${
        isActive ? "bg-sky-600 py-2 px-3 text-white rounded" : ""
      }`}
    >
      {children}
    </Link>
  );
};

export default NavLink;
