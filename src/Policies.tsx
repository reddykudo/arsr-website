export const email = "bharath.kudo@gmail.com";

export function Contact() {
  return <a className="contact" href={"mailto:" + email}>{email}</a>;
}

export const policies = [
  {
    path: "privacy",
    title: "Privacy Policy",
    description: "How ARSR handles profile details, appreciation payments and optional WhatsApp confirmations.",
    sections: [
      ["Visiting ARSR", "You can browse this website and appreciate a Contributor without creating an account. Cloudflare handles web traffic. Technical details such as your IP address, request time and browser information may be processed to serve pages, prevent abuse and investigate errors."],
      ["Sending appreciation", "ARSR records the Contributor, item, amount, charges, order reference, payment status and timing. You can leave your name, phone number and message blank. Your sharing choices control which personal details the Contributor sees. Choosing anonymity limits what the Contributor sees. ARSR and the payment provider may still process information needed for the payment."],
      ["WhatsApp confirmations", "If you request a WhatsApp confirmation, ARSR sends your phone number and total paid to Meta’s WhatsApp service. ARSR records consent, send attempts, message identifiers when available and delivery updates received from Meta. Leave this option off to skip the message. A message can arrive after the payment completes."],
      ["Contributor accounts", "Your username, name, photo, biography, category and public links appear on your public page. ARSR uses contact details, sign-in records and session cookies to manage your account. Bank details are used for verification and settlement and are kept off your public profile."],
      ["Payments and records", "Razorpay handles payment instrument details during checkout. ARSR uses payment references and status updates to confirm payments, calculate earnings and resolve disputes. ARSR may retain transaction, audit and security records for accounting, fraud prevention, dispute resolution or legal obligations."],
      ["Your choices", "Email the contact below to ask about your information, request a correction or withdraw consent for optional processing. For removal requests, follow the data deletion instructions."],
    ],
  },
  {
    path: "terms",
    title: "Terms and Conditions",
    description: "What to expect when sending or receiving appreciation through ARSR.",
    sections: [
      ["Voluntary appreciation", "An Appreciator chooses a predefined item to express gratitude to a Contributor. The item represents a financial amount. Sending appreciation creates no entitlement to goods, services, access or a response."],
      ["Before you pay", "Check the Contributor’s username, the item amount, estimated processing charges, applicable tax and total payable. Use a payment method you have permission to use. Razorpay processes the payment."],
      ["Confirmation and payment issues", "Keep your order reference. If a payment is pending, check the order page before trying again. If you see a duplicate debit, an incorrect amount or an unresolved payment, email ARSR with the reference and date. A WhatsApp notification is optional and may be delayed."],
      ["Receiving appreciation", "ARSR reviews Contributor accounts and bank details. Keep your profile accurate and share only material you have permission to publish. Applicable commission reduces Contributor earnings. Settlement follows the platform’s settlement process and requires an approved bank account."],
      ["Responsible use", "Protect your sign-in details. Do not impersonate others, misuse payment information, send abusive messages or use ARSR for unlawful transactions. Contact ARSR if you suspect unauthorized activity."],
    ],
  },
  {
    path: "data-deletion",
    title: "Data Deletion Instructions",
    description: "How to request removal of your Contributor profile, appreciation details or WhatsApp notification data.",
    sections: [
      ["1. Email ARSR", "Use the email address below with the subject “ARSR data deletion request”. Tell us what you want removed. You can request deletion of personal details associated with an appreciation, WhatsApp notification records or a Contributor account."],
      ["2. Identify the record", "For an appreciation or WhatsApp confirmation, include the order reference and approximate date if available. For a Contributor account, include your username and write from the account email if possible. If you do not have a reference, ask for help locating the record."],
      ["3. Protect your information", "We may need to confirm that the record belongs to you. Never email passwords, PINs, one-time codes, bank details, card numbers or identity documents."],
      ["4. Follow up", "Reply to the same email thread for an update. Ask which details can be removed and which must be kept. Payment, audit and security records may be retained for accounting, disputes, fraud prevention or legal obligations. Deleting ARSR records does not remove messages already on a device or records held independently by payment or messaging providers."],
    ],
  },
];

export function Policy({ page }: { page: typeof policies[number] }) {
  return (
    <article className="wrap policy">
      <p className="label">ARSR · Individual operator</p>
      <h1>{page.title}</h1>
      <p>{page.description}</p>
      {page.sections.map(([heading, text]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
      {page.path === "privacy" && <a href="/data-deletion">Data deletion instructions</a>}
      <h2>Contact ARSR</h2>
      <p>ARSR is operated by an individual in Hyderabad, Telangana, India.</p>
      <Contact />
    </article>
  );
}
