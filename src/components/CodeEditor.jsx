
import { useState } from "react";

const starterCode = {
  Java: `public class Solution {
    public static void main(String[] args) {
        // Write your solution here
    }
}`,
  Python: `class Solution:
    def solve(self):
        # Write your solution here
        pass`,
  "C++": `#include <iostream>
using namespace std;

int main() {
    // Write your solution here
    return 0;
}`,
  JavaScript: `function solve() {
    // Write your solution here
}

solve();`
};

function CodeEditor() {
  const [language, setLanguage] = useState("Java");

  const [codes, setCodes] = useState({ ...starterCode });

  const code = codes[language];

  function handleLanguageChange(event) {
    setLanguage(event.target.value);
  }

  function handleCodeChange(event) {
    setCodes((previous) => ({
      ...previous,
      [language]: event.target.value
    }));
  }

  const fileNames = {
    Java: "Solution.java",
    Python: "solution.py",
    "C++": "solution.cpp",
    JavaScript: "solution.js"
  };

  return (
    <div className="code-zone">
      <div className="code-topbar">
        <div className="file-info">
          <span className="file-icon">◇</span>
          {fileNames[language]}
        </div>

        <div className="editor-state">
          <span className="state-dot"></span>
          READY
        </div>
      </div>

      <div className="editor-language">
        <label htmlFor="language-select">Language: </label>

        <select
          id="language-select"
          value={language}
          onChange={handleLanguageChange}
        >
          <option value="Java">Java</option>
          <option value="Python">Python</option>
          <option value="C++">C++</option>
          <option value="JavaScript">JavaScript</option>
        </select>
      </div>

      <div className="editor-body">
        <div className="line-numbers">
          {code.split("\n").map((_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </div>

        <textarea
          value={code}
          onChange={handleCodeChange}
          spellCheck={false}
          className="code-editor"
          aria-label={`${language} code editor`}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap="off"
        />
      </div>

      <div className="editor-bottom">
        <div className="editor-info">
          <span>{language.toUpperCase()}</span>
          <span>UTF-8</span>
          <span>SPACES: 4</span>
        </div>

        <div className="editor-actions">
          <button className="run-btn" type="button">
            RUN
          </button>

          <button className="submit-btn" type="button">
            SUBMIT <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CodeEditor;
