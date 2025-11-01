import React, { useState, useEffect } from "react";
import styles from "./Input.module.css";

export interface InputProps {
  type?: "text" | "password" | "number";
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  clearable?: boolean;
  className?: string;
}

export default function Input({
  type = "text",
  value = "",
  onChange,
  placeholder,
  clearable = false,
  className = "",
}: InputProps) {
  const [internalValue, setInternalValue] = useState(value);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalValue(e.target.value);
    if (onChange) {
      onChange(e);
    }
  };

  const handleClear = () => {
    setInternalValue("");
    if (onChange) {
      onChange({
        target: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const showButtons = internalValue.length >= 1;

  return (
    <div className={styles.inputWrapper}>
      <input
        type={type === "password" && showPassword ? "text" : type}
        value={internalValue ? internalValue : ""}
        onChange={handleChange}
        placeholder={placeholder ? placeholder : "Type text"}
        className={`${styles.input} ${className}`}
      />
      {type === "password" && showButtons && (
        <button
          type="button"
          onClick={togglePasswordVisibility}
          className={styles.toggleButton}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      )}
      {clearable && showButtons && (
        <button
          type="button"
          onClick={handleClear}
          className={styles.clearButton}
          aria-label="Clear input"
        >
          ✕
        </button>
      )}
    </div>
  );
}
