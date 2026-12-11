import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { forwardRef, useId } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./Fields.module.css";

interface WrapperProps {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
  htmlFor?: string;
}

function FieldWrapper({ label, error, hint, required, className, children, htmlFor }: WrapperProps) {
  return (
    <div className={cn(styles.field, className)}>
      {label ? (
        <label htmlFor={htmlFor} className={styles.label}>
          {label} {required ? <span className={styles.required} aria-hidden>*</span> : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <span className={styles.error} role="alert">
          <AlertCircle size={11} /> {error}
        </span>
      ) : hint ? (
        <span className={styles.hint}>{hint}</span>
      ) : null}
    </div>
  );
}

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  className?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, hint, className, id, required, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? props.name ?? generatedId;
  return (
    <FieldWrapper label={label} error={error} hint={hint} required={required} className={className} htmlFor={inputId}>
      <input
        ref={ref}
        id={inputId}
        className={cn(styles.input, error && styles.inputError)}
        aria-invalid={error ? true : undefined}
        {...props}
      />
    </FieldWrapper>
  );
});

export interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  className?: string;
}

export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(function TextareaField(
  { label, error, hint, className, id, required, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? props.name ?? generatedId;
  return (
    <FieldWrapper label={label} error={error} hint={hint} required={required} className={className} htmlFor={inputId}>
      <textarea
        ref={ref}
        id={inputId}
        className={cn(styles.input, styles.textarea, error && styles.inputError)}
        aria-invalid={error ? true : undefined}
        {...props}
      />
    </FieldWrapper>
  );
});

export interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  className?: string;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(function SelectField(
  { label, error, hint, className, id, options, placeholder, required, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? props.name ?? generatedId;
  return (
    <FieldWrapper label={label} error={error} hint={hint} required={required} className={className} htmlFor={inputId}>
      <div className={styles.selectWrap}>
        <select
          ref={ref}
          id={inputId}
          className={cn(styles.input, styles.select, error && styles.inputError)}
          aria-invalid={error ? true : undefined}
          {...props}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>
    </FieldWrapper>
  );
});

export function CheckField({
  label,
  error,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode; error?: string; className?: string }) {
  return (
    <div className={cn(styles.checkField, className)}>
      <label className={styles.checkLabel}>
        <input type="checkbox" className={styles.checkInput} {...props} />
        <span className={styles.checkBox} aria-hidden>
          <svg viewBox="0 0 10 8" width="9" height="7"><path d="M1 4l2.5 2.5L9 1" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        </span>
        <span className={styles.checkText}>{label}</span>
      </label>
      {error ? <span className={styles.error} role="alert"><AlertCircle size={11} /> {error}</span> : null}
    </div>
  );
}
