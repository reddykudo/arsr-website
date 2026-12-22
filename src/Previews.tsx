import type { ReactNode } from "react";

export function Preview({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={"preview " + className}>
      {children}
      <figcaption>{label} · Demo data</figcaption>
    </figure>
  );
}

export function Identity({ small = false }: { small?: boolean }) {
  return (
    <div className="identity">
      <img src="/portrait.svg" width="72" height="72" alt="" loading={small ? "lazy" : "eager"} />
      <strong>Ananya Rao</strong>
      <span>Science educator</span>
      {!small && <p>I explain the science behind everyday things.</p>}
    </div>
  );
}

export function Items() {
  return (
    <div className="items">
      <div>
        <svg viewBox="0 0 48 44" aria-hidden="true">
          <ellipse cx="23" cy="35" rx="20" ry="5" fill="#d7ded3" />
          <path d="M36 19q13-4 0 9" fill="none" stroke="#ae663a" strokeWidth="3" />
          <path d="M8 16h29q0 20-14 20T8 16" fill="#e69a58" />
          <ellipse cx="22.5" cy="16" rx="14.5" ry="4" fill="#ffe0b5" />
          <ellipse cx="22.5" cy="17" rx="12" ry="2.6" fill="#984923" />
          <path d="M18 10q-3-3 0-7m7 6q2-3 0-7" stroke="#86674c" strokeLinecap="round" fill="none" />
        </svg>
        Tea <b>₹50</b>
      </div>
      <div className="selected">
        <svg viewBox="0 0 48 44" aria-hidden="true">
          <ellipse cx="24" cy="36" rx="21" ry="4" fill="#adcfbc" />
          <path d="M34 15q16-1 2 11h-4" fill="none" stroke="#23674c" strokeWidth="4" />
          <path d="M8 12h28l-2 15q-1 9-12 9T10 27Z" fill="#37826b" />
          <ellipse cx="22" cy="12" rx="14" ry="6" fill="#fff2cf" />
          <ellipse cx="22" cy="13" rx="12" ry="4.5" fill="#93461c" />
          <path d="M22 16q-11-6 0-4 11-2 0 4" fill="#ffe4b7" />
        </svg>
        Coffee <b>₹100</b>
      </div>
      <div>
        <svg viewBox="0 0 48 44" aria-hidden="true">
          <ellipse cx="24" cy="28" rx="23" ry="12" fill="#dce7d6" />
          <path fill="#6ea277" d="M3 28Q24 11 45 23Q28 41 3 28" />
          <path fill="#db862c" d="M5 23Q3 16 9 14l29-5q10 0 6 13L13 31Z" />
          <path fill="#ffbf50" d="M8 14 38 9q8 0 7 10L15 26Z" />
          <ellipse
            fill="#995124"
            stroke="#ffd77e"
            strokeWidth="3"
            cx="10"
            cy="22"
            rx="5"
            ry="8"
            transform="rotate(-18 10 22)"
          />
        </svg>
        Dosa <b>₹150</b>
      </div>
    </div>
  );
}

export function Profile() {
  return (
    <div className="sheet profile">
      <Identity />
      <div className="choice">
        <b>Choose an appreciation</b>
        <Items />
        <span className="sample-action">Appreciate ₹100</span>
      </div>
    </div>
  );
}

export function Message() {
  return (
    <div className="message">
      <b>Personal message</b> <small>Optional</small>
      <blockquote>“Your lesson on moon phases finally made it click. Thank you!”</blockquote>
      <span>Share with Ananya</span>
    </div>
  );
}

export function Summary() {
  return (
    <dl className="summary">
      <div>
        <dt>Appreciation · Coffee</dt>
        <dd>₹100.00</dd>
      </div>
      <div>
        <dt>Estimated gateway fee</dt>
        <dd>₹2.05</dd>
      </div>
      <div>
        <dt>Estimated tax</dt>
        <dd>₹0.37</dd>
      </div>
      <div>
        <dt>Total payable</dt>
        <dd>₹102.42</dd>
      </div>
    </dl>
  );
}

export function Receipt() {
  return (
    <div className="receipt">
      <span aria-hidden="true">✓</span>
      <b>Appreciation sent</b>
      <p>₹102.42 paid</p>
      <small>Reference · DEMO</small>
    </div>
  );
}

export function Dashboard() {
  return (
    <div className="sheet dashboard">
      <div className="bar">
        <b>Overview</b>
        <span>Private dashboard</span>
      </div>
      <p>Net earnings this month</p>
      <strong>₹1,240.00</strong>
      <div className="bar">
        <b>Recent appreciations</b>
      </div>
      {["Coffee", "Tea", "Dosa"].map((name, index) => (
        <div className="entry" key={name}>
          <b>{name}</b>
          <span>Successful</span>
          <b>₹{[100, 50, 150][index]}</b>
        </div>
      ))}
    </div>
  );
}
