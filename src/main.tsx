/// <reference types="vite/client" />
import { renderToStaticMarkup } from "react-dom/server";
import { Dashboard, Identity, Items, Message, Preview, Profile, Receipt, Summary } from "./Previews";

import { Contact, policies, Policy } from "./Policies";

export const pages = policies;

const links = [
  ["about", "About"],
  ["how-it-works", "How it works"],
  ["contributors", "For contributors"],
  ["appreciators", "For appreciators"],
  ["faq", "FAQs"],
];

function Brand() {
  return (
    <a className="brand" href="/" aria-label="ARSR home">
      <img src="/mark.svg" width="36" height="33" alt="" />
      ARSR
    </a>
  );
}

function Navigation() {
  return (
    <nav>
      {links.map(([id, label]) => (
        <a key={id} href={"/#" + id}>
          {label}
        </a>
      ))}
    </nav>
  );
}

function Header() {
  return (
    <header id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap">
        <Brand />
        <Navigation />
        <details className="menu">
          <summary>Menu</summary>
          <Navigation />
        </details>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="wrap split hero">
      <div>
        <p className="label">An appreciation platform for India</p>
        <h1>
          Appreciation
          <br />
          made <em>simple.</em>
        </h1>
        <p className="lead">
          Thank someone whose work matters to you. With ARSR, you can send a voluntary payment and a personal
          note through their contributor page.
        </p>
        <div className="actions">
          <a className="button" href="#how-it-works">
            See how it works <span aria-hidden="true">↓</span>
          </a>
          <a className="text-link" href="#contributors">
            For contributors <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <Preview label="Profile preview" className="landscape">
        <Profile />
      </Preview>
    </section>
  );
}

const steps = [
  ["Open a page", "Follow the contributor’s shared link and check their name and profile."],
  ["Choose an item", "Pick one of the available ways to say thanks. Each item represents an amount."],
  ["Add a note", "Include your name or a personal message if you like. You choose what to share."],
  ["Review and pay", "Check the total, including charges, then complete payment through the gateway."],
];

function Overview() {
  return (
    <>
      <section id="about" className="tint">
        <div className="wrap block intro">
          <p className="label">Why ARSR exists</p>
          <h2>
            Good work deserves <em>appreciation.</em>
          </h2>
          <p>
            Think of the teacher who made a difficult subject click, the developer whose tool saved you hours,
            or the artist whose work stayed with you. ARSR gives you a way to thank that person beyond words.
          </p>
        </div>
      </section>
      <section id="how-it-works" className="wrap block">
        <p className="label">How it works</p>
        <h2>From a shared link to a thank you.</h2>
        <ol className="steps">
          {steps.map(([title, copy], index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Audiences() {
  return (
    <>
      <section className="wrap block split lined" id="contributors">
        <div>
          <p className="label">For contributors</p>
          <h2>
            Your work. Your own <em>appreciation page.</em>
          </h2>
          <p>
            Give people a place to thank you. Add a photo, a short biography and links to your work. Your page
            shows the appreciation options people can choose from.
          </p>
          <p>
            Review successful transactions, commission and earnings in your private dashboard. Settlement
            tracking and self-service management of approved bank accounts are planned.
          </p>
          <h3>Becoming a contributor</h3>
          <p>
            ARSR handles onboarding and reviews each profile. Bank details need separate verification and
            approval before you can receive payments.
          </p>
        </div>
        <Preview label="Dashboard preview" className="mint">
          <Dashboard />
        </Preview>
      </section>
      <section className="wrap block split lined reverse" id="appreciators">
        <div>
          <p className="label">For appreciators</p>
          <h2>
            A small appreciation can <em>mean a lot.</em>
          </h2>
          <p>
            No account needed. Select an item, check what you’ll pay and decide whether to share your name,
            phone number or a note. You can stay anonymous to the contributor.
          </p>
          <p>
            After a successful payment, your order page shows a receipt. You can reopen it later to check the
            payment status.
          </p>
          <p>
            Appreciation is voluntary. An item represents a gesture of thanks and carries no promise of goods,
            services or exclusive content.
          </p>
        </div>
        <Preview label="Mobile preview" className="sand">
          <div className="sheet phone">
            <Identity small />
            <Message />
          </div>
        </Preview>
      </section>
      <section className="deep">
        <div className="wrap block split">
          <div>
            <p className="label">Share your link</p>
            <h2>A personal page for every contributor.</h2>
            <p>
              One link works on a phone or a desktop. Add it to your social bio, website, educational blog,
              video description or professional profile. Share it in communities that allow it.
            </p>
            <code>contributor.arsr.shop/yourusername</code>
          </div>
          <Preview label="Desktop and mobile" className="devices">
            <Profile />
            <div className="sheet mini">
              <Identity small />
              <span className="sample-action">Appreciate ₹100</span>
            </div>
          </Preview>
        </div>
      </section>
      <section className="wrap block intro">
        <p className="label">Who can use ARSR?</p>
        <h2>Every kind of contribution counts.</h2>
        <p>
          Anyone can express appreciation. Contributors come from many backgrounds, including independent
          professionals and people who share knowledge in communities. ARSR reviews contributor applications
          individually.
        </p>
        <ul className="roles">
          {[
            "Educators",
            "Developers",
            "Researchers",
            "Writers",
            "Artists",
            "Science communicators",
            "Sports professionals",
          ].map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Transparency() {
  return (
    <>
      <section className="tint">
        <div className="wrap block split">
          <div>
            <p className="label">Payments</p>
            <h2>See what you’ll pay.</h2>
            <p>
              Before you confirm, you’ll see the appreciation amount, estimated processing fee, applicable tax
              and total payable. The example uses sample amounts. Check your own total at checkout.
            </p>
            <p>
              Contributors can see the platform commission and their net earnings. ARSR settles earnings to
              approved bank accounts through a separate settlement process. A successful payment confirms the
              appreciation, not a bank transfer.
            </p>
          </div>
          <Preview label="Example payment">
            <div className="sheet">
              <h3>Payment summary</h3>
              <Summary />
            </div>
          </Preview>
        </div>
      </section>
      <section className="wrap block split">
        <div>
          <p className="label">Privacy and security</p>
          <h2>
            Your appreciation.
            <br />
            <em>Your privacy.</em>
          </h2>
        </div>
        <div>
          <h3>You decide what to share</h3>
          <p>
            Leave sharing off to hide your details and message from the contributor. ARSR and the payment
            provider may still process information needed for the payment.
          </p>
          <h3>Separate choices for confirmation</h3>
          <p>
            Your phone number is optional unless you request a WhatsApp confirmation. That choice is separate
            from sharing with the contributor.
          </p>
          <h3>Private payment details</h3>
          <p>
            The payment gateway handles your payment method. ARSR reviews contributor bank accounts during
            onboarding and keeps bank details off public profiles.
          </p>
        </div>
      </section>
    </>
  );
}

function Journey() {
  const screens = [<Identity small />, <Items />, <Message />, <Summary />, <Receipt />];
  const titles = ["Profile", "Appreciation", "Message", "Checkout", "Receipt"];
  return (
    <section className="wrap block lined">
      <p className="label">Product tour</p>
      <h2>One appreciation, from start to finish.</h2>
      <p>Read-only example with a fictional contributor and sample amounts.</p>
      <ol className="journey">
        {screens.map((screen, index) => (
          <li key={titles[index]}>
            <h3>
              {index + 1}. {titles[index]}
            </h3>
            <div>{screen}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const questions: [string, React.ReactNode][] = [
  [
    "What is ARSR?",
    "ARSR is an appreciation platform for India. It lets you express gratitude for someone’s work with a voluntary financial contribution.",
  ],
  [
    "Who is a contributor?",
    "A contributor is someone who receives appreciation through an ARSR page for the value they share through their work, knowledge or talent.",
  ],
  [
    "Who is an appreciator?",
    "An appreciator is someone who chooses to thank a contributor through their page.",
  ],
  [
    "Do I need an account to appreciate someone?",
    "No. Open their link, choose an item and review the total without signing in.",
  ],
  [
    "Can I appreciate someone anonymously?",
    "Yes. Leave sharing unchecked. Your details and message stay hidden from the contributor. ARSR and the payment provider may still need information to process payment.",
  ],
  [
    "Can I send a personal appreciation message?",
    "Yes. Write a note and enable sharing if you want the contributor to see it. Name and phone are optional. A phone number is required for a WhatsApp confirmation.",
  ],
  [
    "How do appreciation payments work?",
    "Select an item, review the amount and charges, then pay through the gateway. Reopen the order page to check your status or see your receipt after success.",
  ],
  [
    "Are there payment processing charges?",
    "Processing charges and tax can apply. The preview shows the estimated amounts and total before you confirm.",
  ],
  [
    "How do contributors receive their earnings?",
    "Earnings are settled to an approved bank account under ARSR’s settlement process. The dashboard shows commission and net earnings separately.",
  ],
  [
    "How can I become a contributor?",
    "ARSR coordinates onboarding directly, reviews your profile and verifies your bank account. Public self-registration is unavailable.",
  ],
  [
    "Can contributors share their appreciation page anywhere?",
    "Share your link wherever the site or community allows it, including your bio, articles and video descriptions.",
  ],
  [
    "Is appreciation voluntary?",
    "Yes. You decide whether to send it. The contributor owes no product, service or special access in return.",
  ],
  [
    "What happens if a payment fails?",
    "Reopen the order page and check its status first. If it’s still processing, wait for confirmation. Retry only when the page offers that option.",
  ],
  [
    "How can I contact ARSR?",
    <>Email <Contact />. Include your order reference for payment questions. Never share your PIN or one-time password.</>,
  ],
];

function FAQ() {
  return (
    <section id="faq" className="wrap block lined faq">
      <div>
        <p className="label">FAQs</p>
        <h2>Frequently asked questions</h2>
      </div>
      <div>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function render(page?: typeof pages[number]) {
  return renderToStaticMarkup(
    <>
      <Header />
      <main id="main">
        {page ? <Policy page={page} /> : <>
        <Hero />
        <Overview />
        <Audiences />
        <Transparency />
        <Journey />
        <FAQ />
        <section className="tint">
          <div className="wrap block intro">
            <h2>
              Make appreciation part of <em>everyday life.</em>
            </h2>
            <p>Recognize the people whose contributions matter to you.</p>
            <a className="button" href="#contributors">
              Learn about becoming a contributor
            </a>
          </div>
        </section>
        </>}
      </main>
      <footer className="wrap">
        <div>
          <Brand />
          <p>An appreciation platform for India.</p>
        </div>
        <Navigation />
        <div className="policy-links">
          <Contact />
          {pages.map(page => <a key={page.path} href={"/" + page.path}>{page.title}</a>)}
        </div>
        <div className="footline">
          <small>© {new Date().getUTCFullYear()} ARSR</small>
          {import.meta.env.VITE_CONTRIBUTOR_LINK_ENABLED === "true" ? (
            <a href={import.meta.env.VITE_CONTRIBUTOR_APP_URL}>
              Find a contributor by username <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <a href="#top">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          )}
        </div>
      </footer>
    </>,
  );
}
