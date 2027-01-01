export const markets = [
  { market: "United Kingdom", slug: "united-kingdom", portal: "Find a Tender" },
  { market: "Ireland", slug: "ireland", portal: "eTenders" },
  { market: "Italy", slug: "italy", portal: "ANAC" },
  { market: "Spain", slug: "spain", portal: "PLACSP" },
  { market: "Belgium", slug: "belgium", portal: "e-Procurement" },
  { market: "France", slug: "france", portal: "BOAMP" },
  { market: "Finland", slug: "finland", portal: "Hilma" },
  { market: "Germany", slug: "germany", portal: "TED Germany" },
] as const;

// Three illustrative research scenarios. They describe a workflow, not an
// identified buyer, live tender prediction, forecast probability or award record.
export function sceneSrc(scene: string) {
  return "/concept/scenes/" + scene + ".webp";
}

const shortlist = [
  {
    market: "Belgium", category: "Construction", title: "Construction tender",
    scene: "construction",
    observation: "A construction supplier wants to understand what a buyer bought previously.",
    question: "Could you bid for part of the work?",
    check: "Check whether the buyer accepts separate bids for specialist work before you commit a full team.",
    criteria: ["Work matches our trade", "Lot structure checked", "Partners available if needed"],
    supplierCheck: "Compare the work previous suppliers won. Was it a specialist job or part of a larger project?",
    search: "Look for the scope of works and any division into lots. Separate awards do not prove one contract was split.",
    review: "Scope and lots",
  },
  {
    market: "Belgium", category: "Digital & ICT", title: "Digital & ICT tender",
    scene: "network",
    observation: "An ICT supplier wants to check whether equipment and support are bought together.",
    question: "Does the buyer tender for support separately?",
    check: "Review previous awards for installation and support before you set aside engineering time.",
    criteria: ["Product fits the brief", "Existing contract checked", "Support needs covered"],
    supplierCheck: "Check whether earlier suppliers handled ongoing support as well as installation.",
    search: "Look for equipment, installation and support in the contract documents. Check whether they are separate lots.",
    review: "Contract scope",
  },
  {
    market: "Finland", category: "Energy & Environment", title: "Energy & environment tender",
    scene: "main",
    observation: "An environmental services supplier wants to compare requirements across earlier purchases.",
    question: "What changed between purchases?",
    check: "Compare sites, volumes and certification requirements before you price the work. Awards may cover different scopes.",
    criteria: ["Volumes compared", "Locations confirmed", "Certifications in place"],
    supplierCheck: "Check the award notices for supplier details before assuming the same business won twice.",
    search: "Compare the quantities and delivery locations in earlier specifications. Check which environmental standards suppliers had to meet.",
    review: "Requirements",
  },
] as const;

export const examples = shortlist.map(item => {
  const market = markets.find(m => m.market === item.market);
  if (!market) throw new Error("Missing market for " + item.category);
  return { ...item, slug: market.slug };
});
export type Example = (typeof examples)[number];
