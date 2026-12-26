"use client";

import { useState } from "react";

const keys: string[] = [
  "7", "8", "9", "÷",
  "4", "5", "6", "×",
  "1", "2", "3", "-",
  "0", ".", "=", "+",
];

const operators: string[] = ["÷", "×", "-", "+", "="];

export default function Home() {
  const [display, setDisplay] = useState<string>("0");
  const [previous, setPrevious] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForNew, setWaitingForNew] = useState<boolean>(false);

  function inputDigit(digit: string) {
    if (waitingForNew) {
      setDisplay(digit);
      setWaitingForNew(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  }

  function inputDot() {
    if (waitingForNew) {
      setDisplay("0.");
      setWaitingForNew(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  }

  function compute(a: number, b: number, op: string): number {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "×") return a * b;
    if (op === "÷") return b === 0 ? NaN : a / b;
    return b;
  }

  function toText(value: number): string {
    return Number.isNaN(value) ? "Error" : String(value);
  }

  function chooseOperator(nextOperator: string) {
    if (display === "Error") return;

    if (previous !== null && operator !== null && !waitingForNew) {
      const result = compute(parseFloat(previous), parseFloat(display), operator);
      setDisplay(toText(result));
      setPrevious(String(result));
    } else {
      setPrevious(display);
    }

    setOperator(nextOperator);
    setWaitingForNew(true);
  }

  function equals() {
    if (previous === null || operator === null) return;

    const result = compute(parseFloat(previous), parseFloat(display), operator);
    setDisplay(toText(result));
    setPrevious(null);
    setOperator(null);
    setWaitingForNew(true);
  }

  function clearAll() {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setWaitingForNew(false);
  }

  function handleKey(key: string) {
    if (/\d/.test(key)) inputDigit(key);
    else if (key === ".") inputDot();
    else if (key === "=") equals();
    else chooseOperator(key);
  }

  return (
    <main className="calculator">
      <div className="display">{display}</div>
      <div className="keys">
        <button className="clear" onClick={clearAll}>C</button>
        {keys.map((key: string) => (
          <button
            key={key}
            className={operators.includes(key) ? "op" : ""}
            onClick={() => handleKey(key)}
          >
            {key}
          </button>
        ))}
      </div>
    </main>
  );
}