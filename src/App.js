import logo from './logo.svg';
import React, { useState } from 'react';
import './App.css';

function App() {
  const [selectedProblem, setSelectedProblem] = useState('');
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [output, setOutput] = useState(null);
  const [error, setError] = useState('');

  const examples = [
    { s: "eceba", k: 2 },
    { s: "abcadcacacaca", k: 3 },
    { s: "aa", k: 1 }
  ]

  // TODO: Implement this function
  const longestSubstringWithKDistinct = (s, k) => {
    // Your sliding window algorithm here
    // should be a longest substring, so make a variable longest, and we also want unique/distinct characters,
    // so we can use set for this
    // eceba - 
    // i = e , j = e // unique so dC = e
    // i = e , j = c // unique so dC = ec

    let longest = 0;
    for (let i = 0; i < s.length; i++) {
      let distinctChars = new Set();
      for (let j = i; j < s.length; j++) {
        distinctChars.add(s[j]);
        if (distinctChars.size > k) break;
        const subStringLength = j - i + 1;
        if (subStringLength > longest) longest = subStringLength;
      }
    }

    return longest;
  };

  const handleExecute = () => {

    setError('');
    const kDistinctOutput = longestSubstringWithKDistinct(input1, parseInt(input2));
    setOutput(kDistinctOutput);

    // Add your logic to call appropriate function based on selectedProblem
  };

  const loadExample = (exampleData) => {
    // Load example data into inputs
    setInput1(exampleData.s);
    setInput2(exampleData.k);
    setOutput('');
  };

  return (
    <div className="App">
      {/* Build your UI here matching the provided design */}
      <label class="select-problem">
        Select Problem
      </label>
      <select value={selectedProblem} className="dropdown">
        <option value="longest-substring-k-distinct">
          1. Longest Substring with K Distinct Characters
        </option>
      </select>
      <div className="problem-info">
        <h3>Longest Substring with K Distinct Characters</h3>
        <p>
          Find the length of the longest substring in a given string that contains at most K distinct characters.
        </p>
        <div className="examples">
          <label>Examples:</label>
          {
            examples.map((example, index) => (
              <button key={index} onClick={() => loadExample(example)}>
                Example {index + 1}
              </button>
            ))}
        </div>

      </div>

      <label className="input-label-1">String (s)</label>
      <input
        type="text"
        value={input1}
        onChange={(e) => setInput1(e.target.value)}
        placeholder="Enter string s"
      />
      <label className="input-label-2">K (distinct characters)</label>
      <input
        type="number"
        value={input2}
        onChange={(e) => setInput2(e.target.value)}
        placeholder="Enter value of K"
      />

      {/* Execute Button */}
      <button className="execute" onClick={handleExecute}>Execute</button>
      <div className="output-section">
        <label>Output:</label>
        {output || 0}
      </div>
    </div>
  );
}

export default App;
