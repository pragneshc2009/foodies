import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";

import logoImg from "../../../assets/logo.png";
import styles from "./main-header.module.css";
import NavLink from "./nav-link";
import MainHeaderBackground from "./main-header-background";

export default function MainHeader() {
    return (
        <>
            <MainHeaderBackground />
            <header className={styles.header}>
                <Link href="/" className={styles.logo}>
                    <Image src={logoImg} alt="Foodies Logo" priority/>
                    NextLevel Food
                </Link>
                <nav className={styles.nav}>
                    <ul>
                        <li>
                            <Suspense fallback={null}>
                                <NavLink href="/meals">Browse Meals</NavLink>
                            </Suspense>
                        </li>
                        <li>
                            <Suspense fallback={null}>
                                <NavLink href="/community">Foodies Community</NavLink>
                            </Suspense>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    );
}