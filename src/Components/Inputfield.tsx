import React, { useState } from "react";

export interface InputFieldProps {
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  showClear?: boolean;
}

const sizeClasses = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-2 text-base",
  lg: "px-4 py-3 text-lg",
};

const variantClasses = {
  filled: "bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500",
  outlined: "border border-gray-300 dark:border-gray-600 focus:border-blue-500",
  ghost: "bg-transparent border-b border-gray-300 dark:border-gray-600 focus:border-blue-500",
};

export const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  value,
  onChange,
  variant = "outlined",
  size = "md",
  type = "text",
  showClear = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className="flex flex-col gap-1 w-full">
      {/* Label */}
      {label && (
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}

      {/* Input wrapper */}
      <div className="relative flex items-center">
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          aria-invalid={invalid}
          className={`
            w-full rounded-md focus:ring-2 focus:ring-blue-500
            ${sizeClasses[size]} ${variantClasses[variant]}
            ${disabled ? "bg-gray-200 dark:bg-gray-800 cursor-not-allowed" : ""}
            ${invalid ? "border-red-500 focus:ring-red-500" : ""}
            ${loading ? "pr-10" : ""}
          `}
        />

        {/* Password toggle */}
        {type === "password" && !loading && (
          <button
            type="button"
            className="absolute right-2 text-xs text-gray-500 dark:text-gray-400"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}

        {/* Clear button */}
        {showClear && value && !disabled && !loading && (
          <button
            type="button"
            className="absolutebtn right-2 text-gray-500 dark:text-gray-400 text-sm"
            onClick={() => onChange?.({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>)}
          >
            ✕
          </button>
        )}

        {/* Loading spinner */}
        {loading && (
          <div className="absolute right-2">
            <svg
              className="animate-spin h-5 w-5 text-gray-500 dark:text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
          </div>
        )}
      </div>

      {/* Helper or error text */}
      {helperText && !invalid && (
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {helperText}
        </span>
      )}
      {invalid && errorMessage && (
        <span className="text-xs text-red-500">{errorMessage}</span>
      )}
    </div>
  );
};
