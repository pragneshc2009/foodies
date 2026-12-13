'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import classes from "./nav-link.module.css";

export default function NavLink({ href, children }) {
    const pathname = usePathname(); // This is a custom hook that returns the current pathname

    return (
        <Link href={href} 
        className={pathname.startsWith(href) ? `${classes.link} ${classes.active}` : `${classes.link}`}>
            {children}
        </Link>
    );
}