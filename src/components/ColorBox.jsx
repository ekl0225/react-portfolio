import { useState } from "react";
import styles from "./ColorBox.module.css";

function ColorBox({ hex, name }) {
  const [copied, setCopied] = useState(false);

  const handleClick = () => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className={styles.ColorItem}>
      <div
        className={styles.ColorBox}
        style={{ backgroundColor: hex }}
        onClick={handleClick}
      >
        <span className={styles.CopyLabel}>{copied ? "Copied!" : "Copy"}</span>
      </div>
      <p>{hex}</p>
      <p>{name}</p>
    </div>
  );
}

export default ColorBox;
