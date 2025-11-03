export default function Loading() {
  return (
    <div className="min-vh-100 bg-light">
      {/* Banner Hero Loading */}
      <div
        className="position-relative text-center text-white py-5"
        style={{
          backgroundImage: "url('/clouds-background.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          minHeight: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100 bg-dark"
          style={{ opacity: 0.4 }}
        ></div>
        <div className="position-relative z-1 px-4">
          <h1 className="display-3 fw-bold mb-3 text-shadow text-warning">
            Los Simpsons
          </h1>
          <p className="lead fs-4 text-shadow">
            Descubre todos los personajes de Springfield
          </p>{" "}
        </div>
      </div>

      {/* Skeleton Cards */}
      <div className="container py-5">
        <div className="row mb-4">
          <div className="col-12">
            <div className="text-center">
              <div className="placeholder col-6 mb-2"></div>
            </div>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="col-12 col-sm-6 col-md-4 col-lg-2">
              <div className="card h-100 shadow-sm border-0">
                <div
                  className="placeholder-glow"
                  style={{
                    height: "200px",
                    backgroundColor: "#f8f9fa",
                  }}
                >
                  <span className="placeholder w-100 h-100"></span>
                </div>
                <div className="card-body">
                  <span className="placeholder col-8"></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
