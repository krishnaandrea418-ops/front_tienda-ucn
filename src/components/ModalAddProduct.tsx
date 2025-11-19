"use client";
import { useState } from "react";
import styles from "./ModalAddProduct.module.css";

interface ModalAddProductProps {
    onClose: () => void;
    onAdd: (data: {
        name: string;
        description: string;
        price: string;
        stock: string;
        imageUrl: string;
        category: string;
    }) => void;
}

export default function ModalAddProduct({ onClose, onAdd }: ModalAddProductProps) {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        imageUrl: "",
        category: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAdd(formData);
        setFormData({
            name: "",
            description: "",
            price: "",
            stock: "",
            imageUrl: "",
            category: "",
        });
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <h2>Registrar nuevo producto</h2>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <input
                        type="text"
                        placeholder="Nombre"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Descripción"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                    <input
                        type="number"
                        placeholder="Precio"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        required
                    />
                    <input
                        type="number"
                        placeholder="Stock"
                        value={formData.stock}
                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    />
                    <input
                        type="text"
                        placeholder="URL de imagen"
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    />
                    <input
                        type="text"
                        placeholder="Categoría"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    />

                    <div className={styles.actions}>
                        <button type="submit">Guardar</button>
                        <button type="button" onClick={onClose} className={styles.cancelBtn}>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}