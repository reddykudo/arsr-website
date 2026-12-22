/// <reference types="vite/client" />
import { createRoot } from "react-dom/client";
import "./style.css";

const pages = {
  "/": <>
    <h1>Show your appreciation</h1>
    <p>When someone’s work means something to you, you can thank them through their public contributor page.</p>
    <a className="action" href="/how-it-works">How it works</a>
    <h2>For contributors</h2>
    <p>Share your profile link so people can find your work and send an appreciation.</p>
    <h2>For appreciators</h2>
    <p>Open a shared link, choose an item and add a personal note if you like. No sign-in is required.</p>
  </>,
  "/about": <>
    <h1>About appreciation</h1>
    <p>Appreciation is a voluntary way to thank a contributor financially. Contributors can come from any profession.</p>
    <p>The items represent appreciation amounts. They are not physical purchases and do not promise exclusive content, goods or services.</p>
  </>,
  "/how-it-works": <>
    <h1>How it works</h1>
    <ol>
      <li>Open the contributor’s shared link and check their name and profile.</li>
      <li>Choose one item. Review its price, estimated gateway fee, estimated tax and total.</li>
      <li>Optionally add your details and a message. Choose separately whether to share them and whether to request a WhatsApp confirmation.</li>
      <li>Confirm the total before checkout. Reopen the order page to check payment status and view the receipt after success.</li>
    </ol>
    <a className="action" href={import.meta.env.VITE_CONTRIBUTOR_APP_URL}>Find a contributor by username</a>
  </>,
  "/faq": <>
    <h1>Frequently asked questions</h1>
    <h2>Can I stay anonymous?</h2>
    <p>Yes. Leave sharing unchecked. Your message will also be hidden from the contributor.</p>
    <h2>Do I need a phone number?</h2>
    <p>It’s optional unless you request WhatsApp confirmation.</p>
    <h2>Where is my receipt?</h2>
    <p>Reopen the order page to check payment status. A successful order shows your receipt there.</p>
  </>
};

function Website() {
  const path = location.pathname.replace(/\/$/, "") || "/";
  const content = Object.hasOwn(pages, path) ? pages[path as keyof typeof pages] : <h1>Page not found</h1>;
  return <>
    <header><a className="logo" href="/">byw<span>.</span></a>
      <nav><a href="/about">About</a><a href="/how-it-works">How it works</a><a href="/faq">FAQ</a></nav>
    </header>
    <main>{content}</main>
  </>;
}
createRoot(document.getElementById("root")!).render(<Website/>);
