const steps = [
  { label: "Мастер", done: true },
  { label: "Услуга", done: true },
  { label: "Дата", current: true },
  { label: "Контакты" },
  { label: "Готово" },
];

export default function StepBar() {
  return (
    <div className="stepbar">
      <a className="stepbar__back" href="#top">← Назад</a>
      <ol className="steps">
        {steps.map((step, index) => (
          <li className="steps__group" key={step.label}>
            <span
              className={
                "steps__item" +
                (step.done ? " steps__item--done" : "") +
                (step.current ? " steps__item--current" : "")
              }
              aria-current={step.current ? "step" : undefined}
            >
              <span className="steps__num">{step.done ? "✓" : index + 1}</span>
              <span className="steps__label">{step.label}</span>
            </span>
            {index < steps.length - 1 && (
              <span className={"steps__line" + (step.done ? " steps__line--done" : "")} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
      <p className="stepbar__count">Шаг 3 из 5</p>
    </div>
  );
}
