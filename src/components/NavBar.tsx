"use client";
import Link from "next/link";
import styles from "./NavBar.module.css";
import Image from "next/image";

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>
                <Link href="/">
                    <Image src="/logo.webp" alt="Logo" width={40} height={40} />
                    <h3>Tienda UCN</h3>
                </Link>
            </div>
            <ul className={styles.navLinks}>
                <li><Link href="/">Inicio</Link></li>
                <li><Link href="/productos">Productos</Link></li>
                <li><Link href="/nosotros">Nosotros</Link></li>
                <li><Link href="/contacto">Contacto</Link></li>
            </ul>
        </nav>
    );
}