/**
 * nfkb.js — the NF-κB machinery in full.
 *
 * sensing.js carries the skeleton (NEMO → IKKβ → IκBα → p65/p50). This module
 * supplies everything the skeleton hides:
 *
 *   · the upstream kinase (TAK1/TAB) and the ubiquitin scaffolding (LUBAC, M1
 *     linear chains) that actually recruits and activates the IKK complex,
 *   · the deubiquitinase brakes (A20, CYLD, OTULIN) that are supposed to shut it
 *     off — the NF-κB analogue of the four failed brakes,
 *   · the NON-canonical arm (NIK → IKKα → p100→p52 : RelB), which is the BAFF /
 *     B-cell-differentiation route amlexanox suppresses,
 *   · the target-gene set, so "NF-κB primes NLRP3" stops being a single arrow.
 *
 * Why this matters here: NF-κB is signal 1 of the inflammasome, the source of
 * IL-23 for the Th17/psoriatic arm, and the transcriptional origin of pro-IL-1β
 * and pro-IL-18 — which means it is upstream of Loop B AND of the IFN-γ loop.
 * LUBAC is also Walczak's own system, the same laboratory that described the
 * ANKIB1 K11 node, so the linear-ubiquitin and K11 arms of this figure come
 * from one body of work.
 */

export const nodes = [
  {
    "id": "tak1",
    "label": "TAK1 / TAB1-3",
    "full": "TGF-β-activated kinase 1 (MAP3K7) with its TAB adaptors",
    "compartment": "cytosol",
    "klass": "kinase",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -14,
      -22,
      30
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Reads K63-ubiquitin chains through TAB2/3 and phosphorylates IKKβ at Ser177/181.",
    "detail": "TAK1 is the branch point where innate signalling splits between NF-κB and the MAPK arm (p38, JNK → AP-1). Everything upstream — TRAF6, RIP1, MyD88 — converges here before the pathway commits.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "id": "lubac",
    "label": "LUBAC",
    "full": "Linear ubiquitin chain assembly complex — HOIP / HOIL-1 / SHARPIN",
    "compartment": "cytosol",
    "klass": "enzyme",
    "pathways": [
      "nfkb",
      "ankib1"
    ],
    "pos": [
      4,
      -22,
      20
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "The only E3 that builds M1-linear ubiquitin. Conjugates it onto NEMO, stabilising the active IKK complex.",
    "detail": "LUBAC is what converts a transient receptor event into a sustained IKK signal: linear chains on NEMO create a self-reinforcing recruitment surface. It is also the system in which the ANKIB1 K11 work was done — the linear-ubiquitin and K11-ubiquitin arms of this atlas come out of the same laboratory, which is why the gain-control framing transfers cleanly between them.",
    "refs": [
      "betrancourt2026"
    ],
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): tier reflects betrancourt2026's real system (HeLa/HT-29/A549 + murine BMDMs), but flagging a claim-support precision issue, not fixed here: the paper's only LUBAC content is a contrastive negative (it reports LUBAC-generated linear ubiquitin is DISPENSABLE for TBK1 activation in TLR3 signalling, distinguishing this from LUBAC's established role in TNF signalling) -- it does not demonstrate this node's stated mechanism (LUBAC conjugating M1 chains onto NEMO to stabilise active IKK). That mechanism is textbook consensus from the wider LUBAC/TNF literature, not something betrancourt2026 itself shows; the citation's real role here is lab provenance (this node's own detail field already says so) for the ANKIB1-K11/linear-Ub framing link, not primary evidence for the M1-NEMO claim.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "id": "m1ub",
    "label": "M1-linear Ub",
    "full": "Met1-linked (linear) polyubiquitin",
    "compartment": "cytosol",
    "klass": "metabolite",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -2,
      -18,
      14
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Head-to-tail ubiquitin chains — the linkage NEMO binds with highest affinity.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "id": "a20",
    "label": "A20 / TNFAIP3",
    "full": "Tumour necrosis factor alpha-induced protein 3",
    "compartment": "cytosol",
    "klass": "effector",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -28,
      -26,
      18
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "NF-κB target gene and NF-κB terminator: a dual DUB/E3 that strips K63 chains and adds K48.",
    "detail": "A20 is the pathway's own off-switch, transcribed by the very signal it exists to end. That negative feedback is why healthy NF-κB signalling oscillates rather than plateaus — and why a constitutive upstream drive produces a fundamentally different waveform, not merely a bigger one.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "db_xrefs": {
      "uniprot": "P21580",
      "ensembl": "ENSG00000118503",
      "hgnc": "HGNC:11896"
    }
  },
  {
    "id": "cyld",
    "label": "CYLD",
    "full": "Cylindromatosis lysine 63 deubiquitinase",
    "compartment": "cytosol",
    "klass": "effector",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -34,
      -20,
      24
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Removes K63 and M1 chains from NEMO, TRAF2/6 and RIP1. A tumour suppressor, for the obvious reason.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "db_xrefs": {
      "uniprot": "Q9NQC7",
      "ensembl": "ENSG00000083799",
      "hgnc": "HGNC:2584"
    }
  },
  {
    "id": "otulin",
    "label": "OTULIN",
    "full": "OTU deubiquitinase with linear linkage specificity",
    "compartment": "cytosol",
    "klass": "effector",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -24,
      -14,
      30
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Exclusively hydrolyses M1-linear chains, counter-balancing LUBAC. Its loss causes ORAS, an autoinflammatory syndrome.",
    "detail": "OTULIN deficiency is instructive here: losing a single linear-chain-editing enzyme is enough to produce systemic autoinflammation in humans. Ubiquitin-linkage editing is not a detail of this pathway — it is the control system.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "db_xrefs": {
      "uniprot": "Q96BN8",
      "ensembl": "ENSG00000154124",
      "hgnc": "HGNC:25118"
    }
  },
  {
    "id": "nik",
    "label": "NIK",
    "full": "NF-κB-inducing kinase (MAP3K14)",
    "compartment": "cytosol",
    "klass": "kinase",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -34,
      -6,
      34
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Constitutively degraded at rest; stabilised by receptor engagement, then activates IKKα.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "db_xrefs": {
      "uniprot": "Q99558",
      "ensembl": "ENSG00000006062",
      "hgnc": "HGNC:6853"
    }
  },
  {
    "id": "ikka",
    "label": "IKKα",
    "full": "Inhibitor of κB kinase alpha (CHUK) — NIK-activated homodimer of the NON-CANONICAL arm (p100 → p52). Its canonical-complex role is the separate node ikka-canon.",
    "compartment": "cytosol",
    "klass": "kinase",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -40,
      -12,
      30
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Phosphorylates p100 for partial proteasomal processing to p52 — a slower, NEMO-independent arm.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "db_xrefs": {
      "uniprot": "O15111",
      "ensembl": "ENSG00000213341",
      "hgnc": "HGNC:1974"
    }
  },
  {
    "id": "ikka-canon",
    "label": "IKKα (IKK complex)",
    "full": "Inhibitor of κB kinase alpha (CHUK) acting inside the canonical IKKα:IKKβ:NEMO complex — the same protein as ikka, in a different signalling state",
    "compartment": "cytosol",
    "klass": "kinase",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -18,
      -30,
      20
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "IKKα as a TAK1-activated, NEMO-dependent partner of IKKβ: phosphorylates IκBα and IRF7 and feeds the A20 / PIAS1 termination steps. It does not process p100.",
    "detail": "Split from ikka 2026-12-13 (issue #181). One IKKα node held two signalling states: the NIK-driven homodimer that processes p100 to p52 (non-canonical, → RelB → BAFF) and the subunit of the canonical IKK complex that TAK1 activates. Because the activity engine follows every edge, any perturbation of the canonical kinases (IKKβ, TAK1, CYLD) then leaked into the non-canonical arm and reached BAFF. Keeping the two states as two nodes is the same fix as the POLG split: one meaning per node. Both carry CHUK's identifiers on purpose — this is a state split, not a duplicate entity, so a proximity measure that merges by identifier should treat them as one protein.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "New state node, no refs of its own: the tier is the zero-refs cap. Its edges carry their own refs and tiers.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "db_xrefs": {
      "uniprot": "O15111",
      "ensembl": "ENSG00000213341",
      "hgnc": "HGNC:1974"
    }
  },
  {
    "id": "relb",
    "label": "p52 : RelB",
    "full": "Non-canonical NF-κB heterodimer",
    "compartment": "nucleus",
    "klass": "tf",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -46,
      4,
      2
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Drives BAFF, CCL19/21 and lymphoid-organisation genes rather than the acute inflammatory set.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "id": "baff",
    "label": "BAFF",
    "full": "B-cell activating factor (TNFSF13B)",
    "compartment": "extracellular",
    "klass": "cytokine",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -64,
      88,
      26
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "B-cell survival and differentiation factor; elevated across interferonopathies and autoimmune disease.",
    "samhd1": "Amlexanox suppresses BAFF induction alongside type-I IFN production — one of the reasons the TBK1/IKKε clamp is expected to reach further than JAK1 blockade alone. In bjork2025 this suppression was indirect: BAFF was measured as an induced transcript in bulk PBMC via supernatant transfer, and the paper does not attribute BAFF production to a specific subset or establish direct BAFF inhibition -- the effect runs through reduced type-I IFN in the transferred supernatant.",
    "refs": [
      "bjork2025"
    ],
    "evidence_tier": "L4_primary_human",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): bjork2025 used human patient PBMCs and purified primary human B cells -- upgraded from the generic L3_cell_line template. Fixed th17 pathway tag removed: BAFF has no Th17 role in this atlas or in bjork2025 -- a stray tag.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations resolve a T-cell-intrinsic finding (see the tak1 node's note for the full file-wide reasoning). b_cell ADDED here specifically (existing atlas vocabulary, e.g. drugs.js): bjork2025's only single-population-purity finding is on magnetically purified CD19+/memory B cells (proliferation, plasmablast differentiation, IgM/IgG suppression) -- the target-lineage half of a producer/target split, same convention as ifn.js's il23 node (myeloid producer + cd4_tcell target kept together).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "b_cell"
    ],
    "db_xrefs": {
      "uniprot": "Q9Y275",
      "ensembl": "ENSG00000102524",
      "hgnc": "HGNC:11929"
    }
  },
  {
    "id": "nfkb-targets",
    "label": "NF-κB target set",
    "full": "κB-element gene set — NLRP3, IL1B, IL18, IL6, IL23A, TNF, CXCL8, NFKBIA, TNFAIP3",
    "compartment": "nucleus",
    "klass": "complex",
    "pathways": [
      "nfkb",
      "inflammasome"
    ],
    "pos": [
      -24,
      -4,
      -26
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "One transcription factor, the entire priming layer: the inflammasome components, its substrates, the Th17-driving cytokine, and its own brakes.",
    "detail": "Reading the target list explains why \"NF-κB primes NLRP3\" is doing so much work as a phrase. The same activation event supplies NLRP3 protein, pro-IL-1β AND pro-IL-18 (the two inflammasome substrates), IL-23 (the Th17 driver), IL-6, TNF-α, and both of its own negative regulators. Signal 1 is not a permissive step; it builds the whole downstream apparatus.",
    "samhd1": "SAMHD1 suppresses the NF-κB pathway directly, so haploinsufficiency raises the resting level of every gene on this list at once. That is Brake 4 — and it is why Loop B and the Th17 arm are elevated at baseline rather than only after a trigger.",
    "refs": [
      "wang2018",
      "swanson2019"
    ],
    "evidence_tier": "L4_primary_human",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged to L4_primary_human, matching this node's own incident edge samhd1->nfkb-targets, which already correctly carried this tier on the same wang2018/Chen2018 citation (THP-1 + primary human monocyte-derived macrophages). Cross-file note: sensing.js's nfkb node cites the same wang2018+swanson2019 pair and still sits at L3_cell_line (that file's audit, PR #125, already merged) -- flagged in the handoff for a future reconciliation pass rather than left inconsistent silently.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "id": "proil18",
    "label": "pro-IL-18",
    "full": "Inactive interleukin-18 precursor",
    "compartment": "cytosol",
    "klass": "cytokine",
    "pathways": [
      "inflammasome",
      "nfkb",
      "ifn-gamma"
    ],
    "pos": [
      36,
      -22,
      2
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Unlike pro-IL-1β, it is constitutively present in many cells — so caspase-1 activation alone can release mature IL-18 fast.",
    "detail": "This asymmetry matters for the IFN-γ loop: IL-18 does not have to wait for signal 1, so a purely metabolic NLRP3 trigger can drive IFN-γ induction without any classical priming event.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "id": "cxcl8",
    "label": "CXCL8 / IL-8",
    "full": "Interleukin-8 — neutrophil chemoattractant",
    "compartment": "extracellular",
    "klass": "cytokine",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -50,
      88,
      34
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Canonical NF-κB output and part of the ME/CFS cytokine panel measured in Arm 1.",
    "refs": [
      "che2025"
    ],
    "evidence_tier": "L4_primary_human",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): che2025 is human PBMC ex vivo stimulation (LPS/poly I:C) plus a patient cohort -- upgraded from the generic L3_cell_line template on the system used. Separate open question, not a tier problem: che2025's own abstract does not name CXCL8/IL-8 specifically among its measured analytes (the confirmable stimulation finding is IL-6, which is what ifn.js's il6 node already states on the same citation) -- this node's summary phrase 'part of the ME/CFS cytokine panel measured in Arm 1' may describe this project's own planned protocol rather than a che2025 finding. Not fixed here; flagged for whoever can access che2025's full text. Cross-file note: ifn.js's il6 node, same citation, is still L3_cell_line (that file's audit, PR #128, already merged) -- flagged in the handoff for reconciliation.",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): cd4_tcell dropped -- none of this file's 5 citations (betrancourt2026, bjork2025, wang2018/Chen2018, swanson2019, che2025) resolve a T-cell-intrinsic finding; betrancourt2026 is myeloid BMDM/lines, bjork2025 structurally excludes T cells (T-cell help replaced by CD40L-feeder fibroblasts), wang2018/Chen2018 is THP-1/primary human macrophages, che2025 is unresolved PBMC. Unlike mito.js/retro.js this file has no ipsc basis to swap in either -- no stem-cell citation anywhere here. See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "db_xrefs": {
      "uniprot": "P10145",
      "ensembl": "ENSG00000169429",
      "hgnc": "HGNC:6025"
    }
  }
];

export const edges = [
  {
    "from": "traf6",
    "to": "tak1",
    "kind": "activate",
    "label": "K63 chains read by TAB2/3",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico. | Curated-database fill 2026-11-11 (CP-0007): refs kishimoto2000, sakurai2000 (PMID 10702308, 10838074) from reactome,signor (physical association,ubiquitination); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "refs": [
      "kishimoto2000",
      "sakurai2000"
    ]
  },
  {
    "from": "tak1",
    "to": "ikk",
    "kind": "phos",
    "label": "Ser177/181 on the activation loop",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico. | Curated-database fill 2026-11-11 (CP-0024): refs arch1998, wang2001 (PMID 9744859, 11460167) from reactome,signor (enzymatic reaction,phosphorylation,physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "kinase_phosphorylation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "refs": [
      "arch1998",
      "wang2001"
    ]
  },
  {
    "from": "lubac",
    "to": "m1ub",
    "kind": "produce",
    "label": "the only E3 that builds head-to-tail chains",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "m1ub",
    "to": "nemo",
    "kind": "ubiq",
    "label": "linear chains on NEMO stabilise the active IKK complex",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "ubiquitin_conjugation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "a20",
    "to": "nemo",
    "kind": "inhibit",
    "label": "strips K63, adds K48 — the pathway's own off-switch",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "bend": 0.28,
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "allosteric_suppression",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "cyld",
    "to": "nemo",
    "kind": "inhibit",
    "label": "removes K63 and M1 chains",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico. | Curated-database fill 2026-11-11 (CP-0062): refs kovalenko2003 (PMID 12917691) from reactome (deubiquitination,physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "allosteric_suppression",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "refs": [
      "kovalenko2003"
    ]
  },
  {
    "from": "otulin",
    "to": "m1ub",
    "kind": "degrade",
    "label": "linear-chain-specific hydrolysis, counter-balancing LUBAC",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "allosteric_suppression",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nfkb-targets",
    "to": "a20",
    "kind": "produce",
    "label": "A20 is an NF-κB target gene — negative feedback",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "bend": 0.3,
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nik",
    "to": "ikka",
    "kind": "phos",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico. | Curated-database fill 2026-11-11 (CP-0033): refs ling1998, hacker2006 (PMID 9520446, 17047224) from reactome,signor (phosphorylation,physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "kinase_phosphorylation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "refs": [
      "ling1998",
      "hacker2006"
    ]
  },
  {
    "from": "ikka",
    "to": "relb",
    "kind": "activate",
    "label": "p100 → p52 partial proteasomal processing",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico. | Curated-database fill 2026-11-11 (CP-0051): refs xiao2001, liao2004 (PMID 11239468, 15084608) from reactome,signor (phosphorylation,physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "refs": [
      "xiao2001",
      "liao2004"
    ]
  },
  {
    "from": "relb",
    "to": "baff",
    "kind": "produce",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "isg-set",
    "to": "baff",
    "kind": "produce",
    "label": "BAFF (TNFSF13B) is interferon-inducible in monocytes",
    "pathways": [
      "isg",
      "nfkb"
    ],
    "evidence": "G",
    "refs": [
      "gomez2015baff",
      "brkic2013baff"
    ],
    "detail": "Type I IFN released by pDCs induces BAFF expression and secretion in primary human classical and intermediate monocytes (Gomez 2015); serum from IFN-signature-positive Sjögren's patients induces BAFF mRNA in a monocytic line, and monocyte BAFF tracks the IFN score (Brkic 2013). This is the route the baff node's own text already describes (\"elevated across interferonopathies\"; amlexanox lowers BAFF by lowering IFN, bjork2025) but the atlas had no edge for: until 2026-12-13 BAFF could only be reached through RelB. Not SAMHD1-specific (G).",
    "evidence_tier": "L4_primary_human",
    "evidenceTierNote": "Added 2026-12-13 (issue #181). gomez2015baff is primary human monocytes; brkic2013baff is patient serum on a monocytic line plus patient monocytes.",
    "interaction_type": "transcriptional_induction",
    "cell_context": [
      "monocyte"
    ]
  },
  {
    "from": "tbk1",
    "to": "nik",
    "kind": "degrade",
    "sign": 0,
    "signNote": "The mechanism is a brake (Jin 2012: TBK1 phosphorylates NIK for degradation), so the old + was wrong. It is held at 0 rather than −1 because the evidence is B-cell (mouse) only and this atlas's NF-κB nodes are myeloid. At −1 the activity engine's strongest-route rule lets this short B-cell route outrank the IFN → BAFF route, and predicts amlexanox RAISES BAFF, the opposite of what bjork2025 measured in human PBMC. Revisit with myeloid NIK data (issue #181).",
    "label": "TBK1 phosphorylates NIK → NIK degradation (brake on the non-canonical arm)",
    "pathways": [
      "nfkb",
      "ankib1"
    ],
    "evidence": "G",
    "refs": [
      "jin2012tbk1"
    ],
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Re-signed 2026-12-13 (issue #181): was activate / I / no refs (\"TBK1/IKKε cross-talk into the non-canonical arm\"). Jin 2012 (Nat Immunol 13:1101) shows the opposite: TBK1 phosphorylates NIK and triggers its degradation, so TBK1 is a negative regulator of non-canonical NF-κB (B-cell-specific TBK1 deletion in mice raises p52 / IgA). The + sign had routed every MAVS → TRAF3 → TBK1 signal into RelB and BAFF. Mouse B cells and cell lines, not SAMHD1-specific: G / L3.",
    "interaction_type": "phosphorylation_degradation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nfkb",
    "to": "nfkb-targets",
    "kind": "translocate",
    "label": "nuclear import → κB elements",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "interaction_type": "compartment_translocation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nfkb-targets",
    "to": "nlrp3",
    "kind": "produce",
    "label": "NLRP3 protein — signal 1",
    "pathways": [
      "nfkb",
      "inflammasome"
    ],
    "evidence": "G",
    "loop": "B",
    "evidence_tier": "L1_in_silico",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nfkb-targets",
    "to": "proil1b",
    "kind": "produce",
    "label": "pro-IL-1β — inflammasome substrate 1",
    "pathways": [
      "nfkb",
      "inflammasome"
    ],
    "evidence": "G",
    "loop": "B",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nfkb-targets",
    "to": "proil18",
    "kind": "produce",
    "label": "pro-IL-18 — inflammasome substrate 2",
    "pathways": [
      "nfkb",
      "inflammasome",
      "ifn-gamma"
    ],
    "evidence": "G",
    "loop": "C",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nfkb-targets",
    "to": "il23",
    "kind": "produce",
    "label": "IL-23p19 — the Th17 driver",
    "pathways": [
      "nfkb",
      "th17"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nfkb-targets",
    "to": "il6",
    "kind": "produce",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nfkb-targets",
    "to": "tnfa",
    "kind": "produce",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nfkb-targets",
    "to": "cxcl8",
    "kind": "produce",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "nfkb-targets",
    "to": "ikba",
    "kind": "produce",
    "label": "its own inhibitor — the oscillator a constitutive drive flattens",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "proil18",
    "to": "il18",
    "kind": "produce",
    "label": "caspase-1 cleavage → mature IL-18",
    "pathways": [
      "inflammasome",
      "ifn-gamma"
    ],
    "evidence": "G",
    "loop": "C",
    "evidence_tier": "L1_in_silico",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "casp1",
    "to": "proil18",
    "kind": "activate",
    "label": "cleaves pro-IL-18",
    "pathways": [
      "inflammasome",
      "ifn-gamma"
    ],
    "evidence": "G",
    "loop": "C",
    "evidence_tier": "L1_in_silico",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "samhd1",
    "to": "nfkb-targets",
    "kind": "inhibit",
    "label": "BRAKE 4 — suppression here lowers the entire priming layer at once",
    "pathways": [
      "samhd1",
      "nfkb"
    ],
    "evidence": "S",
    "refs": [
      "wang2018",
      "yang2023ikk"
    ],
    "evidence_tier": "L4_primary_human",
    "interaction_type": "allosteric_suppression",
    "cellContextNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit): converged with this edge's own endpoint nodes -- cd4_tcell dropped (no T-cell basis in this file's citations, see the node-level note for the full reasoning), dendritic_cell added (batch-authoring artifact, same pattern as retro.js/sensing.js/ifn.js).",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  }
];

