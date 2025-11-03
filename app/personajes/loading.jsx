export default function Loading() {
  return (
    <div className="min-vh-100 bg-light">
      <div className="container py-5">
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <div
                  className="placeholder col-4 mb-2"
                  style={{ height: "2.5rem" }}
                ></div>
                <div className="placeholder col-6"></div>
              </div>
              <div
                className="placeholder col-2"
                style={{ height: "2.5rem" }}
              ></div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
            <div key={i} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm border-0">
                <div
                  className="placeholder-glow"
                  style={{
                    height: "300px",
                    backgroundColor: "#f8f9fa",
                  }}
                >
                  <span className="placeholder w-100 h-100"></span>
                </div>
                <div className="card-body">
                  <span className="placeholder col-8 mb-2"></span>
                  <div className="d-flex gap-2 mb-2">
                    <span className="placeholder col-3"></span>
                    <span className="placeholder col-3"></span>
                  </div>
                  <span className="placeholder col-10 mb-2"></span>
                  <span className="placeholder col-6"></span>
                  <div className="mt-auto">
                    <span
                      className="placeholder col-12"
                      style={{ height: "2.5rem" }}
                    ></span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
