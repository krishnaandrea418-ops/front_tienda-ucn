import React from 'react';
import styles from './nosotros.module.css';

export default function NosotrosPage() {
    return (
        <div className={styles.nosotrosContainer}>
            <div className={styles.nosotrosContent}>
                <h1 className={styles.nosotrosTitle}>
                    Sobre Nosotros
                </h1>

                <div className={styles.nosotrosCard}>
                    <h2 className={styles.cardTitle}>
                        Nuestra Historia
                    </h2>
                    <p className={styles.cardText}>
                        Tienda UCN nació con la visión de proporcionar productos de alta calidad
                        a nuestra comunidad universitaria. Nos especializamos en ofrecer una
                        experiencia de compra única y personalizada.
                    </p>
                </div>

                <div className={styles.nosotrosCard}>
                    <h2 className={styles.cardTitle}>
                        Nuestra Misión
                    </h2>
                    <p className={styles.cardText}>
                        Proporcionar productos de excelencia que satisfagan las necesidades
                        de estudiantes, profesores y toda la comunidad UCN, manteniendo
                        siempre los más altos estándares de calidad y servicio.
                    </p>
                </div>

                <div className={styles.nosotrosCard}>
                    <h2 className={styles.cardTitle}>
                        Nuestros Valores
                    </h2>
                    <ul className={styles.valoresList}>
                        <li>Compromiso con la calidad</li>
                        <li>Atención al cliente excepcional</li>
                        <li>Innovación constante</li>
                        <li>Responsabilidad social</li>
                        <li>Transparencia en nuestras operaciones</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}