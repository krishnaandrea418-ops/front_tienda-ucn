"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import styles from "./ProductDetail.module.css"

interface Product {
    id: number
    name: string
    description: string
    price: number
    stock: number
    imageUrl: string
    category: string
}

export default function ProductDetail() {
    const { id } = useParams()
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`http://localhost:4000/api/products/${id}`)
                if (!res.ok) throw new Error("Producto no encontrado")
                const data = await res.json()
                setProduct(data)
            } catch (error) {
                console.error("Error al obtener producto:", error)
                setProduct(null)
            } finally {
                setLoading(false)
            }
        }

        if (id) fetchProduct()
    }, [id])

    if (loading) return <h1 className={styles.loading}>Cargando producto...</h1>

    if (!product) {
        return <h1 className={styles.notFound}>Producto no encontrado</h1>
    }

    return (
        <main className={styles.container}>
            <div className={styles.card}>
                <div className={styles.imageContainer}>
                    <img src={product.imageUrl} alt={product.name} className={styles.image} />
                </div>

                <div className={styles.info}>
                    <h1 className={styles.name}>{product.name}</h1>
                    <p className={styles.price}>${product.price}</p>
                    <p className={styles.description}>{product.description}</p>

                    <div className={styles.actions}>
                        <Link href="/" className={styles.backBtn}>
                            ← Volver a la lista
                        </Link>
                        <button className={styles.buyBtn}>Agregar al carrito 🛒</button>
                    </div>
                </div>
            </div>
        </main>
    )
}
