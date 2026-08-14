function Home() {
  return (
    <section className="container py-5">

      <div className="row justify-content-center">

        <div className="col-lg-8 text-center">

          <div className="mb-4">
            <i className="bi bi-code-slash display-4 text-primary"></i>
          </div>

          <h1 className="display-5 fw-bold">
            Welcome to react practice dashboard
          </h1>

          <p className="lead text-muted mt-3">
            A collection of small projects designed to
            practice and understand React concepts.
          </p>

          <div className="mt-4">

            <a
              href="projects/counter"
              className="btn btn-primary me-2"
            >
              Explore Projects
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Home;