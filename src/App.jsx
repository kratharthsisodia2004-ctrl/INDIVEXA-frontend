
import { useEffect, useState } from "react";

import "./App.css";

function App() {

const [problems, setProblems] = useState([]);

const [loading, setLoading] = useState(false);

const [showLogin, setShowLogin] = useState(false);

const [email, setEmail] = useState("");

const [password, setPassword] = useState("");

const [loginError, setLoginError] = useState("");

const [selectedProblem, setSelectedProblem] = useState(null);

const [showProfile, setShowProfile] = useState(false);

const [showLeaderboard, setShowLeaderboard] = useState(false);

const [submissionHistory, setSubmissionHistory] = useState([]);

const [profileLoading, setProfileLoading] = useState(false);

const [profileData, setProfileData] = useState(null);


const [leaderboard, setLeaderboard] = useState([]);

const [leaderboardLoading, setLeaderboardLoading] = useState(false);

const [difficultyFilter, setDifficultyFilter] = useState("ALL");

const [categoryFilter, setCategoryFilter] = useState("ALL");

const [topicFilter, setTopicFilter] = useState("ALL");

const categoryOptions = [
  "Arrays",
  "Strings",
  "Linked List",
  "Trees",
];

const topicOptions = [
  "ALL",
  "Hashing",
  "Stack",
  "Queue",
  "Binary Search",
  "Two Pointers",
  "Sliding Window",
  "Recursion",
  "Backtracking",
  "Heap",
  "Greedy",
  "Dynamic Programming",
  "Graphs",
  "Trie",
  "Bit Manipulation",
  "Sorting",
  "Math",
];

function problemMatchesTopic(problem, topic) {
  if (topic === "ALL") return true;
  const category = (problem.category || "").trim().toLowerCase();
  const tags = (problem.tags || "").split(",").map((tag) => tag.trim().toLowerCase()).filter(Boolean);
  const aliases = {
    "Arrays": ["array", "arrays"], "Strings": ["string", "strings"],
    "Hashing": ["hashing", "hashmap", "hash map", "hash table", "hashtable"],
    "Stack": ["stack"], "Queue": ["queue", "deque"],
    "Linked List": ["linked list", "linkedlist"], "Trees": ["tree", "trees", "binary tree"],
    "Binary Search": ["binary search"], "Two Pointers": ["two pointers", "two pointer"],
    "Sliding Window": ["sliding window"], "Recursion": ["recursion", "recursive"],
    "Backtracking": ["backtracking"], "Heap": ["heap", "priority queue", "priorityqueue"],
    "Greedy": ["greedy"], "Dynamic Programming": ["dynamic programming", "dp"],
    "Graphs": ["graph", "graphs", "bfs", "dfs"], "Trie": ["trie", "tries"],
    "Bit Manipulation": ["bit manipulation", "bitwise"], "Sorting": ["sorting", "sort"],
    "Math": ["math", "mathematics"],
  };
  const possibleValues = aliases[topic] || [topic.toLowerCase()];
  return possibleValues.some((value) => category === value || tags.includes(value));
}

const [code, setCode] = useState(`public class Solution {

    public static void main(String[] args) {

        // Write your solution here

    }

}`);

const [output, setOutput] = useState("");

const [submitting, setSubmitting] = useState(false);

const [token, setToken] = useState(() =>
    localStorage.getItem("token")

  );

// --------------------------------------------------
// LOAD PROBLEMS
// --------------------------------------------------


  async function loadProblems(jwt) {

    setLoading(true);

try {

const response = await fetch(

        "http://localhost:8080/problems",

        {

          method: "GET",

          headers: {

            Authorization: `Bearer ${jwt}`,

            Accept: "application/json",

          },

        }

      );

const result = await response.text();

      console.log("PROBLEMS STATUS:", response.status);

      console.log("PROBLEMS RESPONSE:", result);

if (!response.ok) {

if (

          response.status === 401 ||

          response.status === 403

        ) {

          localStorage.removeItem("token");

          setToken(null);

          setProblems([]);

          setLoginError(

            "Your session expired. Please login again."

          );

          setShowLogin(true);

return;

        }

throw new Error(

          `Problems request failed: ${response.status} ${result}`

        );

      }

const data = JSON.parse(result);

      console.log("PROBLEMS DATA:", data);

      setProblems(data);

      setLoginError("");

    } catch (error) {

      console.error("PROBLEM LOADING ERROR:", error);

      setLoginError(error.message);

    } finally {

      setLoading(false);

    }

  }
    useEffect(() => {
  if (!token) return;

  const timer = setTimeout(() => {
    loadProblems(token);
  }, 0);

  return () => clearTimeout(timer);
}, [token]);

// --------------------------------------------------
// LOGIN
// --------------------------------------------------
  async function handleLogin(event) {

    event.preventDefault();

    setLoginError("");

try {

const cleanEmail = email.trim();

const response = await fetch(

        "http://localhost:8080/auth/login",

        {

          method: "POST",

          headers: {

            "Content-Type": "application/json",

            Accept: "application/json",

          },

          body: JSON.stringify({

            email: cleanEmail,

            password: password,

          }),

        }

      );

const result = await response.text();

      console.log("LOGIN STATUS:", response.status);

      console.log("LOGIN RESPONSE:", result);

if (!response.ok) {

throw new Error(

          result || `Login failed (${response.status})`

        );

      }

let jwt = result.trim();

try {

const parsed = JSON.parse(jwt);

if (typeof parsed === "string") {

          jwt = parsed.trim();

        } else if (parsed && parsed.token) {

          jwt = parsed.token.trim();

        }

      } catch {

// Response is already a plain JWT
      }

if (!jwt) {

throw new Error("No token received from server");

      }

     localStorage.setItem("token", jwt);

setToken(jwt);

setShowLogin(false);

setEmail("");

setPassword("");

setLoginError("");



    } catch (error) {

      console.error("LOGIN ERROR:", error);

      setLoginError(error.message);

    }

  }

// --------------------------------------------------
// LOGOUT
// --------------------------------------------------
function handleLogout() {

    localStorage.removeItem("token");

    setToken(null);

    setProblems([]);

    setSelectedProblem(null);

    setShowProfile(false);

    setShowLeaderboard(false);

    setProfileData(null);

    setSubmissionHistory([]);

    setLeaderboard([]);

    setShowLogin(false);

  }

// --------------------------------------------------
// NAVIGATION
// --------------------------------------------------
function openArena() {

    console.log("OPENING ARENA");

    setSelectedProblem(null);

    setShowProfile(false);

    setShowLeaderboard(false);

    setShowLogin(false);

    setOutput("");

    window.scrollTo({

      top: 0,

      behavior: "smooth",

    });

  }

function openProblem(problem) {

    setSelectedProblem(problem);

    setShowProfile(false);

    setShowLeaderboard(false);

    setOutput("");

    window.scrollTo({

      top: 0,

      behavior: "smooth",

    });

  }

function backToArena() {

    openArena();

  }

// --------------------------------------------------
// PROFILE
// --------------------------------------------------
  async function openProfile() {

    console.log("OPENING PROFILE");

    setShowProfile(true);

    setShowLeaderboard(false);

    setSelectedProblem(null);

    setProfileLoading(true);



    window.scrollTo({

      top: 0,

      behavior: "smooth",

    });

try {

const jwt = localStorage.getItem("token");

if (!jwt) {

throw new Error("Please login again.");

      }

// Decode JWT payload
const payload = JSON.parse(

        atob(jwt.split(".")[1])

      );

      console.log("JWT PAYLOAD:", payload);

const userId =

        payload.userId ||

        payload.id ||

        payload.user_id ||

        payload.sub;

if (!userId) {

throw new Error(

          "User ID not found in login token."

        );

      }

      console.log("LOGGED-IN USER ID:", userId);

const [

        profileResponse,

        submissionResponse,

      ] = await Promise.all([

        fetch(

          `http://localhost:8080/profile/${userId}`,

          {

            method: "GET",

            headers: {

              Authorization: `Bearer ${jwt}`,

              Accept: "application/json",

            },

          }

        ),

        fetch(

          `http://localhost:8080/submissions/user/${userId}`,

          {

            method: "GET",

            headers: {

              Authorization: `Bearer ${jwt}`,

              Accept: "application/json",

            },

          }

        ),

      ]);

if (!profileResponse.ok) {

throw new Error(

          "Failed to load profile analytics"

        );

      }

if (!submissionResponse.ok) {

throw new Error(

          "Failed to load submission history"

        );

      }

const profileResult =

await profileResponse.json();

const submissionData =

await submissionResponse.json();

      console.log(

        "PROFILE DATA:",

        profileResult

      );

      console.log(

        "SUBMISSION DATA:",

        submissionData

      );

      setProfileData(profileResult);

const visibleSubmissions =

        submissionData.filter(

          (submission) =>
            submission.status !== "PENDING" &&

            submission.status !==

              "TIME_LIMIT_EXCEEDED"

        );

      setSubmissionHistory(

        visibleSubmissions

      );

    } catch (error) {

      console.error(

        "PROFILE ERROR:",

        error

      );

      setProfileData(null);

      setSubmissionHistory([]);

    } finally {

      setProfileLoading(false);



    }

  }

// --------------------------------------------------
// LEADERBOARD
// --------------------------------------------------
  async function openLeaderboard() {

    console.log("OPENING LEADERBOARD");

    setShowLeaderboard(true);

    setShowProfile(false);

    setSelectedProblem(null);

    setLeaderboardLoading(true);

    window.scrollTo({

      top: 0,

      behavior: "smooth",

    });

try {

const response = await fetch(

        "http://localhost:8080/leaderboard",

        {

          method: "GET",

          headers: {

            Accept: "application/json",

          },

        }

      );

if (!response.ok) {

throw new Error(

          "Failed to load leaderboard"

        );

      }

const data = await response.json();

      console.log(

        "LEADERBOARD DATA:",

        data

      );

      setLeaderboard(data);

    } catch (error) {

      console.error(

        "LEADERBOARD ERROR:",

        error

      );

      setLeaderboard([]);

    } finally {

      setLeaderboardLoading(false);

    }

  }

// --------------------------------------------------
// RUN CODE
// --------------------------------------------------
  async function handleRun() {

  setOutput("Running...");

try {

const jwt = localStorage.getItem("token");

if (!jwt) {

throw new Error("Please login again.");

    }

const response = await fetch(

      "http://localhost:8080/submissions/run",

      {

        method: "POST",

        headers: {

          "Content-Type": "application/json",

          Authorization: "Bearer " + jwt,

          Accept: "application/json",

        },

        body: JSON.stringify({

          code: code,

          language: "JAVA",

          problem: {

            id: selectedProblem.id,

          },

        }),

      }

    );

const text = await response.text();

    console.log("RUN STATUS:", response.status);

    console.log("RUN RESPONSE:", text);

let result = {};

try {

      result = JSON.parse(text);

    } catch {

      result = {

        output: text,

      };

    }

if (!response.ok) {

throw new Error(

        result.message ||

          result.output ||

          `Request failed: ${response.status}`

      );

    }

    setOutput(

      result.output ||

        result.status ||

        "Execution completed."

    );

  } catch (error) {

    console.error("RUN ERROR:", error);

    setOutput(

      "Error: " + error.message

    );

  }

}

// --------------------------------------------------
// SUBMIT CODE
// --------------------------------------------------
  async function handleSubmit() {

    setSubmitting(true);

    setOutput("Submitting...");

try {

const jwt = localStorage.getItem("token");

if (!jwt) {

throw new Error("Please login again.");

      }

const response = await fetch(

        "http://localhost:8080/submissions",

        {

          method: "POST",

          headers: {

            "Content-Type": "application/json",

            Authorization: "Bearer " + jwt,

            Accept: "application/json",

          },

          body: JSON.stringify({

            code: code,

            language: "JAVA",

            problem: {

              id: selectedProblem.id,

            },

          }),

        }

      );

const text = await response.text();

      console.log(

        "SUBMIT STATUS:",

        response.status

      );

      console.log(

        "SUBMIT RESPONSE:",

        text

      );

let result = {};

try {

        result = JSON.parse(text);

      } catch {

        result = {

          output: text,

        };

      }

if (!response.ok) {

throw new Error(

          result.message ||

            result.output ||

            `Submission failed: ${response.status}`

        );

      }

      setOutput(

        `Status: ${result.status}\n${

          result.output || ""

        }`

      );

    } catch (error) {

      console.error(

        "SUBMIT ERROR:",

        error

      );

      setOutput(

        "Error: " + error.message

      );

    } finally {

      setSubmitting(false);

    }

  }

// --------------------------------------------------
// RENDER
// --------------------------------------------------
return (

    <div className="app">

      {/* ==================================================
          NAVBAR

          *IMPORTANT: NAVBAR IS ALWAYS VISIBLE
          *================================================== */}

      <header

        className="navbar"

        style={{

          position: "relative",

          zIndex: 1000,

        }}

      >

        <div className="logo">

          INDIVEXA

        </div>

        <nav>

          <a

            href="#arena"

            onClick={(event) => {

              event.preventDefault();

              openArena();

            }}

          >

            Arena

          </a>

          <a

            href="#leaderboard"

            onClick={(event) => {

              event.preventDefault();

              openLeaderboard();

            }}

          >

            Leaderboard

          </a>

          <a

            href="#profile"

            onClick={(event) => {

              event.preventDefault();

              openProfile();

            }}

          >

            Profile

          </a>

        </nav>

        {token ? (

          <button

            className="login-btn"

            onClick={handleLogout}

          >

            Logout

          </button>

        ) : (

          <button

            className="login-btn"

            onClick={() =>
              setShowLogin(true)

            }

          >

            Login

          </button>

        )}

      </header>

      {/* ==================================================
          *PROFILE PAGE
          *================================================== */}

      {showProfile && (

        <main

          className="profile-page"

          style={{

            position: "relative",

            zIndex: 10,

            color: "#ffffff",

            opacity: 1,

            visibility: "visible",

          }}

        >

          <div

            className="profile-header"

            style={{

              position: "relative",

              zIndex: 20,

              color: "#ffffff",

              opacity: 1,

              visibility: "visible",

            }}

          >

            <div>

              <p className="eyebrow">

                DEVELOPER PROFILE

              </p>

              <h1

                style={{

                  display: "block",

                  color: "#ffffff",

                  opacity: 1,

                  visibility: "visible",

                  position: "relative",

                  zIndex: 30,

                }}

              >

                My Profile

              </h1>

              <p>

                {email ||

                  "FrontendTest"}

              </p>

            </div>

            <button

              className="back-btn"

              onClick={openArena}

            >

              ← Back to Arena

            </button>

          </div>

          {/* PROFILE ANALYTICS */}

          {profileData && (

            <section className="profile-analytics">

              <div className="analytics-card">

                <span className="analytics-label">

                  RATING

                </span>

                <strong>

                  {profileData.rating}

                </strong>

              </div>

              <div className="analytics-card">

                <span className="analytics-label">

                  SUBMISSIONS

                </span>

                <strong>

                  {profileData.totalSubmissions}

                </strong>

              </div>

              <div className="analytics-card">

                <span className="analytics-label">

                  SOLVED

                </span>

                <strong>

                  {profileData.problemsSolved}

                </strong>

              </div>

              <div className="analytics-card">

                <span className="analytics-label">

                  ACCEPTANCE

                </span>

                <strong>

                  {profileData.acceptanceRate}%

                </strong>

              </div>

            </section>

          )}

          {/* PROBLEMS SOLVED */}

          {profileData && (

            <section className="difficulty-section">

              <div className="section-header">

                <div>

                  <p className="eyebrow">

                    PROBLEM PROGRESS

                  </p>

                  <h2

                    style={{

                      color: "#ffffff",

                      opacity: 1,

                      visibility: "visible",

                    }}

                  >

                    Problems Solved

                  </h2>

                </div>

              </div>

              <div className="difficulty-grid">

                <div className="difficulty-card">

                  <span>EASY</span>

                  <strong>

                    {profileData.easySolved}

                  </strong>

                </div>

                <div className="difficulty-card">

                  <span>MEDIUM</span>

                  <strong>

                    {profileData.mediumSolved}

                  </strong>

                </div>

                <div className="difficulty-card">

                  <span>HARD</span>

                  <strong>

                    {profileData.hardSolved}

                  </strong>

                </div>

              </div>

            </section>

          )}

          {/* SUBMISSION HISTORY */}

          <section className="submission-section">

            <div className="section-header">

              <div>

                <p className="eyebrow">

                  ACTIVITY

                </p>

                <h2

                  style={{

                    color: "#ffffff",

                    opacity: 1,

                    visibility: "visible",

                  }}

                >

                  Submission History

                </h2>

                <p className="section-subtitle">

                  Your recent coding attempts

                  and results

                </p>

              </div>

            </div>

            {profileLoading ? (

              <div className="submission-empty">

                <div className="loading-dot"></div>

                <p>

                  Loading activity...

                </p>

              </div>

            ) : submissionHistory.length === 0 ? (

              <div className="submission-empty">

                <div className="empty-icon">

                  ⌁

                </div>

                <h3>

                  No completed submissions

                </h3>

                <p>

                  Submit a solution to start

                  building your coding history.

                </p>

              </div>

            ) : (

              <div className="submission-list">

                {submissionHistory.map(

                  (submission) => {

const statusClass =

                      submission.status ===

                      "ACCEPTED"

                        ? "success"

                        : submission.status ===

                          "WRONG_ANSWER"

                        ? "wrong"

                        : submission.status ===

                          "COMPILE_ERROR"

                        ? "compile"

                        : "neutral";

const statusLabel =

                      submission.status ===

                      "ACCEPTED"

                        ? "SUCCESSFUL"

                        : submission.status ===

                          "WRONG_ANSWER"

                        ? "WRONG ANSWER"

                        : submission.status ===

                          "COMPILE_ERROR"

                        ? "COMPILE ERROR"

                        : submission.status;

return (

                      <details

                        className={`submission-card ${statusClass}`}

                        key={

                          submission.submissionId

                        }

                      >

                        <summary className="submission-summary">

                          <div className="submission-left">

                            <div

                              className={`status-icon ${statusClass}`}

                            >

                              {submission.status ===

                              "ACCEPTED"

                                ? "✓"

                                : submission.status ===

                                  "WRONG_ANSWER"

                                ? "×"

                                : submission.status ===

                                  "COMPILE_ERROR"

                                ? "!"

                                : "•"}

                            </div>

                            <div className="submission-info">

                              <h3>

                                {

                                  submission.problemTitle

                                }

                              </h3>

                              <div className="submission-meta">

                                <span>

                                  {

                                    submission.difficulty

                                  }

                                </span>

                                <span>

                                  •

                                </span>

                                <span>

                                  {

                                    submission.language

                                  }

                                </span>

                                <span>

                                  •

                                </span>

                                <span>

                                  {new Date(

                                    submission.submittedAt

                                  ).toLocaleString()}

                                </span>

                              </div>

                            </div>

                          </div>

                          <div className="submission-right">

                            <span

                              className={`status-badge ${statusClass}`}

                            >

                              {statusLabel}

                            </span>

                            <span className="expand-icon">

                              \+

                            </span>

                          </div>

                        </summary>

                        <div className="submission-details">

                          <div className="detail-grid">

                            <div>

                              <span className="detail-label">

                                SUBMISSION ID

                              </span>

                              <strong>

                                \#

                                {

                                  submission.submissionId

                                }

                              </strong>

                            </div>

                            <div>

                              <span className="detail-label">

                                PROBLEM

                              </span>

                              <strong>

                                {

                                  submission.problemTitle

                                }

                              </strong>

                            </div>

                            <div>

                              <span className="detail-label">

                                DIFFICULTY

                              </span>

                              <strong>

                                {

                                  submission.difficulty

                                }

                              </strong>

                            </div>

                            <div>

                              <span className="detail-label">

                                LANGUAGE

                              </span>

                              <strong>

                                {

                                  submission.language

                                }

                              </strong>

                            </div>

                          </div>

                          {submission.output && (

                            <div className="submission-output">

                              <span className="detail-label">

                                JUDGE OUTPUT

                              </span>

                              <pre>

                                {

                                  submission.output

                                }

                              </pre>

                            </div>

                          )}

                        </div>

                      </details>

                    );

                  }

                )}

              </div>

            )}

          </section>

        </main>

      )}

      {/* ==================================================
          *LEADERBOARD PAGE
          *================================================== */}

      {showLeaderboard && (

        <main

          className="profile-page leaderboard-page"

          style={{

            position: "relative",

            zIndex: 10,

            color: "#ffffff",

            opacity: 1,

            visibility: "visible",

          }}

        >

          <div

            className="profile-header"

            style={{

              position: "relative",

              zIndex: 20,

              color: "#ffffff",

              opacity: 1,

              visibility: "visible",

            }}

          >

            <div>

              <p className="eyebrow">

                COMPETITIVE RANKING

              </p>

              <h1

                style={{

                  display: "block",

                  color: "#ffffff",

                  opacity: 1,

                  visibility: "visible",

                  position: "relative",

                  zIndex: 30,

                }}

              >

                Leaderboard

              </h1>

              <p>

                Compete. Improve. Climb the ranks.

              </p>

            </div>

            <button

              className="back-btn"

              onClick={openArena}

            >

              ← Back to Arena

            </button>

          </div>

          <section className="submission-section">

            <div className="section-header">

              <div>

                <p className="eyebrow">

                  GLOBAL RANKING

                </p>

                <h2

                  style={{

                    color: "#ffffff",

                    opacity: 1,

                    visibility: "visible",

                  }}

                >

                  Developer Rankings

                </h2>

              </div>

            </div>

            {leaderboardLoading ? (

              <p className="loading">

                Loading leaderboard...

              </p>

            ) : leaderboard.length === 0 ? (

              <p className="loading">

                No leaderboard data available.

              </p>

            ) : (

              <div className="submission-list">

                {leaderboard.map(

                  (player) => (

                    <div

                      className="submission-card"

                      key={player.userId}

                    >

                      <div className="submission-info">

                        <h3>

                          \#{player.rank}

                          &nbsp;

                          {player.username}

                        </h3>

                        <p>

                          User ID:{" "}

                          {player.userId}

                        </p>

                      </div>

                      <div className="submission-result">

                        <strong>

                          {player.rating}

                        </strong>

                        <p>

                          RATING

                        </p>

                      </div>

                    </div>

                  )

                )}

              </div>

            )}

          </section>

        </main>

      )}

      {/* ==================================================
          ARENA
          ================================================== */}

      {!selectedProblem &&
        !showProfile &&
        !showLeaderboard && (
          <main className="arena">
          <section
  className="hero"
  style={{
    width: "100%",
    maxWidth: "900px",
    margin: "0 auto",
    padding: "100px 20px 80px",
    textAlign: "center",
  }}
>
  <p
    className="eyebrow"
    style={{
      textAlign: "center",
      marginBottom: "24px",
    }}
  >
    COMPETITIVE CODING PLATFORM
  </p>

  <h1
    style={{
      margin: 0,
      textAlign: "center",
    }}
  >
    Think.
    <br />
    Code.
    <br />
    <span>Become better.</span>
  </h1>

  <div
    style={{
      width: "70px",
      height: "1px",
      margin: "32px auto",
      background: "rgba(255,255,255,0.35)",
    }}
  />

  <p
    className="hero-text"
    style={{
      maxWidth: "650px",
      margin: "0 auto",
      textAlign: "center",
    }}
  >
    Practice problems, compete with developers, and understand exactly how you are improving.
  </p>
</section>
          

            <section className="arena-filters">
              <div className="arena-filter-group">
                <span className="arena-filter-label">Difficulty</span>
                <div className="arena-filter-options">
                  {[["ALL", "All"], ["EASY", "Easy"], ["MEDIUM", "Medium"], ["HARD", "Hard"]].map(
                    ([value, label]) => (
                      <button
                        key={value}
                        className={`filter ${difficultyFilter === value ? "active" : ""}`}
                        onClick={() => setDifficultyFilter(value)}
                      >
                        {label}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="arena-filter-group">
                <span className="arena-filter-label">Category</span>
                <div className="arena-filter-options">
                  <button
                    className={`filter ${categoryFilter === "ALL" ? "active" : ""}`}
                    onClick={() => setCategoryFilter("ALL")}
                  >
                    All Categories
                  </button>
                  {categoryOptions.map((category) => (
                    <button
                      key={category}
                      className={`filter ${categoryFilter === category ? "active" : ""}`}
                      onClick={() => setCategoryFilter(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="arena-filter-group">
                <span className="arena-filter-label">DSA Topic</span>
                <div className="arena-filter-options">
                  {topicOptions.map((topic) => (
                    <button
                      key={topic}
                      className={`filter ${topicFilter === topic ? "active" : ""}`}
                      onClick={() => setTopicFilter(topic)}
                    >
                      {topic === "ALL" ? "All Topics" : topic}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="arena-problems">
              <div className="arena-problems-heading">
                <p className="eyebrow">THE ARENA</p>
                <h2 className="arena-problems-title">Problems</h2>
              </div>

              {!token ? (
                <div className="login-message">
                  <p>Login to enter the Arena.</p>
                  <button className="solve-btn" onClick={() => setShowLogin(true)}>
                    Login →
                  </button>
                </div>
              ) : loading ? (
                <p className="loading">Loading problems...</p>
              ) : (
                <div className="problem-list">
                  {problems
                    .filter(
                      (problem) =>
                        (difficultyFilter === "ALL" || problem.difficulty === difficultyFilter) &&
                        (categoryFilter === "ALL" || problem.category === categoryFilter) &&
                        (topicFilter === "ALL" || problemMatchesTopic(problem, topicFilter))
                    )
                    .map((problem, index) => (
                      <div className="problem-card" key={problem.id}>
                        <div className="problem-number">
                          {String(index + 1).padStart(2, "0")}
                        </div>

                        <div className="problem-info">
                          <h3>{problem.title}</h3>
                          <p>{problem.description}</p>

                          {problem.category && (
                            <div className="problem-category">{problem.category}</div>
                          )}

                          {problem.tags && (
                            <div className="problem-tags">
                              {problem.tags.split(",").map((tag, index) => (
                                <span className="problem-tag" key={index}>
                                  {tag.trim()}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div
                          className={`difficulty ${(problem.difficulty || "UNKNOWN").toLowerCase()}`}
                        >
                          {problem.difficulty || "UNKNOWN"}
                        </div>

                        <button className="solve-btn" onClick={() => openProblem(problem)}>
                          Solve →
                        </button>
                      </div>
                    ))}
                </div>
              )}
            </section>
          </main>
        )}

      {/* ==================================================
          *PROBLEM WORKSPACE
          *================================================== */}

      {selectedProblem && (

        <main className="workspace">

          <section className="problem-panel">

            <button

              className="back-btn"

              onClick={backToArena}

            >

              ← Back to Arena

            </button>

            <p className="eyebrow">

              PROBLEM

            </p>

            <h1>

              {selectedProblem.title}

            </h1>

            <div

              className={`difficulty ${

                (

                  selectedProblem.difficulty ||

                  "UNKNOWN"

                ).toLowerCase()

              }`}

            >

              {

                selectedProblem.difficulty ||

                "UNKNOWN"

              }

            </div>

            {selectedProblem.category && (

  <div className="workspace-category">

    {selectedProblem.category}

  </div>

)}

{selectedProblem.tags && (

  <div className="workspace-tags">

    {selectedProblem.tags.split(",").map((tag, index) => (

      <span className="workspace-tag" key={index}>

        {tag.trim()}

      </span>

    ))}

  </div>

)}

            <div className="statement">

              <h2>

                Description

              </h2>

              <p>

                {

                  selectedProblem.description

                }

              </p>

              <h2>

                Input

              </h2>

              <p>

                {

                  selectedProblem.inputFormat

                }

              </p>

              <h2>

                Output

              </h2>

              <p>

                {

                  selectedProblem.outputFormat

                }

              </p>

              <h2>

                Constraints

              </h2>

              <p>

                {

                  selectedProblem.constraints

                }

              </p>

            </div>

          </section>

          <section className="editor-panel">

            <div className="editor-header">

              <span>

                Java

              </span>

              <span className="editor-status">

                Ready

              </span>

            </div>

            <textarea

              className="code-editor"

              value={code}

              onChange={(event) =>
                setCode(event.target.value)

              }

              spellCheck="false"

            />

            <div className="editor-actions">

              <button

                className="run-btn"

                onClick={handleRun}

              >

                Run

              </button>

              <button

                className="submit-btn"

                onClick={handleSubmit}

                disabled={submitting}

              >

                {submitting

                  ? "Submitting..."

                  : "Submit"}

              </button>

            </div>

            <div className="output-panel">

              <p className="output-title">

                OUTPUT

              </p>

              <pre className="output-placeholder">

                {

                  output ||

                  "Run your code to see the result."

                }

              </pre>

            </div>

          </section>

        </main>

      )}

      {/* ==================================================
          *LOGIN MODAL
          *================================================== */}

      {showLogin && (

        <div className="modal-overlay">

          <div className="login-modal">

            <button

              className="close-btn"

              onClick={() =>
                setShowLogin(false)

              }

            >

              ×

            </button>

            <p className="eyebrow">

              WELCOME BACK

            </p>

            <h2>

              Login to INDIVEXA

            </h2>

            <form onSubmit={handleLogin}>

              <input

                type="email"

                placeholder="Email"

                value={email}

                onChange={(event) =>
                  setEmail(

                    event.target.value

                  )

                }

                required

              />

              <input

                type="password"

                placeholder="Password"

                value={password}

                onChange={(event) =>
                  setPassword(

                    event.target.value

                  )

                }

                required

              />

              {loginError && (

                <p className="login-error">

                  {loginError}

                </p>

              )}

              <button

                type="submit"

                className="login-submit"

              >

                Login →

              </button>

            </form>

          </div>

        </div>

      )}

    </div>

  );

}

export default App;