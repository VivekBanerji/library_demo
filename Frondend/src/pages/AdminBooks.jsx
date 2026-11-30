import { useEffect, useState } from "react";
import axios from "axios";
import { Table } from "../components/Table";
import "../style/AdminBooks.css";

const API = "http://localhost:3005/api/v1";

export const AdminBooks = () => {
    const [books, setBooks] = useState([]);
    const [form, setForm] = useState({ title: "", author: "", category: "", pubYear: "", totalCopies: 1 });
    const [editingId, setEditingId] = useState(null);

    const token = localStorage.getItem("token");
    const authHeader = { headers: { Authorization: `Bearer ${token}` } };

    const loadData = async () => {
        try {
            const [booksRes] = await Promise.all([
                axios.get(`${API}/books`, authHeader),
            ]);
            setBooks(
                booksRes.data.map((b) => ({
                    ...b,
                    pubYear: b.pubYear ? String(b.pubYear).slice(0, 4) : "",
                }))
            );
        } catch (err) {
            console.error(err.response?.data || err.message);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await axios.put(`${API}/books/${editingId}`, form, authHeader);
                setEditingId(null);
            } else {
                await axios.post(`${API}/books`, form, authHeader);
            }
            setForm({ title: "", author: "", category: "", pubYear: "", totalCopies: 1 });
            loadData();
        } catch (err) {
            alert(err.response?.data?.message || "Failed to save book");
        }
    };

    const handleEdit = (book) => {
        setEditingId(book._id);
        setForm({
            title: book.title,
            author: book.author,
            category: book.category,
            pubYear: book.pubYear,
            totalCopies: book.totalCopies,
        });
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}/books/${id}`, authHeader);
            loadData();
        } catch (err) {
            alert(err.response?.data?.message || "Failed to delete book");
        }
    };

    const bookColumns = [
        { key: "title", label: "Title" },
        { key: "author", label: "Author" },
        { key: "category", label: "Category" },
        { key: "pubYear", label: "PubYear" },
        { key: "availableCopies", label: "Available" },
        { key: "totalCopies", label: "Total" },
    ];

    return (
        <div className="admin-books-page">
            <div className="admin-books-container">
                {/* 1. Add / Edit Book Form */}
                <section className="admin-section">
                    <h2>{editingId ? "Edit Book" : "Add New Book"}</h2>
                    <form className="book-form" onSubmit={handleSubmit}>
                        <input type="text" name="title" placeholder="Book Title" value={form.title} onChange={handleChange} required />
                        <input type="text" name="author" placeholder="Author" value={form.author} onChange={handleChange} required />
                        <input type="text" name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
                        <input type="text" name="pubYear" placeholder="PubYear" value={form.pubYear} onChange={handleChange} required />
                        <input type="number" name="totalCopies" min="1" placeholder="Copies" value={form.totalCopies} onChange={handleChange} required />
                        <button type="submit" className="btn-primary">
                            {editingId ? "Update Book" : "Add Book"}
                        </button>
                        {editingId && (
                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={() => {
                                    setEditingId(null);
                                    setForm({ title: "", author: "", category: "", pubYear: "", totalCopies: 1 });
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </form>
                </section>

                {/* 2. Book Collection Table */}
                <section className="admin-section">
                    <h2>Book Collection</h2>
                    <Table
                        columns={bookColumns}
                        data={books}
                        renderActions={(book) => (
                            <>
                                <button className="btn-edit" onClick={() => handleEdit(book)}>Edit</button>
                                <button className="btn-delete" onClick={() => handleDelete(book._id)}>Delete</button>
                            </>
                        )}
                    />
                </section>
            </div>
        </div>
    );
};