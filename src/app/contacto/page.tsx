import styles from './contacto.module.css';

export default function Contacto() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Contacto</h1>
                <p className={styles.subtitle}>
                    ¿Tienes alguna pregunta? Estamos aquí para ayudarte
                </p>

                <div className={styles.grid}>
                    <div className={styles.infoSection}>
                        <h2 className={styles.sectionTitle}>Información de Contacto</h2>

                        <div className={styles.infoItem}>
                            <h3 className={styles.infoLabel}>Dirección</h3>
                            <p className={styles.infoText}>Angamos 0610, Antofagasta, Chile</p>
                        </div>

                        <div className={styles.infoItem}>
                            <h3 className={styles.infoLabel}>Teléfono</h3>
                            <p className={styles.infoText}>+56 55 2355000</p>
                        </div>

                        <div className={styles.infoItem}>
                            <h3 className={styles.infoLabel}>Email</h3>
                            <p className={styles.infoText}>contacto@ucn.cl</p>
                        </div>

                        <div className={styles.infoItem}>
                            <h3 className={styles.infoLabel}>Horario de Atención</h3>
                            <p className={styles.infoText}>Lunes a Viernes: 9:00 - 18:00</p>
                            <p className={styles.infoText}>Sábado: 10:00 - 14:00</p>
                        </div>
                    </div>

                    <form className={styles.form}>
                        <h2 className={styles.sectionTitle}>Envíanos un Mensaje</h2>

                        <div className={styles.formGroup}>
                            <label htmlFor="nombre" className={styles.label}>Nombre</label>
                            <input
                                type="text"
                                id="nombre"
                                name="nombre"
                                className={styles.input}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="email" className={styles.label}>Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className={styles.input}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="asunto" className={styles.label}>Asunto</label>
                            <input
                                type="text"
                                id="asunto"
                                name="asunto"
                                className={styles.input}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="mensaje" className={styles.label}>Mensaje</label>
                            <textarea
                                id="mensaje"
                                name="mensaje"
                                rows={5}
                                className={styles.textarea}
                                required
                            />
                        </div>

                        <button type="submit" className={styles.submitButton}>
                            Enviar Mensaje
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}