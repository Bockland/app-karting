import Form from 'react-bootstrap/Form';

export const FormField = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  options,
  as,
  rows,
  size,
  className = '',
  ...props
}) => {
  const isSelect = type === 'select' || options;

  return (
    <Form.Group className={`mb-3 ${className}`}>
      {label && <Form.Label>{label}</Form.Label>}
      {isSelect ? (
        <Form.Select
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          size={size}
          {...props}
        >
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Form.Select>
      ) : (
        <Form.Control
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          as={as}
          rows={rows}
          size={size}
          {...props}
        />
      )}
    </Form.Group>
  );
};
