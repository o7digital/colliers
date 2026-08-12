import { useEffect } from "react";
import PrivacyNoticeEs from "./PrivacyNoticeEs";

const californiaCategories = [
  {
    category: "Identifiers",
    examples: "Name, email address, postal address, telephone number, IP address, customer or order identifier.",
    sources: "You; your browser or device; commerce and service providers.",
    purposes: "Customer service, orders, fulfillment, security, legal compliance and site operation.",
    recipients: "Hosting, commerce, payment, delivery, communications, professional and legal service providers.",
  },
  {
    category: "Customer records information",
    examples: "Contact, billing and shipping details. Full payment-card data is entered directly with the payment provider and is not intended to be retained by LIC International Inc.",
    sources: "You; commerce and payment providers.",
    purposes: "Process and support transactions, prevent fraud, maintain business records and meet legal obligations.",
    recipients: "Commerce, payment, delivery, accounting, professional and legal service providers.",
  },
  {
    category: "Commercial information",
    examples: "Products viewed, requested or purchased, order history, returns, preferences and customer-service history.",
    sources: "You; the connected storefront; transaction and fulfillment providers.",
    purposes: "Provide products, fulfill orders, support customers, improve the catalog and maintain records.",
    recipients: "Commerce, fulfillment, delivery, customer-service, accounting and professional service providers.",
  },
  {
    category: "Internet or electronic activity",
    examples: "Browser and device type, operating system, referring page, pages requested, timestamps, diagnostic data and interactions with the site.",
    sources: "Your browser or device; hosting, content-delivery and security providers.",
    purposes: "Deliver, secure, diagnose, maintain and improve the site; prevent abuse.",
    recipients: "Hosting, content-delivery, font, security and technical service providers.",
  },
  {
    category: "Approximate geolocation",
    examples: "General location inferred from an IP address; we do not intentionally collect precise geolocation through this site.",
    sources: "IP address; hosting and security providers.",
    purposes: "Security, fraud prevention, localization and site operation.",
    recipients: "Hosting, security and technical service providers.",
  },
  {
    category: "Inferences",
    examples: "Product or communication preferences inferred from interactions or purchase history.",
    sources: "Your interactions, requests and transactions.",
    purposes: "Customer service, catalog improvement and relevant communications where permitted.",
    recipients: "Commerce and communications service providers acting on our behalf.",
  },
];

const contents = [
  ["scope", "1. Scope and controller"],
  ["collection", "2. Information we collect"],
  ["use", "3. How we use information"],
  ["disclosure", "4. How we disclose information"],
  ["tracking", "5. Cookies and tracking"],
  ["retention", "6. Retention and security"],
  ["rights", "7. Your privacy rights"],
  ["california", "8. California notice"],
  ["states", "9. Texas and other U.S. states"],
  ["children", "10. Children’s privacy"],
  ["changes", "11. Changes and contact"],
];

function Section({ id, number, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-[#3a2b22] py-12 first:border-t-0 first:pt-0">
      <p className="text-[10px] uppercase tracking-[.36em] text-[#b48b57]">Section {number}</p>
      <h2 className="mt-3 font-serif text-3xl text-[#f3e7d8] md:text-4xl">{title}</h2>
      <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#b9aa9c]">{children}</div>
    </section>
  );
}

function DetailList({ children }) {
  return <ul className="ml-5 list-disc space-y-3 marker:text-[#b48b57]">{children}</ul>;
}

export default function PrivacyNotice({ locale = "en" }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = locale === "es" ? "Aviso de Privacidad | Joyería NODÉ" : "Privacy Notice | NODÉ Jewelry";
    window.scrollTo(0, 0);
    return () => { document.title = previousTitle; };
  }, [locale]);

  if (locale === "es") return <PrivacyNoticeEs />;

  return (
    <>
      <section className="border-b border-[#34271f] bg-[#130f0d] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[11px] uppercase tracking-[.42em] text-[#b8935c]">Legal · LIC International Inc.</p>
          <h1 className="mt-6 max-w-4xl font-serif text-6xl leading-[.92] tracking-[-.045em] text-[#f6eadb] md:text-8xl">Privacy Notice</h1>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs uppercase tracking-[.18em] text-[#8f7d6d]">
            <span>Effective: August 12, 2026</span>
            <span>Last updated: August 12, 2026</span>
          </div>
        </div>
      </section>

      <section className="border-b border-[#34271f] bg-[#18120f] px-6 py-10 lg:px-12">
        <div className="mx-auto max-w-[1320px] border border-[#4a382b] bg-[#130f0d] p-7 md:p-10">
          <p className="text-[10px] uppercase tracking-[.36em] text-[#d8b174]">Notice at Collection</p>
          <h2 className="mt-3 font-serif text-3xl text-[#f3e7d8]">A concise summary of our data practices</h2>
          <div className="mt-7 grid gap-7 text-sm leading-7 text-[#b9aa9c] md:grid-cols-2 xl:grid-cols-4">
            <div><strong className="block text-[#ead8c3]">What we collect</strong>Contact and order details, commercial activity, device and network data, approximate location, preferences, and limited payment information processed through payment providers.</div>
            <div><strong className="block text-[#ead8c3]">Why we collect it</strong>To operate and secure the site, answer requests, process and fulfill orders, improve services, communicate with you, and comply with law.</div>
            <div><strong className="block text-[#ead8c3]">Sale and targeted advertising</strong>We do not sell personal information or share it for cross-context behavioral advertising, and we have not done so in the preceding 12 months.</div>
            <div><strong className="block text-[#ead8c3]">Retention</strong>We retain information only for the transaction, relationship, security, accounting, tax, dispute and legal periods reasonably applicable to each record.</div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1320px] gap-14 px-6 py-20 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-12 lg:py-24">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[10px] uppercase tracking-[.34em] text-[#b8935c]">Contents</p>
          <nav aria-label="Privacy notice contents" className="mt-5 border-l border-[#4a382b] pl-5">
            {contents.map(([href, label]) => <a key={href} href={`#${href}`} className="block py-1.5 text-xs leading-5 text-[#8f7d6d] transition hover:text-[#d8b174]">{label}</a>)}
          </nav>
        </aside>

        <article className="min-w-0 max-w-4xl">
          <Section id="scope" number="01" title="Scope and privacy controller">
            <p>This Privacy Notice explains how <strong className="text-[#ead8c3]">LIC International Inc.</strong>, doing business through NODÉ Jewelry (“NODÉ,” “we,” “us,” or “our”), collects, uses, discloses and protects personal information in connection with this website, the connected product catalog, customer communications and transactions that link to this notice.</p>
            <p>LIC International Inc. is the controller responsible for the practices described here. This notice does not apply to an unaffiliated third party’s website, service or privacy practices, even when our site links to that third party.</p>
            <div className="border border-[#3e3026] bg-[#17110e] p-6 text-[#d2c1af]">
              <strong className="block font-serif text-xl text-[#f0dfca]">LIC International Inc.</strong>
              1515 Plume Grass Pl<br />
              Round Rock, TX 78665, U.S.A.<br />
              Telephone: <a className="text-[#d8b174] underline decoration-[#6b5035] underline-offset-4" href="tel:+16197071357">(619) 707-1357</a>
            </div>
          </Section>

          <Section id="collection" number="02" title="Personal information we collect and its sources">
            <p>The information we collect depends on how you interact with us. It may include:</p>
            <DetailList>
              <li><strong className="text-[#ddcbb7]">Information you provide:</strong> name, email address, telephone number, billing and shipping address, product interests, order instructions, messages, support requests and communication preferences.</li>
              <li><strong className="text-[#ddcbb7]">Transaction and commercial information:</strong> products viewed, requested or purchased, order value and status, returns, fulfillment details and customer-service history. Payment providers may process payment-card and authentication data directly; we do not intend to receive or store complete card numbers or security codes.</li>
              <li><strong className="text-[#ddcbb7]">Device and network information:</strong> IP address, browser, device type, operating system, language, referring URL, requested pages, timestamps, general location inferred from IP, and security or diagnostic events generated when the site is delivered.</li>
              <li><strong className="text-[#ddcbb7]">Preferences and inferences:</strong> products, collections or communications likely to interest you based on your interactions with us.</li>
            </DetailList>
            <p>We receive this information directly from you, automatically from your browser or device, and from service providers involved in hosting, commerce, payment, fulfillment, delivery, communications, security and customer support. Search terms entered in the on-page catalog search are processed locally in your browser and are not intentionally submitted to us.</p>
            <p>We do not intentionally collect Social Security numbers, biometric identifiers, precise geolocation, health information, immigration status, citizenship, religious beliefs, sexual orientation, or other sensitive characteristics through this website. Please do not send such information in free-text communications.</p>
          </Section>

          <Section id="use" number="03" title="How we use personal information">
            <DetailList>
              <li>Provide, operate, maintain, personalize and secure the website and product catalog.</li>
              <li>Respond to inquiries, private-order requests and customer-service communications.</li>
              <li>Process transactions, payments, shipping, delivery, returns and related records.</li>
              <li>Send transactional messages and, where permitted, requested marketing communications. You may opt out of marketing at any time without affecting service messages.</li>
              <li>Understand product interest, improve our catalog, diagnose errors and measure site reliability.</li>
              <li>Detect, investigate and prevent fraud, misuse, security incidents and unlawful activity.</li>
              <li>Comply with tax, accounting, recordkeeping and other legal obligations; establish, exercise or defend legal claims; and enforce agreements.</li>
              <li>Complete a corporate transaction such as a financing, merger, reorganization or sale, subject to applicable safeguards.</li>
            </DetailList>
            <p>We limit collection and use to what is adequate, relevant and reasonably necessary for the disclosed purposes. We will obtain consent when applicable law requires it for a materially different purpose.</p>
          </Section>

          <Section id="disclosure" number="04" title="How we disclose personal information">
            <p>We may disclose relevant information to the following categories of recipients for the purposes described above:</p>
            <DetailList>
              <li><strong className="text-[#ddcbb7]">Infrastructure providers,</strong> including website hosting, content-delivery, security, domain, font and technical support providers. The current site uses Vercel infrastructure and loads web fonts supplied by Google.</li>
              <li><strong className="text-[#ddcbb7]">Commerce providers,</strong> including WordPress/WooCommerce and the hosting used for the connected catalog or storefront.</li>
              <li><strong className="text-[#ddcbb7]">Payment, fraud-prevention, fulfillment and delivery providers</strong> necessary to complete a requested transaction.</li>
              <li><strong className="text-[#ddcbb7]">Communications, customer-support and professional providers,</strong> such as accountants, insurers, auditors, consultants and attorneys.</li>
              <li><strong className="text-[#ddcbb7]">Authorities and transaction parties</strong> when reasonably necessary to comply with law, protect rights and safety, address fraud or security, or evaluate and complete a corporate transaction.</li>
            </DetailList>
            <p>Service providers are permitted to process information for contracted services and subject to applicable legal and contractual restrictions. We do not sell personal information for money, and we do not disclose it for cross-context behavioral advertising. We do not offer financial incentives in exchange for personal information.</p>
          </Section>

          <Section id="tracking" number="05" title="Cookies, online tracking and preference signals">
            <p>Our hosting and technical providers may use essential cookies, logs or similar technologies needed to deliver pages, maintain security, remember technical settings and diagnose performance. The site does not currently use advertising pixels or cross-site behavioral advertising tools.</p>
            <p><strong className="text-[#ddcbb7]">Do Not Track.</strong> Some browsers transmit “Do Not Track” signals, but there is no single industry standard governing every such signal. Because we do not currently track visitors across unaffiliated websites for behavioral advertising, a legacy Do Not Track signal does not change the site’s present behavior.</p>
            <p><strong className="text-[#ddcbb7]">Global Privacy Control.</strong> We treat a legally recognized opt-out preference signal, such as Global Privacy Control, as a request to opt out of sale or sharing where applicable. Because we do not currently sell or share personal information for cross-context behavioral advertising, no additional opt-out action is required for those practices.</p>
            <p>Third parties involved in hosting, fonts or a linked storefront may collect technical information under their own notices. Browser controls can block or delete cookies, but doing so may affect site functionality.</p>
          </Section>

          <Section id="retention" number="06" title="Data retention and security">
            <p>We retain personal information only as long as reasonably necessary for the purpose for which it was collected, taking into account the duration of our relationship, transaction and warranty needs, customer instructions, fraud and security risks, backup cycles, applicable limitation periods, and tax, accounting, regulatory and recordkeeping requirements. When information is no longer needed, we take reasonable steps to delete, deidentify or securely dispose of it.</p>
            <p>For example, transaction records may be retained for applicable accounting, tax, warranty and dispute periods; correspondence for the time needed to resolve and document a request; marketing preferences until withdrawal plus a limited suppression record; and technical logs for the shorter operational or security period set by us or our providers, unless a longer period is needed for an incident or legal obligation.</p>
            <p>We use reasonable administrative, technical and physical safeguards appropriate to the nature of the information. No transmission or storage method is completely secure, however, and we cannot guarantee absolute security.</p>
          </Section>

          <Section id="rights" number="07" title="Your choices and privacy rights">
            <p>Depending on where you live and subject to legal exceptions, you may have the right to:</p>
            <DetailList>
              <li>Confirm whether we process your personal information and access or obtain a portable copy of it.</li>
              <li>Request correction of inaccurate personal information.</li>
              <li>Request deletion of personal information.</li>
              <li>Opt out of the sale of personal information, targeted advertising, certain sharing, or qualifying profiling.</li>
              <li>Limit certain uses or disclosures of sensitive personal information.</li>
              <li>Withdraw consent where processing is based on consent.</li>
              <li>Appeal a decision we make about a privacy request.</li>
              <li>Exercise rights without unlawful discrimination or retaliation.</li>
            </DetailList>
            <p>To submit a request, call <a className="text-[#d8b174] underline decoration-[#6b5035] underline-offset-4" href="tel:+16197071357">(619) 707-1357</a> or mail a written request marked <strong className="text-[#ddcbb7]">“Privacy Request”</strong> to LIC International Inc., 1515 Plume Grass Pl, Round Rock, TX 78665, U.S.A. To appeal, use either method and mark the communication <strong className="text-[#ddcbb7]">“Privacy Appeal.”</strong></p>
            <p>Describe the right you wish to exercise and provide enough information for us to locate relevant records. We may take proportionate steps to verify your identity and authority, and we will use verification information only for that purpose. An authorized agent may submit a request where permitted by law; we may ask for proof of authorization and direct identity confirmation. We normally respond within 45 days, subject to lawful extensions, and do not charge a fee unless permitted for manifestly unfounded, excessive or repetitive requests.</p>
          </Section>

          <Section id="california" number="08" title="Supplemental notice for California residents">
            <p>This section supplements the rest of the notice for California residents. The California Consumer Privacy Act, as amended by the California Privacy Rights Act (“CCPA”), applies only when statutory requirements are met. Where it applies, California residents may request to know the categories and specific pieces of personal information collected; access, correct or delete information; opt out of sale or sharing; limit certain uses of sensitive personal information; and receive equal service and pricing.</p>
            <p>The table below describes categories of personal information we may have collected and disclosed for business purposes during the preceding 12 months. We did <strong className="text-[#ead8c3]">not sell or share</strong> any of these categories for cross-context behavioral advertising during that period.</p>
            <div className="overflow-x-auto border border-[#3e3026]">
              <table className="min-w-[980px] border-collapse text-left text-xs leading-5">
                <thead className="bg-[#211812] text-[#ead8c3]">
                  <tr>
                    <th className="border-b border-[#4a382b] p-4 font-medium">CCPA category and examples</th>
                    <th className="border-b border-[#4a382b] p-4 font-medium">Sources</th>
                    <th className="border-b border-[#4a382b] p-4 font-medium">Business purposes</th>
                    <th className="border-b border-[#4a382b] p-4 font-medium">Disclosed to</th>
                    <th className="border-b border-[#4a382b] p-4 font-medium">Sold/shared</th>
                  </tr>
                </thead>
                <tbody>
                  {californiaCategories.map((item) => (
                    <tr key={item.category} className="border-b border-[#30241d] align-top last:border-b-0">
                      <td className="p-4"><strong className="block text-[#ddcbb7]">{item.category}</strong>{item.examples}</td>
                      <td className="p-4">{item.sources}</td>
                      <td className="p-4">{item.purposes}</td>
                      <td className="p-4">{item.recipients}</td>
                      <td className="p-4 font-medium text-[#d8b174]">No</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>We do not knowingly sell or share the personal information of consumers under 16. We do not use or disclose sensitive personal information to infer characteristics or for purposes that trigger a right to limit under the CCPA. California’s “Shine the Light” law may permit customers to request information about certain disclosures for third parties’ direct-marketing purposes; we do not disclose personal information to third parties for their own direct marketing.</p>
            <p>For information about California privacy rights or to submit a regulatory complaint, visit the <a className="text-[#d8b174] underline decoration-[#6b5035] underline-offset-4" href="https://cppa.ca.gov/webapplications/complaint" target="_blank" rel="noreferrer">California Privacy Protection Agency</a>.</p>
          </Section>

          <Section id="states" number="09" title="Texas and other U.S. state privacy rights">
            <p>Where the Texas Data Privacy and Security Act or another applicable U.S. state privacy law applies, residents may have rights to confirm processing, access, correct, delete and obtain portable data, and to opt out of qualifying targeted advertising, sale or profiling. We do not currently engage in those opt-out activities. We will not discriminate against you for exercising an applicable right.</p>
            <p>If we decline a request, you may appeal through the telephone or postal methods in Section 7. We will review the appeal and respond within the period required by applicable law. Texas residents whose appeal is denied may contact the <a className="text-[#d8b174] underline decoration-[#6b5035] underline-offset-4" href="https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/consumer-privacy-rights/texas-data-privacy-and-security-act" target="_blank" rel="noreferrer">Texas Attorney General</a>. Rights vary by state and may be subject to identity verification and statutory exceptions.</p>
          </Section>

          <Section id="children" number="10" title="Children’s privacy">
            <p>The site and products are intended for a general adult audience and are not directed to children under 13. We do not knowingly collect personal information online from children under 13. If you are a parent or guardian and believe a child has provided personal information, contact us using Section 11 so we can investigate and delete it as appropriate. We do not knowingly sell or share personal information of individuals under 16.</p>
          </Section>

          <Section id="changes" number="11" title="Third-party services, changes and contact">
            <p>The site may link to a connected storefront, social network or other third-party service. Those services may process information under their own terms and privacy notices. Information may be processed and stored in the United States and other locations where our providers operate, subject to applicable safeguards.</p>
            <p>We may update this notice to reflect legal, technical or business changes. The revised notice will be posted here with a new “Last updated” date. If a change is material, we will provide additional notice when required, such as a prominent website notice or direct communication when reasonably available.</p>
            <p>Questions, concerns and privacy requests may be directed to:</p>
            <address className="not-italic border-l border-[#8a6945] pl-6 text-[#d2c1af]">
              <strong className="font-serif text-xl text-[#f0dfca]">LIC International Inc.</strong><br />
              Attn: Privacy<br />
              1515 Plume Grass Pl<br />
              Round Rock, TX 78665, U.S.A.<br />
              Telephone: <a className="text-[#d8b174] underline decoration-[#6b5035] underline-offset-4" href="tel:+16197071357">(619) 707-1357</a>
            </address>
            <p className="text-xs text-[#7f6d5e]">This notice is intended to describe our privacy practices and does not waive any rights or defenses available under applicable law. If this notice conflicts with a mandatory legal requirement, that requirement controls.</p>
          </Section>
        </article>
      </div>
    </>
  );
}
