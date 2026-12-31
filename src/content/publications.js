// Papers and presentations, newest work first within each status.
// Fields:
//   id, title, authors, venue, venueUrl, place, year, status ("Published", "Under review", "In preparation", ...)
//   lines   the pre-wrapped display lines used by the About code block. Each line is an array of
//           segments. A segment is a plain string or { text, href } for a link.
//   projectId  optional id of the project card that describes the artifact
export const publications = [
  {
    id: "scps-workshop",
    title: "State-Wise Constrained Policy Shaping for Zero-Shot Runtime Behavior Steering",
    authors: "T. Howell, P. Bui, R. McPherson, V. Sarathy",
    venue: "AAAI-26 Workshop on AI Governance (AIGOV)",
    venueUrl: "https://aigovernance.github.io/",
    place: "Singapore",
    year: "2026",
    status: "Published. Oral.",
    projectId: "metrics-driven-safe-rl-for-ai-driving",
    lines: [
      ["State-Wise Constrained Policy Shaping for"],
      ["Zero-Shot Runtime Behavior Steering"],
      ["T. Howell, P. Bui, R. McPherson, V. Sarathy"],
      [{ text: "AAAI-26 Workshop on AI Governance (AIGOV)", href: "https://aigovernance.github.io/" }],
      ["Singapore, 2026. Oral."],
      ["Collisions fell 97% in-distribution and 99% zero-shot."],
    ],
  },
  {
    id: "scoring-rules",
    title: "Scoring Rules Certify Reporting, Not Seeking: A Dilemma for Level-Based Rewards in Sequential, Embodied Perception",
    authors: "P. Bui",
    venue: "IROS 2026 Full-Shift Robot Co-Workers workshop (non-archival)",
    place: "Pittsburgh",
    year: "2026",
    status: "Poster",
    lines: [
      ["Scoring Rules Certify Reporting, Not Seeking:"],
      ["A Dilemma for Level-Based Rewards in Sequential,"],
      ["Embodied Perception"],
      ["P. Bui"],
      ["Poster, ", { text: "IROS 2026 Full-Shift Robot Co-Workers", href: "https://openreview.net/forum?id=y5JAU3DwZc" }],
      ["workshop (non-archival), Pittsburgh."],
      ["Proper scoring rules reward honest reporting, not seeking."],
    ],
  },
  {
    id: "civic-honesty",
    title: "Do Agents Disclose What the Data Cannot Support? A Live-Data Benchmark for Abstention, Measurement-Uncertainty Caveats, and Missingness Disclosure over Municipal Open Data",
    authors: "P. Bui",
    year: "2026",
    status: "Under review at ACM FAccT 2027",
    projectId: "civic-honesty-benchmark",
    lines: [
      ["Do Agents Disclose What the Data Cannot Support?"],
      ["A Live-Data Benchmark for Abstention,"],
      ["Measurement-Uncertainty Caveats, and Missingness"],
      ["Disclosure over Municipal Open Data"],
      ["P. Bui, 2026. Under review at ACM FAccT 2027."],
      ["Code and data: ", { text: "civic-honesty-benchmark", href: "https://github.com/phbui/civic-honesty-benchmark" }],
      ["Ten model settings from six families carry a prompted caveat"],
      ["on 100% of answers and disclose a findable defect on 0% to 32%."],
    ],
  },
  {
    id: "gailbot-icca",
    title: "GailBot: A PyPI-Distributed Transcription Pipeline for Conversation-Analytic Research",
    authors: "Lab demonstration with S. Albert, U. Muhammad, J.P. de Ruiter",
    venue: "ICCA-26 workshop, Using AI within CA Workflows",
    place: "University of Alberta",
    year: "2026",
    status: "Lab demonstration",
    projectId: "human-interaction-lab-gailbot",
    lines: [
      ["GailBot: A PyPI-Distributed Transcription Pipeline"],
      ["for Conversation-Analytic Research"],
      ["Lab demonstration with S. Albert, U. Muhammad,"],
      ["and J.P. de Ruiter."],
      ["ICCA-26 workshop, University of Alberta."],
    ],
  },
  {
    id: "pavement-rttm",
    title: "Regression to the Mean in Municipal Pavement Condition Panels: Why Year-over-Year Change Overstates Condition-Dependent Deterioration",
    authors: "P. Bui",
    year: "2026",
    status: "Manuscript",
    lines: [
      ["Regression to the Mean in Municipal Pavement"],
      ["Condition Panels: Why Year-over-Year Change"],
      ["Overstates Condition-Dependent Deterioration"],
      ["P. Bui, 2026. Sole-author manuscript."],
    ],
  },
];
