import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { IMAGES_PATH } from "../constants";

export default async function Home() {
  const response = await fetch("https://thesimpsonsapi.com/api/characters");
  const data = await response.json();
  const personajes = data.results.slice(0, 5);

  return (
    <div>
      {/* Banner Hero */}
      <div className={styles.banner}>
        <div className={styles.bannerOverlay} />
        <div className={styles.bannerTexts}>
          <h1 className="display-3 fw-bold text-shadow text-warning">
            Los Simpsons
          </h1>
          <p className="lead fs-4 text-shadow">
            Descubre todos los personajes de Springfield
          </p>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="container py-5">
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="text-center">
              La familia más famosa de Springfield
            </h2>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          {personajes.map((personaje) => (
            <div
              key={personaje.id}
              className="col-12 col-sm-6 col-md-4 col-lg-2"
            >
              <Link
                href={`/personajes/${personaje.id}`}
                className="text-decoration-none text-reset card-link"
              >
                <div className="card h-100 shadow-sm border-0 overflow-hidden hover-lift transition">
                  <div className={styles.cardImage}>
                    <Image
                      src={`${IMAGES_PATH}${personaje.portrait_path}`}
                      alt={personaje.name}
                      width={200}
                      height={200}
                    />
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold mb-2 text-dark">
                      {personaje.name}
                    </h5>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="row mt-5">
          <div className="col-12 text-center">
            <Link href="/personajes" className="btn btn-warning btn-lg">
              Ver Todos los Personajes ({data.count})
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
