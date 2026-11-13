import MissionHeader from "../components/MissionHeader";
import CodeEditor from "../components/CodeEditor";

function ProblemWorkspace({ problem, onBack }) {
  return (
    <div className="workspace-page">

      <header className="workspace-nav">
        <div className="workspace-brand">
          INDIVEXA
        </div>

        <button
          className="back-btn"
          onClick={onBack}
        >
          ← EXIT MISSION
        </button>
      </header>

      <main className="workspace-main">

        <MissionHeader problem={problem} />

        <div className="mission-grid">

          <section className="challenge-panel">
            <h2>Challenge</h2>

            <h3>{problem.title}</h3>

            <p>{problem.description}</p>

            <h3>Input</h3>
            <p>{problem.inputFormat}</p>

            <h3>Output</h3>
            <p>{problem.outputFormat}</p>

            <h3>Constraints</h3>
            <p>{problem.constraints}</p>
          </section>

          <section className="coding-panel">
            <h2>Your Solution</h2>

            <CodeEditor />
          </section>

        </div>

      </main>

    </div>
  );
}

export default ProblemWorkspace;