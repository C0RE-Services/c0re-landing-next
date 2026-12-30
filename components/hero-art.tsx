import AppIcon from "./app-icon";
import Icon from "./icons";

const sets = [
  { reps: 8, weight: 135, done: true },
  { reps: 8, weight: 135, done: true },
  { reps: 8, weight: 140, done: false },
];

const recovery = [
  { muscle: "Chest", percent: 38 },
  { muscle: "Back", percent: 100 },
  { muscle: "Quadriceps", percent: 74 },
];

/**
 * A drawing in the app's colors and type. It shows the ideas on the page:
 * a logged exercise, the rest timer and muscle recovery. It is not a screenshot.
 */
export default function HeroArt() {
  return (
    <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/40 blur-[90px]"
        aria-hidden="true"
      />

      <div className="relative" aria-hidden="true">
        <div className="flex justify-center lg:justify-start lg:pl-6">
          <AppIcon
            size={132}
            className="h-28 w-28 drop-shadow-[0_24px_40px_rgba(232,24,69,0.45)] sm:h-[8.25rem] sm:w-[8.25rem]"
          />
        </div>

        <div className="card relative mt-8 p-5 shadow-2xl shadow-black/40 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="eyebrow text-muted">Focus lift for today</p>
              <p className="title mt-1.5 truncate text-xl">
                Barbell Bench Press
              </p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand/20 text-accent">
              <Icon name="dumbbell" size={20} />
            </span>
          </div>

          <ul className="mt-5 space-y-2">
            {sets.map((set, index) => (
              <li
                key={index}
                className="flex items-center gap-3 rounded-2xl bg-raised px-4 py-3"
              >
                <span className="numeral w-5 text-sm text-muted">
                  {index + 1}
                </span>
                <span className="numeral text-lg">{set.reps}</span>
                <span className="text-sm text-muted">reps</span>
                <span className="numeral ml-2 text-lg">{set.weight}</span>
                <span className="text-sm text-muted">lb</span>
                <span
                  className={`ml-auto grid h-7 w-7 place-items-center rounded-full ${
                    set.done
                      ? "bg-success text-black"
                      : "border border-white/20 text-transparent"
                  }`}
                >
                  <Icon name="check" size={15} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3 grid gap-3 min-[30rem]:grid-cols-[auto_1fr]">
          <div className="card flex items-center gap-4 p-4 sm:p-5">
            <svg viewBox="0 0 64 64" className="h-14 w-14 -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke="rgb(255 255 255 / 0.1)"
                strokeWidth="6"
              />
              <circle
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke="#e81845"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="169.6"
                strokeDashoffset="59"
              />
            </svg>
            <div>
              <p className="eyebrow text-muted">Rest</p>
              <p className="numeral text-2xl leading-7">1:05</p>
            </div>
          </div>

          <div className="card min-w-0 p-4 sm:p-5">
            <p className="eyebrow text-muted">Muscle recovery</p>
            <ul className="mt-2.5 space-y-2">
              {recovery.map((row) => (
                <li key={row.muscle} className="flex items-center gap-2.5">
                  <span className="w-[5.25rem] shrink-0 truncate text-xs text-white/85">
                    {row.muscle}
                  </span>
                  <span className="h-1.5 grow overflow-hidden rounded-full bg-white/10">
                    <span
                      className={`block h-full rounded-full ${
                        row.percent === 100 ? "bg-success" : "bg-brand"
                      }`}
                      style={{ width: `${row.percent}%` }}
                    />
                  </span>
                  <span className="numeral w-9 text-right text-xs text-muted">
                    {row.percent}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center text-xs text-muted lg:text-left">
        Illustration of a workout in c0re strength.
      </figcaption>
    </figure>
  );
}
