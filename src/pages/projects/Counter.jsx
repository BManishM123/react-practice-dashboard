import { useState } from 'react';

function Counter() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow-sm">

            <div className="card-body text-center">

              <h2 className="mb-4">
                Counter App
              </h2>

              <div className="display-4 fw-bold mb-4">
                {count}
              </div>

              <button
                className="btn btn-primary me-2"
                onClick={increment}
              >
                +
              </button>

              <button
                className="btn btn-secondary me-2"
                onClick={decrement}
              >
                -
              </button>

              <button
                className="btn btn-danger"
                onClick={reset}
              >
                Reset
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Counter;