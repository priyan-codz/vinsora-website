import {
  FIELD_ERROR_CLASSES,
  FIELD_LABEL_CLASSES,
  getErrorId,
  getFieldClasses,
} from "@/components/contact/field-styles";

type TextFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  isRequired?: boolean;
  isMultiline?: boolean;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
};

export function TextField({
  id,
  label,
  placeholder,
  value,
  error,
  isRequired = false,
  isMultiline = false,
  type = "text",
  autoComplete,
  onChange,
  onBlur,
}: TextFieldProps) {
  const errorId = getErrorId(id);
  const sharedProps = {
    id,
    name: id,
    placeholder,
    value,
    required: isRequired,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onBlur,
  };
  const fieldClasses = getFieldClasses(error ? "error" : "default");

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={FIELD_LABEL_CLASSES}>
        {isRequired ? `${label} *` : label}
      </label>
      {isMultiline ? (
        <textarea
          {...sharedProps}
          onChange={(event) => onChange(event.target.value)}
          className={`${fieldClasses} h-35 resize-none py-3.5`}
        />
      ) : (
        <input
          {...sharedProps}
          type={type}
          autoComplete={autoComplete}
          onChange={(event) => onChange(event.target.value)}
          className={`${fieldClasses} h-13`}
        />
      )}
      {error && (
        <p id={errorId} className={FIELD_ERROR_CLASSES}>
          {error}
        </p>
      )}
    </div>
  );
}
