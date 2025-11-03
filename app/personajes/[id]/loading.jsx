import styles from "../../page.module.css";

export default function Loading() {
  return (
    <div className="min-vh-100 bg-light">
      {/* Banner Hero Loading */}
      <div className={styles.banner}>
        <div className={styles.bannerOverlay} />
        <div className={styles.bannerTexts}>
          <div
            className="spinner-border text-warning mb-3"
            style={{ width: "4rem", height: "4rem" }}
            role="status"
          />
        </div>
      </div>

      {/* Contenido Principal Loading */}
      <div className="container">
        <div className="row flex justify-content-end py-2">
          <div className="placeholder col-2" style={{ height: "2.5rem" }}></div>
        </div>
        <div className="row g-4">
          {/* Imagen del Personaje Loading */}
          <div className="col-lg-4 col-md-5">
            <div className="card shadow-sm border-0">
              <div
                className="placeholder-glow"
                style={{
                  height: "500px",
                  backgroundColor: "#f8f9fa",
                }}
              >
                <span className="placeholder w-100 h-100"></span>
              </div>
              <div className="card-body text-center">
                <div className="d-flex flex-wrap justify-content-center gap-2 mb-3">
                  <span
                    className="placeholder col-4"
                    style={{ height: "2rem" }}
                  ></span>
                  <span
                    className="placeholder col-4"
                    style={{ height: "2rem" }}
                  ></span>
                  <span
                    className="placeholder col-4"
                    style={{ height: "2rem" }}
                  ></span>
                </div>
              </div>
            </div>
          </div>

          {/* Información Detallada Loading */}
          <div className="col-lg-8 col-md-7">
            {/* Información Básica Loading */}
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body">
                <span
                  className="placeholder col-3 mb-4"
                  style={{ height: "2rem" }}
                ></span>
                <div className="row g-3">
                  <div className="col-md-6">
                    <span className="placeholder col-4 mb-2"></span>
                    <span className="placeholder col-10"></span>
                  </div>
                  <div className="col-md-6">
                    <span className="placeholder col-5 mb-2"></span>
                    <span className="placeholder col-10"></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Descripción Loading */}
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body">
                <span
                  className="placeholder col-3 mb-4"
                  style={{ height: "2rem" }}
                ></span>
                <span className="placeholder col-12 mb-2"></span>
                <span className="placeholder col-12 mb-2"></span>
                <span className="placeholder col-8"></span>
              </div>
            </div>

            {/* Frases Loading */}
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body">
                <span
                  className="placeholder col-4 mb-4"
                  style={{ height: "2rem" }}
                ></span>
                <div className="row g-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="col-12">
                      <span className="placeholder col-12 mb-2"></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
