```jsx
function MissionHeader({ problem }) {
  return (
    <div className="mission-header">
      <div className="mission-label">
        <span className="mission-dot"></span>
        MISSION ACTIVE
      </div>

      <div className="mission-main">
        <div>
          <p className="mission-number">
            MISSION #{String(problem.id).padStart(3, "0")}
          </p>

          <h1>{problem.title}</h1>

          <div className="mission-tags">
            <span>{problem.difficulty}</span>
            <span>JAVA</span>
            <span>ALGORITHM</span>
          </div>
        </div>

        <div className="xp-reward">
          <span>REWARD</span>
          <strong>
            +{problem.difficulty === "EASY" ? 100 : problem.difficulty === "MEDIUM" ? 250 : 500}
            XP
          </strong>
        </div>
      </div>
    </div>
  );
}

export default MissionHeader;
```
