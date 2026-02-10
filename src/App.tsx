import { useState } from "react";
import ToggleSwitch from "./components/ToggleSwitch";
import ProductItem from "./components/productItem";
import UseEffectHook from "./components/UseEffectHook";
import { usePrevious, useDebounce, useLocalStorage } from "./components/customHooks";
import UseRefExample from "./components/useRefExample";
import UseCallbackExample from "./components/useCallBackExample";
import UseMemoExample from "./components/useMemoExample";
import "./App.css";

export default function App() {
  const [isDark, setIsDark] = useState(false);

  const products = [
    { id: 1, name: "Laptop", price: 55000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1500 },
  ];

  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  const [text, setText] = useState("");
  const debouncedText = useDebounce(text, 800);

  const [name, setName] = useLocalStorage("username", "");

  return (
    <div className={`app ${isDark ? "dark" : "light"}`}>
      <h1 className="title">React Hooks Grid</h1>

      <div className="grid">
        <div className="card">
          <h3>useMemo</h3>
          <UseMemoExample />
        </div>

        <div className="card">
          <h3>useCallback</h3>
          <UseCallbackExample />
        </div>

        <div className="card">
          <h3>useRef</h3>
          <UseRefExample />
        </div>

        <div className="card">
          <h3>useLocalStorage</h3>
          <label htmlFor="chLocal">Enter Name</label>
          <input
            id="chLocal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
          />
          <h4>{name}</h4>
        </div>

        <div className="card">
          <h3>useDebounce</h3>
          <label htmlFor="customHook">Type Something</label>
          <input
            id="customHook"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="input"
          />
          <h4>Debounced: {debouncedText}</h4>
        </div>

        <div className="card">
          <h3>usePrevious</h3>
          <h4>Current: {count}</h4>
          <h4>Previous: {prevCount}</h4>
          <button className="btn" onClick={() => setCount(count + 1)}>
            Increase
          </button>
        </div>

        <div className="card">
          <h3>Products</h3>
          {products.map((p) => (
            <ProductItem key={p.id} name={p.name} price={p.price} />
          ))}
        </div>

        <div className="card">
          <h3>useEffect</h3>
          <UseEffectHook />
        </div>

        <div className="card">
          <h3>Dark Mode</h3>
          <h4>{isDark ? "Dark Mode 🌙" : "Light Mode ☀️"}</h4>
          <ToggleSwitch isOn={isDark} onToggle={() => setIsDark(!isDark)} />
          <br />
          <button className="btn" onClick={() => setIsDark(!isDark)}>
            Toggle Theme
          </button>
        </div>
      </div>
    </div>
  );
}
