"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Listproducts.module.css";
import ModalAddProduct from "./ModalAddProduct";

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string;
    category: string;
}

export default function ListProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch("http://localhost:4000/api/products");
            const data = await res.json();
            setProducts(data);
        } catch (error) {
            console.error("Error al obtener productos:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddProduct = async (newProduct: {
        name: string;
        description: string;
        price: string;
        stock: string;
        imageUrl: string;
        category: string;
    }) => {
        try {
            const res = await fetch("http://localhost:4000/api/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...newProduct,
                    price: Number(newProduct.price),
                    stock: Number(newProduct.stock),
                }),
            });
            if (!res.ok) throw new Error("Error al crear producto");
            await fetchProducts();
            setShowModal(false);
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <p>Cargando productos...</p>;

    return (
        <main className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Lista de Productos</h1>
                <button onClick={() => setShowModal(true)} className={styles.addBtn}>
                    + Agregar producto
                </button>
            </div>

            <div className={styles.grid}>
                {products.length === 0 ? (
                    <p>No hay productos disponibles.</p>
                ) : (
                    products.map((p) => (
                        <Link href={`/productos/${p.id}`} key={p.id} className={styles.card}>
                            <img src={p.imageUrl} alt={p.name} className={styles.image} />
                            <h2 className={styles.name}>{p.name}</h2>
                            <p className={styles.price}>${p.price}</p>
                            <p className={styles.description}>{p.description}</p>
                        </Link>
                    ))
                )}
            </div>

            {showModal && (
                <ModalAddProduct
                    onClose={() => setShowModal(false)}
                    onAdd={handleAddProduct}
                />
            )}
        </main>
    );
}