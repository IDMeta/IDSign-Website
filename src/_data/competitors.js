/**
 * Competitors with a comparison page. Adding one creates its page in every
 * country and links it from the home page, footer and sitemap.
 * Slugs must end in "-alternative" (vercel.json routes on that suffix).
 * Copy may use the {placeholders} defined in lib/regions.js.
 */
export default [
  {
    slug: "docusign-alternative",
    name: "DocuSign",
    article: "A",
    shortName: "DocuSign",
    owner: "DocuSign, Inc.",
    title: "DocuSign alternative with ID verification | IDsign",
    description:
      "Looking for a DocuSign alternative? IDsign sends legally binding e-signatures from {starterAnnual} per user a month and can verify each signer with ID, face and government sources.",
    intro:
      "Most teams first met e-signatures through DocuSign. If you are reviewing your e-signature tool, IDsign gives you the same everyday sending and signing, priced in local currency for Australia and Southeast Asia, with identity verification built into the same platform.",
  },
  {
    slug: "adobe-sign-alternative",
    name: "Adobe Acrobat Sign",
    article: "An",
    shortName: "Adobe Sign",
    owner: "Adobe Inc.",
    title: "Adobe Acrobat Sign alternative with ID checks | IDsign",
    description:
      "An Adobe Acrobat Sign (Adobe Sign) alternative for Australia and Southeast Asia. Simple e-signatures from {starterAnnual} per user a month, plus optional signer identity verification.",
    intro:
      "If your team signs PDFs with Adobe Acrobat Sign (formerly Adobe Sign), IDsign keeps the upload, place fields and send flow you already know, then adds signer identity checks against ID documents, biometrics and government data sources.",
  },
  {
    slug: "zoho-sign-alternative",
    name: "Zoho Sign",
    article: "A",
    shortName: "Zoho Sign",
    owner: "Zoho Corporation",
    title: "Zoho Sign alternative with identity verification | IDsign",
    description:
      "Considering a Zoho Sign alternative? IDsign offers simple e-signatures from {starterAnnual} per user a month and verified signers checked against ID, biometrics and government sources.",
    intro:
      "Comparing Zoho Sign with other e-signature tools? IDsign covers the everyday signing your team needs and adds proof of who signed: ID document, liveness and face match, AML screening and government data verification where available in your market.",
  },
  {
    slug: "pandadoc-alternative",
    name: "PandaDoc",
    article: "A",
    shortName: "PandaDoc",
    owner: "PandaDoc Inc.",
    title: "PandaDoc alternative for verified e-signatures | IDsign",
    description:
      "A PandaDoc alternative for contracts that need proof of who signed. IDsign e-signatures start from {starterAnnual} per user a month, with optional ID, face and government source checks.",
    intro:
      "If you send proposals and contracts with PandaDoc and need stronger proof of who signed them, IDsign gives you fast, legally binding e-signatures with the option to verify every signer before they see the document.",
  },
];
