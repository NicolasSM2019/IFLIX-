import React from "react";
import "./FilmeCarregando.css";

export default function FilmeCarregando() {
    return (
        <div className="filme-loading-container">
            <div className="loading-skeleton banner-skeleton"></div>
            <div className="loading-skeleton info-skeleton"></div>
            <div className="loading-skeleton comentarios-skeleton"></div>
        </div>
    );
}
