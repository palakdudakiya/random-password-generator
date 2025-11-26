import React, { useState, useCallback } from "react";

const PasswordGenerator = () => {
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const generatePassword = useCallback(() => {
    let charset = "";
    let generatedPassword = "";

    if (includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz";
    if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeNumbers) charset += "0123456789";
    if (includeSymbols) charset += "!@#$%^&*()_+-=/<>?{}[]";

    if (!charset) {
      setPassword("");
      setMessage("⚠️ Please select at least one character type!");
      return;
    }

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      generatedPassword += charset[randomIndex];
    }

    setPassword(generatedPassword);
    setMessage(`🎉 Your password of length ${length} has been generated!`);
  }, [length, includeNumbers, includeSymbols, includeUppercase, includeLowercase]);

  const copyPassword = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setMessage("✅ Password copied to clipboard!");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #8ea4b8ff, #9ecbceff)",
        padding: "20px"
      }}
    >
      <div
        style={{
          width: "450px",
          padding: "30px",
          background: "white",
          borderRadius: "15px",
          boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
          textAlign: "center",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        }}
      >
        <h1 style={{ marginBottom: "20px", color: "#333" }}>
         Random Password Generator
        </h1>

        <div style={{ display: "flex", marginBottom: "15px" }}>
          <input
            type="text"
            value={password}
            readOnly
            style={{
              flex: 1,
              padding: "12px",
              fontSize: "18px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              textAlign: "center"
            }}
          />
          <button
            onClick={copyPassword}
            style={{
              marginLeft: "10px",
              padding: "12px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              background: "#4caf50",
              color: "white",
              border: "none",
              fontWeight: "bold"
            }}
          >
            Copy
          </button>
        </div>

        {message && (
          <div
            style={{
              marginBottom: "15px",
              padding: "10px",
              background: "#e0f7fa",
              color: "#006064",
              borderRadius: "8px",
              fontWeight: "500",
              transition: "0.3s"
            }}
          >
            {message}
          </div>
        )}

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Password Length: {length}</label>
          <input
            type="range"
            min="4"
            max="20"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            style={{
              width: "100%",
              marginTop: "10px",
              accentColor: "#6200EE"
            }}
          />
        </div>

        <div style={{ textAlign: "left", marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={() => setIncludeLowercase(!includeLowercase)}
              style={{ marginRight: "8px" }}
            />
            Lowercase Letters
          </label>

          <label style={{ display: "block", marginBottom: "5px" }}>
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={() => setIncludeUppercase(!includeUppercase)}
              style={{ marginRight: "8px" }}
            />
            Uppercase Letters
          </label>

          <label style={{ display: "block", marginBottom: "5px" }}>
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers(!includeNumbers)}
              style={{ marginRight: "8px" }}
            />
            Numbers
          </label>

          <label style={{ display: "block", marginBottom: "5px" }}>
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={() => setIncludeSymbols(!includeSymbols)}
              style={{ marginRight: "8px" }}
            />
            Symbols
          </label>
        </div>

        <button
          onClick={generatePassword}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            background: "#6200EE",
            color: "white",
            fontWeight: "bold",
            transition: "0.3s"
          }}
          onMouseOver={(e) => (e.target.style.background = "#3700B3")}
          onMouseOut={(e) => (e.target.style.background = "#6200EE")}
        >
          Generate Password
        </button>
      </div>
    </div>
  );
};

export default PasswordGenerator;
