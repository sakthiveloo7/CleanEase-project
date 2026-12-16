// One form row: a label, an input (or textarea) and an error message.
// "htmlFor" and "id" connect the label to the input, so a click on the label focuses it
// and screen readers read it.
export default function Field({ label, name, error, as: Tag = 'input', ...props }) {
  const errorId = `${name}-error`;
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Tag
        id={name}
        name={name}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <small id={errorId} className="error" role="alert">
          {error}
        </small>
      )}
    </div>
  );
}
