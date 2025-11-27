import React, { useState } from "react";
import "./App.css";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{};:,.<>?";

function App() {
  const [length, setLength] = useState(12);
  const [useLower, setUseLower] = useState(true);
  const [useUpper, setUseUpper] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const generatePassword = () => {
    let alphabet = "";
    if (useLower) alphabet += LOWERCASE;
    if (useUpper) alphabet += UPPERCASE;
    if (useNumbers) alphabet += NUMBERS;
    if (useSymbols) alphabet += SYMBOLS;

    if (!alphabet) {
      setError("Выберите хотя бы один пункт");
      setPassword("");
      return;
    }

    setError("");
    let result = "";
    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * alphabet.length);
      result += alphabet[index];
    }

    setPassword(result);
  };

  const copyPassword = () => {
    if (!password) return;
    navigator.clipboard.writeText(password).catch(() => {});
    alert("Пароль скопирован в буфер обмена");
  };

  return (
    <div className="pg-container">
      <h1 className="pg-title">Генератор паролей</h1>

      <div className="pg-block">
        <label className="pg-label">
          Длина пароля: <span>{length}</span>
        </label>
        <input
          type="range"
          min="4"
          max="32"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />
      </div>

      <div className="pg-block pg-options">
        <label>
          <input
            type="checkbox"
            checked={useLower}
            onChange={(e) => setUseLower(e.target.checked)}
          />
          Строчные буквы
        </label>

        <label>
          <input
            type="checkbox"
            checked={useUpper}
            onChange={(e) => setUseUpper(e.target.checked)}
          />
          Прописные буквы
        </label>

        <label>
          <input
            type="checkbox"
            checked={useNumbers}
            onChange={(e) => setUseNumbers(e.target.checked)}
          />
          Цифры
        </label>

        <label>
          <input
            type="checkbox"
            checked={useSymbols}
            onChange={(e) => setUseSymbols(e.target.checked)}
          />
          Спецсимволы
        </label>
      </div>

      <button className="pg-button" onClick={generatePassword}>
        Сгенерировать
      </button>

      {error && <div className="pg-error">{error}</div>}

      <div className="pg-result">
        <input
          type="text"
          readOnly
          value={password}
          placeholder="Пароль ещё не сгенерирован"
        />
        <button onClick={copyPassword} disabled={!password}>
          Копировать
        </button>
      </div>
    </div>
  );
}

export default App;
