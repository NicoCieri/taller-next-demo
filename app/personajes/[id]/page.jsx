import Image from "next/image";
import Link from "next/link";
import { IMAGES_PATH } from "../../../constants";
import styles from "../../../app/page.module.css";

export default async function PersonajePage({ params }) {
  const { id } = await params;

  const response = await fetch(
    `https://thesimpsonsapi.com/api/characters/${id}`
  );
  const personaje = await response.json();

  return (
    <div className="min-vh-100 bg-light">
      {/* Banner Hero */}
      <div className={styles.banner}>
        <div className={styles.bannerOverlay}></div>
        <div className={styles.bannerTexts}>
          <h1 className="display-3 fw-bold mb-3 text-shadow text-warning">
            {personaje.name}
          </h1>
          {personaje.occupation && (
            <p className="lead fs-4 text-shadow text-white">
              {personaje.occupation}
            </p>
          )}
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="container">
        <div className="row flex justify-content-end py-2">
          <Link href="/" className="btn w-auto">
            ← Volver a Personajes
          </Link>
        </div>

        <div className="row g-4">
          {/* Imagen del Personaje */}
          <div className="col-lg-4 col-md-5">
            <div className="card shadow-sm border-0 overflow-hidden">
              <div className={styles.detailImage}>
                <Image
                  src={`${IMAGES_PATH}${personaje.portrait_path}`}
                  alt={personaje.name}
                  width={400}
                  height={400}
                />
              </div>
              <div className="card-body text-center">
                <div className="d-flex flex-wrap justify-content-center gap-2 mb-3">
                  {personaje.age && (
                    <span className="badge bg-primary fs-6 px-3 py-2">
                      {personaje.age} años
                    </span>
                  )}
                  <span
                    className={`badge fs-6 px-3 py-2 ${
                      personaje.status === "Alive" ? "bg-success" : "bg-danger"
                    }`}
                  >
                    {personaje.status === "Alive" ? "Vivo" : "Muerto"}
                  </span>
                  <span className="badge bg-secondary fs-6 px-3 py-2">
                    {personaje.gender === "Male" ? "Masculino" : "Femenino"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Información Detallada */}
          <div className="col-lg-8 col-md-7">
            {/* Información Básica */}
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body">
                <h3 className="card-title fw-bold mb-4 text-black">
                  Información
                </h3>
                <div className="row g-3">
                  {personaje.occupation && (
                    <div className="col-md-6">
                      <h6 className="text-muted mb-2 small text-uppercase">
                        Ocupación
                      </h6>
                      <p className="mb-0 fw-semibold fs-5">
                        {personaje.occupation}
                      </p>
                    </div>
                  )}
                  {personaje.birthdate && (
                    <div className="col-md-6">
                      <h6 className="text-muted mb-2 small text-uppercase">
                        Fecha de Nacimiento
                      </h6>
                      <p className="mb-0 fw-semibold fs-5">
                        {new Date(personaje.birthdate).toLocaleDateString(
                          "es-ES",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Descripción */}
            {personaje.description && (
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-body">
                  <h3 className="card-title fw-bold mb-4 text-black">
                    Descripción
                  </h3>
                  <p className="mb-0 lh-lg fs-5">{personaje.description}</p>
                </div>
              </div>
            )}

            {/* Frases Famosas */}
            {personaje.phrases && personaje.phrases.length > 0 && (
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-body">
                  <h3 className="card-title fw-bold mb-4 text-black">
                    Frases Famosas
                  </h3>
                  <div className="row g-3">
                    {personaje.phrases.map((phrase, index) => (
                      <div key={index} className="col-12">
                        <div className="border-start border-primary border-4 ps-4 py-2 bg-light rounded">
                          <p className="mb-0 fst-italic fs-5">
                            &ldquo;{phrase}&rdquo;
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Primera Aparición */}
            {personaje.first_appearance_ep && (
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-body">
                  <h3 className="card-title fw-bold mb-4 text-black">
                    Primera Aparición
                  </h3>
                  <div className="border-start border-success border-4 ps-4">
                    <h5 className="fw-bold mb-3">
                      {personaje.first_appearance_ep.name}
                    </h5>
                    <div className="mb-3">
                      <span className="badge bg-success me-2 mb-2">
                        Temporada {personaje.first_appearance_ep.season}
                      </span>
                      <span className="badge bg-success me-2 mb-2">
                        Episodio {personaje.first_appearance_ep.episode_number}
                      </span>
                      <span className="badge bg-secondary mb-2">
                        {new Date(
                          personaje.first_appearance_ep.airdate
                        ).toLocaleDateString("es-ES")}
                      </span>
                    </div>
                    {personaje.first_appearance_ep.synopsis && (
                      <p className="mb-0 text-muted lh-lg">
                        {personaje.first_appearance_ep.synopsis}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
