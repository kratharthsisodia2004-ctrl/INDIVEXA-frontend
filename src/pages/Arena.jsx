
function Arena({ problems, loading, token, onLogin, onSolve }) {
  return (
    <div className="arena">
      <section className="hero">
        <p className="eyebrow">COMPETITIVE CODING PLATFORM</p>

        <h1>
          Think.
          <br />
          Code.
          <br />
          <span>Become better.</span>
        </h1>

        <p className="hero-text">
          Enter the arena, solve challenges, build your Developer DNA,
          and become a stronger problem solver.
        </p>
      </section>

      <section className="problems-section">
        <div className="section-header">
          <div>
            <p className="eyebrow">THE ARENA</p>
            <h2>Active Missions</h2>
          </div>

          <div className="filters">
            <button className="filter active">ALL</button>
            <button className="filter">EASY</button>
            <button className="filter">MEDIUM</button>
            <button className="filter">HARD</button>
          </div>
        </div>

        {!token ? (
          <div className="login-message">
            <p>Login to enter the Arena.</p>

            <button
              className="solve-btn"
              onClick={onLogin}
            >
              ENTER ARENA →
            </button>
          </div>
        ) : loading ? (
          <p className="loading">Loading missions...</p>
        ) : problems.length === 0 ? (
          <div className="login-message">
            <p>No missions available yet.</p>
          </div>
        ) : (
          <div className="problem-list">
            {problems.map((problem, index) => (
              <div
                className="problem-card"
                key={problem.id}
              >
                <div className="problem-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="problem-info">
                  <div className="mission-mini">
                    MISSION #{String(problem.id).padStart(3, "0")}
                  </div>

                  <h3>{problem.title}</h3>

                  <p>{problem.description}</p>
                </div>

                <div
                  className={`difficulty ${problem.difficulty.toLowerCase()}`}
                >
                  {problem.difficulty}
                </div>

                <button
                  className="solve-btn"
                  onClick={() => onSolve(problem)}
                >
                  ENTER →
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Arena;

