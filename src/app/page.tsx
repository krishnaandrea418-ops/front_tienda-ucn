import Image from "next/image";
import Listproducts from "@/components/ListProducts";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.bannerContainer}>
        {/* Imagen difuminada */}
        <Image
          src="/banner.jpeg"
          alt="Banner principal"
          width={1200}
          height={300}
          className={styles.banner}
          priority
        />
        {/* Texto sobre la imagen */}
        <h1 className={styles.title}>Tienda UCN</h1>
      </div>

      {/* Lista de productos */}
      <Listproducts />
    </div>
  );
}
