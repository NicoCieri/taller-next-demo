import Link from "next/link";
import Image from "next/image";
import styles from "../page.module.css";
import { IMAGES_PATH } from "../../constants";

export default async function PersonajesPage() {
  const response = await fetch("https://thesimpsonsapi.com/api/characters");
  const data = await response.json();
  const personajes = data.results;

  return (
    <div className="min-vh-100 bg-light">
      <div className="container py-5">
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h1 className="mb-2">Todos los Personajes</h1>
                <p className="text-muted mb-0">
                  Total: {data.count} personajes{" "}
                  {data.pages && `• ${data.pages} páginas disponibles`}
                </p>
              </div>
              <Link href="/" className="btn">
                ← Volver al Inicio
              </Link>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {personajes.map((personaje) => (
            <div
              key={personaje.id}
              className="col-12 col-sm-6 col-md-4 col-lg-3"
            >
              <div className="card h-100 shadow-sm border-0 overflow-hidden hover-lift transition">
                <div className={styles.cardImage}>
                  <Image
                    src={`${IMAGES_PATH}${personaje.portrait_path}`}
                    alt={personaje.name}
                    className=""
                    width={200}
                    height={200}
                  />
                </div>
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold mb-2">{personaje.name}</h5>
                  <div className="mb-2">
                    <span className="badge bg-secondary me-1">
                      {personaje.gender}
                    </span>
                    <span
                      className={`badge ${
                        personaje.status === "Alive"
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {personaje.status}
                    </span>
                  </div>
                  {personaje.occupation && (
                    <p className="card-text text-muted small mb-3">
                      {personaje.occupation}
                    </p>
                  )}
                  {personaje.age && (
                    <p className="card-text text-muted small mb-3">
                      {personaje.age} años
                    </p>
                  )}
                  <Link
                    href={`/personajes/${personaje.id}`}
                    className="btn btn-warning mt-auto"
                  >
                    Ver Detalles
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
