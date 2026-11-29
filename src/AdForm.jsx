// The three text questions, written as a list
export const fields = [
  { id: "product", label: "What are you selling?", placeholder: "e.g. Homemade shea butter" },
  { id: "audience", label: "Who is it for?", placeholder: "e.g. Busy mums in Accra" },
  { id: "benefit", label: "Why should they buy it?", placeholder: "e.g. It keeps skin soft all day" },
];

// The tone choices for the dropdown
export const tones = ["Friendly", "Funny", "Professional", "Bold"];

export default function AdForm({ values, onChange, onSubmit, isBusy }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className="ad-form">
      {fields.map((field) => (
        <label key={field.id}>
          {field.label}
          <input
            type="text"
            value={values[field.id]}
            placeholder={field.placeholder}
            onChange={(event) => onChange(field.id, event.target.value)}
          />
        </label>
      ))}

      <label>
        Tone
        <select
          value={values.tone}
          onChange={(event) => onChange("tone", event.target.value)}
        >
          {tones.map((tone) => (
            <option key={tone} value={tone}>
              {tone}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" disabled={isBusy}>
        {isBusy ? "Writing..." : "Write my ad"}
      </button>
    </form>
  );
}