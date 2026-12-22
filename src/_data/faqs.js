/**
 * FAQs, used for both the visible accordion and the search-engine markup.
 * Copy may use the {placeholders} defined in lib/regions.js.
 */
export default {
  home: [
    {
      question: "How is IDsign different from a normal e-signature?",
      answer:
        "A normal e-signature shows that an email link was used. IDsign can verify the signer's identity with document, biometric, AML and government data checks first, and keeps that result with the signature.",
    },
    {
      question: "Do my signers need an account?",
      answer:
        "No. External signers open a secure signing link and complete any identity checks you have switched on.",
    },
    {
      question: "Which identity checks can I run?",
      answer:
        "Any TrustFlow configured in your IDmeta account: ID document verification, liveness and face match, AML and watchlist screening, and government data verification where available in your market.",
    },
    {
      question: "How does billing work?",
      answer:
        "A subscription per user for the signing platform, plus identity checks billed per completed verification at a rate based on your TrustFlow and committed volume.",
    },
  ],
  comparison: [
    {
      question: "Is IDsign a good {competitor} alternative?",
      answer:
        "IDsign suits teams that want everyday e-signing plus proof of who signed. It covers templates, signing order, approvals, access codes and an audit trail, and can verify signers with ID document, biometric, AML and government source checks.",
    },
    {
      question: "Can I send documents without ID checks?",
      answer:
        "Yes. Every IDsign plan includes simple e-signature with no identity check. You switch on a verified signer only for the envelopes that need it.",
    },
    {
      question: "Are IDsign e-signatures legally binding?",
      answer:
        "Electronic signatures are generally recognised under electronic transactions laws in Australia, Malaysia, Indonesia, the Philippines and Singapore. Some documents, such as certain deeds, wills or notarised papers, may still need wet-ink or certified signatures, so check your use case.",
    },
    {
      question: "How much does IDsign cost in {country}?",
      answer:
        "Simple e-sign starts at {starterAnnual} per user a month billed annually, or {starterMonthly} billed monthly. Team is {teamAnnual} a month billed annually or {teamMonthly} monthly. Business pricing is by conversation. Prices exclude {tax}. Identity checks are billed per completed verification.",
    },
    {
      question: "How do I move from {competitor} to IDsign?",
      answer:
        "Upload the documents you send most and save them as templates, invite your team and set their roles, then switch on verified signers for the envelopes that need proof of identity. Our team can help you plan the move.",
    },
  ],
};
