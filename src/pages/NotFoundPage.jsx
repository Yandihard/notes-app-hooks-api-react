import React from "react";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="detail-page__title not-found-page">
      <h1>404</h1>
      <p>Halaman tidak ditemukan</p>
      <Link to="/">Kembali ke Beranda</Link>
    </div>
  );
}

export default NotFoundPage;
