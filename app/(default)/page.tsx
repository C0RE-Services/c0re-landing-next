import Link from "next/link";

import AppIcon from "@/components/app-icon";
import HeroArt from "@/components/hero-art";
import Icon, { type IconName } from "@/components/icons";

type Feature = { icon: IconName; title: string; body: string };

const plan: Feature[] = [
  {
    icon: "trend",
    title: "Automatic progressive overload",
    body: "Your targets for weight, sets and reps change as you get stronger.",
  },
  {
    icon: "recovery",
    title: "Recovery-aware training",
    body: "See which muscle groups are fresh, and train the ones that are ready for another workout.",
  },
  {
    icon: "calendar",
    title: "A week that fits your schedule",
    body: "Pick how many days you train. Your schedule shows which muscles to train and where rest days fit.",
  },
];

const splits = ["Full Body", "Upper/Lower", "Push/Pull/Legs", "Fresh Muscle Groups"];

const logging: Feature[] = [
  {
    icon: "timer",
    title: "Rest timer",
    body: "A rest timer runs between sets, and a notification tells you when rest is over.",
  },
  {
    icon: "island",
    title: "Lock Screen and Dynamic Island",
    body: "A Live Activity keeps your current exercise and set count in view while your iPhone is locked.",
  },
  {
    icon: "airpods",
    title: "AirPods head gestures",
    body: "With compatible AirPods, log a set with a nod, a head shake or a head tilt.",
  },
  {
    icon: "voice",
    title: "Siri and Shortcuts",
    body: "Start a workout, log the current set, start the next set or end the workout without opening the app.",
  },
  {
    icon: "plates",
    title: "Plate calculator",
    body: "See which plates to load on the bar for the weight you are lifting.",
  },
  {
    icon: "list",
    title: "Every kind of set",
    body: "Warm-up sets, supersets, circuits, timed intervals and reps in reserve are all part of the log.",
  },
];

const tabs: Feature[] = [
  {
    icon: "dumbbell",
    title: "Workout",
    body: "Today's session, ready to start. Swap an exercise, add your own or build a workout from scratch.",
  },
  {
    icon: "body",
    title: "Body",
    body: "Muscle recovery, overall strength, benchmark lifts and body measurements.",
  },
  {
    icon: "target",
    title: "Targets",
    body: "Weekly set targets for each muscle group, so your training stays balanced.",
  },
  {
    icon: "log",
    title: "Log",
    body: "Your workout history, exercise history, streak, weekly goal and milestones.",
  },
];

const privacy: Feature[] = [
  {
    icon: "phone",
    title: "Stored on your iPhone",
    body: "Your workouts, plan and settings are saved on your device. There is no cloud workout sync.",
  },
  {
    icon: "lock",
    title: "No account required",
    body: "Train as a guest. The app has no advertising or tracking.",
  },
  {
    icon: "toggle",
    title: "Access is your choice",
    body: "Apple Health, motion and camera access are optional. The app works without them.",
  },
];

function FeatureIcon({ name }: { name: IconName }) {
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand/15 text-accent">
      <Icon name={name} />
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2 className="display mt-3 text-3xl sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {children ? (
        <p className="mt-4 text-lg leading-7 text-muted">{children}</p>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-40 left-[-10%] h-[28rem] w-[28rem] rounded-full bg-brand/20 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 md:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-28 lg:pt-24">
          <div>
            <p className="eyebrow text-accent">For iPhone · In TestFlight beta</p>
            <h1 className="display mt-4 text-[2.75rem] sm:text-6xl lg:text-7xl">
              Stronger starts with a plan.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80 sm:text-xl">
              c0re strength builds each workout from your goal, schedule,
              equipment and recovery. As you log your sets, it adjusts the
              weight, sets and reps for next time.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#features" className="btn btn-primary">
                See what it does
              </a>
              <a href="#beta" className="btn btn-secondary">
                About the beta
              </a>
            </div>

            <p className="mt-6 flex max-w-xl items-start gap-2.5 text-sm leading-6 text-muted">
              <span
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-warning"
                aria-hidden="true"
              />
              Beta testing is by invitation, and invitations aren't open yet.
            </p>
          </div>

          <HeroArt />
        </div>
      </section>

      {/* Plan */}
      <section id="features" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <SectionHeading eyebrow="Your plan" title="A plan that changes as you do">
            Answer a few questions about your goal, experience and equipment.
            c0re strength sets your starting targets and updates them from
            your workout log.
          </SectionHeading>

          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {plan.map((item) => (
              <li key={item.title} className="card p-6 sm:p-7">
                <FeatureIcon name={item.icon} />
                <h3 className="title mt-5 text-xl">{item.title}</h3>
                <p className="mt-2 leading-7 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>

          <div className="card mt-4 flex flex-col gap-5 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <h3 className="title text-xl">Choose your training split</h3>
              <p className="mt-2 leading-7 text-muted">
                Train to get stronger, build muscle or get lean, with the
                split that suits your week.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {splits.map((split) => (
                <li
                  key={split}
                  className="rounded-full bg-chip px-4 py-2 text-sm font-semibold"
                >
                  {split}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Logging */}
      <section className="border-t border-line bg-card/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <SectionHeading
            eyebrow="In the gym"
            title="Log a set without breaking your rhythm"
          >
            Logging takes a tap. Your hands are usually busy, so there are
            other ways to do it too.
          </SectionHeading>

          <ul className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {logging.map((item) => (
              <li key={item.title} className="flex gap-4">
                <FeatureIcon name={item.icon} />
                <div>
                  <h3 className="title text-lg">{item.title}</h3>
                  <p className="mt-1.5 leading-7 text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Library and custom workouts */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <SectionHeading
            eyebrow="Exercises"
            title="A full library, and room for your own routine"
          />

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <article className="card p-6 sm:p-8">
              <p className="numeral text-5xl text-accent sm:text-6xl">1,300+</p>
              <h3 className="title mt-4 text-xl">Exercises with instructions</h3>
              <p className="mt-2 leading-7 text-muted">
                Every exercise comes with step-by-step instructions in English,
                Spanish and Portuguese. You can also add your own exercises.
              </p>
              <div className="mt-6 flex items-start gap-4 border-t border-line pt-6">
                <FeatureIcon name="gym" />
                <div>
                  <h4 className="title text-lg">Gym profiles</h4>
                  <p className="mt-1.5 leading-7 text-muted">
                    Save the equipment and weights at each place you train.
                    Workouts only use what that gym has, including when you
                    have no equipment at all.
                  </p>
                </div>
              </div>
            </article>

            <article className="card p-6 sm:p-8">
              <FeatureIcon name="camera" />
              <h3 className="title mt-5 text-xl">Bring a routine you already follow</h3>
              <p className="mt-2 leading-7 text-muted">
                Build a workout three ways. The app reads exercise names, sets,
                reps and weight on your device.
              </p>
              <ol className="mt-6 space-y-2.5">
                {[
                  ["Search", "Pick exercises from the library."],
                  ["Describe", "Type or paste the routine however you have it."],
                  ["Import", "Use a photo or screenshot of a workout."],
                ].map(([label, text], index) => (
                  <li
                    key={label}
                    className="flex items-center gap-4 rounded-2xl bg-raised px-4 py-3.5"
                  >
                    <span className="numeral text-lg text-muted">{index + 1}</span>
                    <span>
                      <span className="font-semibold">{label}.</span>{" "}
                      <span className="text-muted">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="border-t border-line bg-card/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <SectionHeading eyebrow="In the app" title="Four tabs, one training record">
            Your progress is measured from what you log, so the numbers are
            your own.
          </SectionHeading>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tabs.map((tab) => (
              <li key={tab.title} className="card p-6">
                <span className="text-accent">
                  <Icon name={tab.icon} size={26} />
                </span>
                <h3 className="display mt-4 text-2xl">{tab.title}</h3>
                <p className="mt-2 leading-7 text-muted">{tab.body}</p>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-2xl leading-7 text-muted">
            You can import a workout history file, export your workout data,
            and share a finished workout as an image.
          </p>
        </div>
      </section>

      {/* Privacy */}
      <section id="privacy" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <SectionHeading
            eyebrow="Privacy"
            title="Your training log stays on your iPhone"
          >
            c0re strength works offline. We don't run a server that receives
            your workouts.
          </SectionHeading>

          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {privacy.map((item) => (
              <li key={item.title} className="card p-6 sm:p-7">
                <FeatureIcon name={item.icon} />
                <h3 className="title mt-5 text-xl">{item.title}</h3>
                <p className="mt-2 leading-7 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8">
            <Link
              href="/strength/privacy"
              className="font-semibold text-accent underline decoration-1 underline-offset-4 hover:text-white"
            >
              Read the privacy policy
            </Link>
          </p>
        </div>
      </section>

      {/* Beta */}
      <section id="beta" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card px-6 py-12 sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/30 blur-[100px]"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-[auto_1fr]">
              <AppIcon
                size={120}
                className="h-24 w-24 drop-shadow-[0_20px_36px_rgba(232,24,69,0.4)] sm:h-[7.5rem] sm:w-[7.5rem]"
              />
              <div className="max-w-2xl">
                <p className="eyebrow text-accent">TestFlight beta</p>
                <h2 className="display mt-3 text-3xl sm:text-4xl">
                  In testing on iPhone
                </h2>
                <p className="mt-4 text-lg leading-8 text-white/80">
                  c0re strength is being tested through TestFlight on iPhones
                  with iOS 18 or later. Testing is by invitation. Invitations
                  aren't open yet, and there is no public sign-up.
                </p>
                <p className="mt-4 leading-7 text-muted">
                  Already testing? Send feedback from TestFlight, or get help
                  on the support page.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/strength/support" className="btn btn-primary">
                    Get support
                  </Link>
                  <Link href="/strength/privacy" className="btn btn-secondary">
                    Privacy policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
