import { useEffect, useState } from "react";
import axios from "axios";
import { Table } from "../components/Table";
import "../style/AdminBooks.css";

const API = "http://localhost:3005/api/v1";

export const StudentsBooks = () => {
  const [books, setBooks] = useState([]);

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
        {/* 1. Available Books (View & Request Only) */}
        <section className="admin-section">
          <h2>Available Library Books</h2>
          <Table
            columns={bookColumns}
            data={books}
          />
        </section>


      </div>
    </div>
  );
};