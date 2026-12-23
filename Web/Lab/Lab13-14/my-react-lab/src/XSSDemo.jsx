import { useState } from 'react';

function XSSDemo() {
  const [userInput, setUserInput] = useState('');
  const maliciousInput =
    "<img src=x onerror=alert('XSS Demonstration')>";

  return (
    <div style={{ padding: '20px' }}>
      <h2>Cross-Site Scripting (XSS) Demonstration</h2>
      <p>Enter some text or HTML:</p>
      <input
        type="text"
        value={userInput}
        onChange={(event) => setUserInput(event.target.value)}
        placeholder="Enter your input"
      />
      <h3>1. Safe Rendering in React</h3>
      <div style={{ border: '1px solid green', padding: '10px' }}>
        {userInput}
      </div>
      <h3>2. Unsafe Rendering Example (code only)</h3>
      <p>Do not execute untrusted HTML in the browser.</p>
      <pre>{'<div dangerouslySetInnerHTML={{ __html: userInput }} />'}</pre>
      <h3>3. Malicious-looking input example</h3>
      <pre>{maliciousInput}</pre>
      <p>React displays userInput as text rather than interpreting it as HTML.</p>
    </div>
  );
}
export default XSSDemo;
