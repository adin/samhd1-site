/**
 * sensing.js — cytosolic and endosomal nucleic-acid sensing, the ANKIB1 K11-Ub
 * gain-control node, the TBK1/IRF3/IRF7 scaffold, and NF-κB.
 *
 * This is Loop A's upstream half plus the shared signalling spine that every
 * other module plugs into.
 */

export const nodes = [
  {
    "id": "cgas",
    "label": "cGAS",
    "full": "Cyclic GMP-AMP synthase (MB21D1)",
    "compartment": "cytosol",
    "klass": "sensor",
    "pathways": [
      "cgas-sting"
    ],
    "pos": [
      26,
      6,
      48
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "Length-dependent cytosolic dsDNA sensor. Binds DNA as a 2:2 ladder and switches on its nucleotidyl-transferase activity.",
    "detail": "cGAS does not care where the DNA came from — only that it is double-stranded and in the cytosol. In SAMHD1-deficient cells the cytosolic DNA is overwhelmingly mitochondrial, and the entire ISG signature is cGAS-dependent: double knockout of SAMHD1 + cGAS abolishes ISGs, and IMSB301 normalises the ISG signature in AGS PBMCs.",
    "samhd1": "A565T haploinsufficiency supplies cGAS with three ligand streams at once: mtDNA fragments through the VDAC1 macropore, ssDNA fragments from collapsed replication forks, and LINE-1 cDNA that escaped restriction. This is the entry point of Loop A.",
    "drugs": [
      "imsb301"
    ],
    "refs": [
      "west2015",
      "han2026",
      "rabinowitz2025",
      "coquel2018"
    ],
    "evidence_tier": "L4_primary_human",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): cd4_tcell's basis file-wide traces to this node's own han2026 citation -- scRNA-seq of a SAMHD1-AGS patient's PBMCs, which resolved a CD4 T-cell cluster with broadly elevated ISGs sensitive to the cGAS inhibitor IMSB301. Genuine disease-modeling support, unlike mito.js/retro.js where cd4_tcell had zero basis -- but honestly caveated: this is whole-PBMC data, so the CD4 ISG signal could be paracrine (myeloid-made IFN, T cells responding) rather than cell-intrinsic cGAS/STING sensing inside the T cell itself. cell_context doesn't require cell-intrinsic proof, but every other cd4_tcell instance in this file rides on this single citation by template inheritance, not its own evidence.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "kinetics": {
      "DNA_length_threshold_bp": 45,
      "cGAMP_synth_kcat_s": 1.2,
      "Kd_dsDNA_nM": 25
    },
    "db_xrefs": {
      "uniprot": "Q8N884",
      "ensembl": "ENSG00000164430",
      "hgnc": "HGNC:21367",
      "chembl": "CHEMBL4105728"
    }
  },
  {
    "id": "cgamp",
    "label": "2′3′-cGAMP",
    "full": "Cyclic GMP-AMP, the cGAS second messenger",
    "compartment": "cytosol",
    "klass": "metabolite",
    "pathways": [
      "cgas-sting"
    ],
    "pos": [
      16,
      16,
      42
    ],
    "lod": 1,
    "evidence": "G",
    "summary": "Non-canonical 2′-5′/3′-5′ cyclic dinucleotide; the highest-affinity endogenous STING agonist known.",
    "detail": "cGAMP also passes to neighbouring cells through gap junctions and via SLC19A1 import, which is how one stressed cell can raise the interferon tone of a whole tissue field.",
    "refs": [
      "ablasser2013"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "id": "sting",
    "label": "STING",
    "full": "Stimulator of interferon genes (TMEM173 / STING1)",
    "compartment": "er",
    "klass": "adaptor",
    "pathways": [
      "cgas-sting",
      "ankib1"
    ],
    "pos": [
      4,
      30,
      36
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "ER-resident dimer. cGAMP binding closes its ligand-binding lid, triggering polymerisation and ER exit.",
    "detail": "Activated STING traffics ER → ERGIC → Golgi. Only after it reaches the ERGIC does its C-terminal tail recruit TBK1 in a way that permits IRF3 phosphorylation — trafficking is part of the switch, not incidental to it.\n\nGENOTYPE MODIFIER, EXPLICITLY HYPOTHETICAL (added 2026-09, Baker et al. 2026 + Simchoni et al. 2025): a patient with COMPLETE SAMHD1 loss (homozygous balanced translocation, not this atlas's heterozygous A565T model) who is also heterozygous for the common STING1 HAQ allele presented WITHOUT the AGS-typical neurological features or cerebral calcification. Baker et al. propose the HAQ allele as a partial explanation, citing Simchoni et al. 2025's demonstration that HAQ STING dominantly dampens COPA-syndrome-driven STING signaling as precedent -- but say so explicitly as hypothetical, pending a larger SAMHD1-deficiency cohort. No causal edge is drawn for this: it is a single-patient genotype observation with an authors'-own-flagged-speculative mechanism, not a demonstrated dose-response.",
    "samhd1": "STING is one of the ANKIB1 K11-Ub substrates named in Betrancourt 2026 (OPTN is recruited by the K11 chains and is also named a substrate; see the ankib1 node). Proposed, not shown: that SAMHD1 loss holds STING constitutively K11-primed, lowering the TBK1/IRF3 scaffold-assembly threshold and giving tonic rather than pulsatile interferon. HYPOTHESIS (grade I, 2026-11-22): no paper links SAMHD1 loss to ANKIB1 activity or K11 loading; see the ankib1 node.",
    "refs": [
      "betrancourt2026",
      "ng2024",
      "baker2026",
      "simchoni2025haq"
    ],
    "evidence_tier": "L6_human_clinical",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): two of four refs are human clinical (baker2026, a single SAMHD1 patient; simchoni2025haq, 35 genotyped individuals including 26 affected), matching the retro.js ags-family precedent -- upgraded from the generic L4_primary_human template.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "kinetics": {
      "Kd_cGAMP_nM": 4.8,
      "oligomerization_threshold_nM": 15
    },
    "db_xrefs": {
      "uniprot": "Q86WV6",
      "ensembl": "ENSG00000184584",
      "hgnc": "HGNC:27962",
      "chembl": "CHEMBL4523377"
    }
  },
  {
    "id": "sting-golgi",
    "label": "STING°(Golgi)",
    "full": "Palmitoylated STING at the ERGIC/Golgi — the signalling-competent pool",
    "compartment": "er",
    "klass": "adaptor",
    "pathways": [
      "cgas-sting"
    ],
    "pos": [
      18,
      36,
      26
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Palmitoylation at Cys88/91 clusters STING into signalling-competent microdomains on Golgi membranes.",
    "detail": "This step is where the covalent-inhibitor class (H-151, nitrofurans) acts, and it is the reason STING signalling is terminated by lysosomal degradation rather than by dephosphorylation.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "id": "sting-nuclear",
    "label": "STING (nuclear/chromatin)",
    "full": "Nuclear/chromatin-bound STING pool induced by replication stress",
    "compartment": "nucleus",
    "klass": "adaptor",
    "pathways": [
      "cgas-sting",
      "genome"
    ],
    "pos": [
      -46,
      -2,
      -14
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "A cGAMP-independent STING pool: replication stress alone drives STING onto chromatin, bypassing cytosolic-DNA sensing entirely.",
    "detail": "Replication stress (HU, ssDNA transfection) drives STING into the nucleus and onto chromatin WITHOUT cGAMP elevation, S366 phosphorylation, ERGIC/Golgi trafficking, or TBK1/IRF3 activation — a distinct pool from sting-golgi. This is the first direct fork-arm-to-interferon-arm edge that does not route through cytosolic DNA sensing: cytosolic DNA is not the only route by which the fork arm reaches ISGs. Predominates in chronic endogenous-stress states (aged/late-passage fibroblasts, progeria) rather than acute infection.\n\nCELL-CONTEXT NOTE (per review, 2026-09-12): Teodoro-Castro et al. 2026 demonstrated this exclusively in progerin-inducible human dermal fibroblasts and U2OS cells -- NOT in monocytes, macrophages, microglia, dendritic cells, or CD4+ T cells. The cell_context list below represents this atlas's own disease-relevant myeloid/immune lineages for modeling purposes; whether the mechanism transfers to those cell types is an open extrapolation, not something this citation directly tested.",
    "refs": [
      "teodorocastro2026"
    ],
    "evidence_tier": "L3_cell_line",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): this node's own detail field already carried a CELL-CONTEXT NOTE (2026-09-12) explaining teodorocastro2026 ran in fibroblasts/U2OS, not myeloid/immune cells -- but the cell_context array itself hadn't been updated to match its own outgoing edge (fork->sting-nuclear), which already uses the honest ipsc-modeling-target array instead of asserting dendritic_cell/cd4_tcell. Converged to match.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "ipsc"
    ]
  },
  {
    "id": "rigi",
    "label": "RIG-I",
    "full": "Retinoic acid-inducible gene I (DDX58)",
    "compartment": "cytosol",
    "klass": "sensor",
    "pathways": [
      "rlr-mavs"
    ],
    "pos": [
      -6,
      -22,
      54
    ],
    "lod": 1,
    "evidence": "G",
    "summary": "Senses short 5′-triphosphate blunt-ended dsRNA — the signature of viral replication intermediates.",
    "detail": "ATP-driven translocation along duplex RNA releases the CARD domains from autorepression; the freed CARDs nucleate MAVS filaments in a prion-like manner.",
    "refs": [
      "espada2023"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "O95786",
      "ensembl": "ENSG00000107201",
      "hgnc": "HGNC:19102"
    }
  },
  {
    "id": "mda5",
    "label": "MDA5",
    "full": "Melanoma differentiation-associated protein 5 (IFIH1)",
    "compartment": "cytosol",
    "klass": "sensor",
    "pathways": [
      "rlr-mavs",
      "retro"
    ],
    "pos": [
      8,
      -18,
      56
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "Senses long duplex RNA by cooperative filament assembly. The retroelement sensor of the RLR family.",
    "detail": "MDA5 has no end-recognition mechanism — it polymerises along the length of a duplex, so it reads duplex LENGTH as the danger signal. Its physiological self-antigen problem is Alu inverted-repeat dsRNA in 3′UTRs, which ADAR1 p150 must continuously edit to keep below the MDA5 threshold. IFIH1 gain-of-function is AGS7; ADAR1 loss is AGS6. Both converge on this node.",
    "samhd1": "SAMHD1 deficiency activates MDA5 in a cGAS/STING-DEPENDENT manner (Schumann et al. 2023) — this axis requires priming through the cGAS/STING pathway rather than running as a fully separate arm from Loop A, as an earlier version of this note had it backwards. SAMHD1 also normally sequesters immunostimulatory dsRNA in LLPS condensates (Maharana et al. 2022, not Schumann -- corrected 2026-09-13); losing that sequestration exposes duplex RNA that MDA5 reads as viral.",
    "refs": [
      "schumann2023",
      "maharana2022",
      "ahmad2018",
      "liddicoat2015",
      "ricemda5"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q9BYX4",
      "ensembl": "ENSG00000115267",
      "hgnc": "HGNC:18873"
    }
  },
  {
    "id": "lgp2",
    "label": "LGP2",
    "full": "Laboratory of genetics and physiology 2 (DHX58)",
    "compartment": "cytosol",
    "klass": "sensor",
    "pathways": [
      "rlr-mavs"
    ],
    "pos": [
      16,
      -26,
      52
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "CARD-less RLR that tunes MDA5 filament nucleation — accelerates it at low levels, caps it at high levels.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q96C10",
      "ensembl": "ENSG00000108771",
      "hgnc": "HGNC:29517"
    }
  },
  {
    "id": "dsrna-cyt",
    "label": "cytosolic dsRNA",
    "full": "Immunostimulatory cytosolic double-stranded RNA",
    "compartment": "cytosol",
    "klass": "ligand",
    "pathways": [
      "rlr-mavs",
      "retro"
    ],
    "pos": [
      0,
      -12,
      62
    ],
    "lod": 1,
    "evidence": "S",
    "summary": "Mixed pool: Alu inverted repeats, mitochondrial bidirectional transcripts, HERV transcripts, viral replication intermediates.",
    "samhd1": "SAMHD1 normally holds this pool inside LLPS condensates. Haploinsufficiency releases it into free solution where MDA5 can polymerise on it.",
    "refs": [
      "maharana2022",
      "ahmad2018",
      "orris2023guanine"
    ],
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit follow-up): schumann2023 replaced with maharana2022 -- this node's entire claim is about LLPS condensate sequestration, which schumann2023 has no content on at all. Amended 2026-12-17: the condensate claim stands on maharana2022's cellular data, but SAMHD1's proposed ssRNA exonuclease activity is contested (Seamon 2015; orris2023guanine) and is not used here as the mechanism. orris2023guanine also shows the related non-catalytic route: guanines in ssRNA bind the A1 activator site and lock SAMHD1 into dimers and an inactive bridged tetramer.",
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "id": "mtdsrna",
    "label": "mito dsRNA",
    "full": "Mitochondrial bidirectional-transcription double-stranded RNA",
    "compartment": "mitochondrion",
    "klass": "ligand",
    "pathways": [
      "rlr-mavs",
      "mito"
    ],
    "pos": [
      44,
      8,
      34
    ],
    "lod": 2,
    "evidence": "I",
    "summary": "Both mtDNA strands are transcribed fully; the resulting complementary RNAs form duplexes that PNPASE and SUV3 normally degrade.",
    "detail": "When mitochondrial RNA-degradosome capacity is exceeded, mito-dsRNA escapes to the cytosol and is read by MDA5 — stressor S5 in the Convergent Mitochondrial Catastrophe figure.",
    "refs": [
      "docSiege"
    ],
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): only ref is docSiege, an internal project document -- no external literature basis, and this node's own outgoing edge (mtdsrna->mda5, same ref) was already correctly L1_in_silico. Matched.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "id": "mavs",
    "label": "MAVS",
    "full": "Mitochondrial antiviral-signalling protein (IPS-1 / VISA / Cardif)",
    "compartment": "mitochondrion",
    "klass": "adaptor",
    "pathways": [
      "rlr-mavs",
      "mito"
    ],
    "pos": [
      34,
      12,
      25
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "Tail-anchored in the outer mitochondrial membrane. RLR CARDs seed self-propagating MAVS prion-like filaments.",
    "detail": "MAVS is why RNA sensing is a mitochondrial event. Filament assembly is all-or-nothing and requires an intact membrane potential — which links ΔΨm collapse directly to signalling competence.",
    "samhd1": "SAMHD1 impairs type I IFN induction through the MAVS–IKKε–IRF3/7 axis; losing it de-represses this platform at the same time as the mitochondrion beneath it is being damaged.",
    "refs": [
      "espada2023"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q7Z434",
      "ensembl": "ENSG00000088888",
      "hgnc": "HGNC:29233"
    }
  },
  {
    "id": "mavs-perox",
    "label": "MAVS (peroxisomal)",
    "full": "Peroxisomal MAVS pool",
    "compartment": "peroxisome",
    "klass": "adaptor",
    "pathways": [
      "rlr-mavs"
    ],
    "pos": [
      58,
      36,
      -34
    ],
    "lod": 1,
    "evidence": "G",
    "summary": "Drives rapid, IFN-independent ISG expression; the mitochondrial pool supplies the slower type-I IFN amplitude.",
    "detail": "Two platforms, two kinetics: peroxisomal MAVS gives an immediate local antiviral state, mitochondrial MAVS gives the systemic interferon wave. Only the mitochondrial pool is degraded by mitochondrial injury.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "id": "traf3",
    "label": "TRAF3",
    "full": "TNF receptor-associated factor 3",
    "compartment": "cytosol",
    "klass": "adaptor",
    "pathways": [
      "rlr-mavs",
      "tlr"
    ],
    "pos": [
      30,
      20,
      40
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "K63-Ub ligase that couples MAVS and TRIF to the TBK1/IKKε arm (IRF branch).",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q13114",
      "ensembl": "ENSG00000131323",
      "hgnc": "HGNC:12033"
    }
  },
  {
    "id": "traf6",
    "label": "TRAF6",
    "full": "TNF receptor-associated factor 6",
    "compartment": "cytosol",
    "klass": "adaptor",
    "pathways": [
      "rlr-mavs",
      "tlr",
      "nfkb"
    ],
    "pos": [
      38,
      -12,
      44
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "K63-Ub ligase that couples MAVS/MyD88 to the IKK complex (NF-κB branch).",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q9Y4K3",
      "ensembl": "ENSG00000175104",
      "hgnc": "HGNC:12036"
    }
  },
  {
    "id": "tlr3",
    "label": "TLR3",
    "full": "Toll-like receptor 3",
    "compartment": "endosome",
    "klass": "receptor",
    "pathways": [
      "tlr"
    ],
    "pos": [
      -26,
      -32,
      52
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "Endosomal dsRNA receptor. The only TLR that signals exclusively through TRIF.",
    "detail": "TLR3 → TRIF → TBK1 → IRF3 is also the arm that INDUCES SAMHD1 transcription. That makes it the “upward” therapeutic direction: poly-ICLC agonism raises SAMHD1 protein in a haploinsufficient cell.",
    "samhd1": "A two-phase onset — prodromal immune fragility, then a full phenotype precipitated by acute viral infection — is read as the TLR3→IRF3→SAMHD1 loop failing to terminate the innate response after viral clearance. Losing the induction arm means the response has no scheduled end.",
    "drugs": [
      "polyiclc"
    ],
    "refs": [
      "yang2016irf3",
      "doc10arm",
      "che2025"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "O15455",
      "ensembl": "ENSG00000164342",
      "hgnc": "HGNC:11849"
    }
  },
  {
    "id": "tlr7",
    "label": "TLR7/8",
    "full": "Toll-like receptors 7 and 8 — endosomal ssRNA sensors",
    "compartment": "endosome",
    "klass": "receptor",
    "pathways": [
      "tlr",
      "retro"
    ],
    "pos": [
      -38,
      -42,
      46
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Sense GU-rich ssRNA including HERV and LINE-1 transcripts delivered by autophagy or phagocytosis.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): human TLR7 is pDC/B-cell restricted for the classical IFN-alpha induction role this atlas models; cd4_tcell dropped, dendritic_cell kept alongside the broader myeloid lineages.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "id": "tlr9",
    "label": "TLR9",
    "full": "Toll-like receptor 9 — endosomal unmethylated CpG DNA sensor",
    "compartment": "endosome",
    "klass": "receptor",
    "pathways": [
      "tlr"
    ],
    "pos": [
      -24,
      -48,
      44
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Senses hypomethylated CpG DNA — including mtDNA, which is bacterially hypomethylated by ancestry.",
    "detail": "Mitochondrial DNA released from dying cells is a TLR9 agonist as well as a cGAS ligand: the same molecule drives two receptors in two compartments.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): human TLR9 is pDC/B-cell restricted for the classical IFN-alpha induction role this atlas models; cd4_tcell dropped, dendritic_cell kept alongside the broader myeloid lineages.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "db_xrefs": {
      "uniprot": "Q9NR96",
      "ensembl": "ENSG00000239732",
      "hgnc": "HGNC:15633"
    }
  },
  {
    "id": "ll37",
    "label": "LL-37",
    "full": "Cathelicidin antimicrobial peptide LL-37 (CAMP / hCAP18 C-terminal peptide)",
    "compartment": "extracellular",
    "klass": "effector",
    "pathways": [
      "tlr"
    ],
    "pos": [
      -58,
      86,
      40
    ],
    "lod": 1,
    "evidence": "G",
    "summary": "A cationic antimicrobial peptide whose second job is to chaperone self-DNA — converting an inert host molecule into a TLR9 agonist.",
    "detail": "LL-37 is massively overexpressed in psoriatic skin. It binds extracellular self-DNA electrostatically and condenses it into ordered aggregates that resist nuclease digestion and are retained in the pDC early endosome long enough to signal. Neither component does this alone: LL-37 without DNA is not an interferon stimulus, and self-DNA without LL-37 is not a TLR9 ligand.",
    "samhd1": "No SAMHD1 link is claimed, and none should be read in. This arm is in the atlas because the phenotype includes enthesitis-predominant psoriatic arthritis and the canonical psoriasis initiation mechanism was absent — a gap in the DISEASE model rather than in the SAMHD1 cascade. What joins it to the rest of the board is its product, IFN-α, which is already modelled; it does not join through SAMHD1.",
    "refs": [
      "lande2007",
      "ganguly2009"
    ],
    "evidence_tier": "L3_cell_line",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): LL-37 itself is made by keratinocytes and neutrophils, neither of which exists in this atlas's vocabulary (this node's own samhd1 text already disclaims any SAMHD1 link -- a disease-model gap, not a cascade one). The only immune lineage with real support is the pDC that senses the complex (lande2007, ganguly2009 are both pDC/human-DC papers) -- narrowed from the generic template to dendritic_cell only.",
    "cell_context": [
      "dendritic_cell"
    ],
    "db_xrefs": {
      "uniprot": "P49913",
      "ensembl": "ENSG00000164047",
      "hgnc": "HGNC:1472"
    }
  },
  {
    "id": "ll37-dna",
    "label": "LL-37 · self-DNA",
    "full": "LL-37–self-DNA condensate — the converted TLR9 agonist",
    "compartment": "endosome",
    "klass": "ligand",
    "pathways": [
      "tlr"
    ],
    "pos": [
      -22,
      -42,
      54
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "The conversion product. This is the node that carries the claim, because self-DNA alone is not a TLR9 agonist and this complex is.",
    "detail": "Lande et al. showed the discrimination is one of trafficking and residence rather than of chemistry — the aggregate is delivered to and retained in the early endosome, which is the compartment where a pDC couples TLR9 to IRF7 rather than to NF-κB. Same receptor, same nucleotide sequence, different outcome, because a peptide changed where and for how long the ligand sat.",
    "refs": [
      "lande2007"
    ],
    "evidence_tier": "L3_cell_line",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): same reasoning as the ll37 node -- lande2007 is a pDC-specific paper (the whole claim is about pDC endosomal trafficking); narrowed to dendritic_cell only.",
    "cell_context": [
      "dendritic_cell"
    ]
  },
  {
    "id": "tlr4",
    "label": "TLR4",
    "full": "Toll-like receptor 4 (LPS / DAMP receptor)",
    "compartment": "membrane",
    "klass": "receptor",
    "pathways": [
      "tlr",
      "nfkb"
    ],
    "pos": [
      8,
      64,
      36
    ],
    "lod": 1,
    "evidence": "S",
    "summary": "Surface receptor using both MyD88 (NF-κB) and, after endocytosis, TRIF (IRF3). The canonical NLRP3 priming signal.",
    "samhd1": "TLR4 engagement triggers interferon-independent G0 arrest with SAMHD1-dependent dNTP depletion — a normal response that a haploinsufficient cell cannot execute properly.",
    "refs": [
      "mlcochova2020",
      "betrancourt2026"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "O00206",
      "ensembl": "ENSG00000136869",
      "hgnc": "HGNC:11850"
    }
  },
  {
    "id": "trif",
    "label": "TRIF",
    "full": "TIR-domain-containing adapter-inducing IFN-β (TICAM1)",
    "compartment": "endosome",
    "klass": "adaptor",
    "pathways": [
      "tlr",
      "ankib1"
    ],
    "pos": [
      -30,
      -34,
      59
    ],
    "lod": 1,
    "evidence": "S",
    "summary": "The IRF3-directing TLR adaptor; also a bona fide ANKIB1 K11-Ub substrate.",
    "samhd1": "TRIF is an ANKIB1 K11-Ub substrate (Betrancourt 2026; K11-linkage-specific pulldown shown explicitly for TRIF). Proposed, not shown: that reduced SAMHD1-mediated negative feedback leaves TRIF constitutively K11-primed and lowers the TBK1/IRF3 assembly threshold. HYPOTHESIS (grade I, 2026-11-22): no paper links SAMHD1 loss to ANKIB1 activity or K11 loading; see the ankib1 node.",
    "refs": [
      "betrancourt2026"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q8IUC6",
      "ensembl": "ENSG00000127666",
      "hgnc": "HGNC:18348"
    }
  },
  {
    "id": "myd88",
    "label": "MyD88",
    "full": "Myeloid differentiation primary response 88",
    "compartment": "endosome",
    "klass": "adaptor",
    "pathways": [
      "tlr",
      "nfkb"
    ],
    "pos": [
      -40,
      -34,
      40
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Assembles the Myddosome with IRAK4/IRAK1 → TRAF6 → NF-κB, and in pDCs → IRF7 directly.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): this node's own summary says its IRF7 route is specifically in pDCs; cd4_tcell dropped, dendritic_cell kept alongside the broader myeloid lineages.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "db_xrefs": {
      "uniprot": "Q99836",
      "ensembl": "ENSG00000172936",
      "hgnc": "HGNC:7562"
    }
  },
  {
    "id": "irak14",
    "label": "IRAK4/1",
    "full": "Interleukin-1 receptor-associated kinases 4 and 1",
    "compartment": "endosome",
    "klass": "kinase",
    "pathways": [
      "tlr",
      "nfkb"
    ],
    "pos": [
      -45,
      -40,
      37
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Myddosome kinases; IRAK1 phosphorylates IRF7 directly in the plasmacytoid dendritic-cell IFN burst.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico.",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): this node's own summary names the plasmacytoid dendritic-cell IFN burst specifically; cd4_tcell dropped, dendritic_cell kept alongside the broader myeloid lineages.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "id": "ankib1",
    "label": "ANKIB1",
    "full": "Ankyrin repeat and IBR domain-containing 1 — K11-Ub E3 ligase",
    "compartment": "cytosol",
    "klass": "enzyme",
    "pathways": [
      "ankib1",
      "cgas-sting",
      "tlr"
    ],
    "pos": [
      6,
      22,
      8
    ],
    "lod": 1,
    "evidence": "G",
    "key": true,
    "summary": "Assembles K11-linked ubiquitin chains on TRIF, STING, NEMO, OPTN and on itself. The chains recruit OPTN, which brings in TBK1 and IRF3, so ANKIB1 DRIVES type-I/III interferon downstream of cGAS–STING and TLR3/4 (Betrancourt 2026). A separate report (Liu 2024) has it K48-ubiquitinating MAVS for degradation, which restrains RIG-I/MDA5 signalling; Betrancourt 2026 did not reproduce that.",
    "detail": "Betrancourt/Cinko/Rieser/Walczak (Nat Cell Biol 2026) established K11 ubiquitination as the linkage that drives type-I/III interferon induction downstream of cGAS–STING and TLR3/4: ANKIB1 attaches K11 chains to components of the TLR3 and STING signalosomes, which facilitates OPTN recruitment and in turn TBK1 and IRF3 activation (ANKIB1–K11-Ub–OPTN–TBK1–IRF3). Knockout lowers interferon induction in mice, reduces lethality in a TLR3-driven interferonopathy model and worsens HSV-1 infection. The paper names TRIF, STING, NEMO, OPTN and ANKIB1 itself as substrates (K11-linkage-specific pulldown is shown explicitly for TRIF). It finds ANKIB1 dispensable for RIG-I–MAVS signalling and does not examine IRF7. Opposing report: Liu 2024 (Cell Rep 43:114687; abstract only read) has ANKIB1 K48-polyubiquitinate MAVS at K311 (identified with the K311R mutant) for proteasomal degradation, so that knockout RAISES RLR-induced interferon; Betrancourt 2026 saw no such interference and no MAVS degradation (see the ankib1→mavs edge). The K11 and K48 arms are different substrates, linkages and pathways and must not be merged. Interpretation, not in either paper: that K11 loading 'lowers the scaffold-assembly threshold' and gives tonic rather than pulsatile output. Corrected 2026-11-21 against the full text: earlier versions called ANKIB1 an attenuator or brake, and the 2026-09-13 note that OPTN is not a substrate rested on the abstract alone; the full text also lists OPTN as a substrate (OPEN: whether to add a k11ub→optn ubiquitination edge. For OPTN itself the paper's DUB profiling, Fig. 5c, shows ubiquitination predominantly reduced by AMSH and USP2 (K63) with a modest Cezanne effect, read by the authors as mainly K63-Ub plus some K11-Ub; direct K11-linkage-specific pulldown evidence is shown explicitly for TRIF only).",
    "samhd1": "OPEN (2026-11-21): no paper links SAMHD1 loss to ANKIB1 activity or abundance (PubMed: no hits for SAMHD1 AND ANKIB1). The two do converge on the MAVS–TBK1/IKKε–IRF node: SAMHD1 binds MAVS, IKKε and IRF7 and restrains IRF7 phosphorylation (Chen 2018; Espada 2023), while ANKIB1 (K48) degrades MAVS (Liu 2024). The earlier claims here, that SAMHD1 loss 'primes' every substrate and that ANKIB1 auto-ubiquitinates and is destroyed by the proteasome, are inferences (grade I), not findings: auto-ubiquitination is shown (constitutive, and higher on stimulation); degradation is not. Direction matters: on the K11 arm ANKIB1 is a positive driver, so ANKIB1 depletion predicts LESS STING/TLR3-driven interferon, not more; on the K48 arm it predicts MORE MAVS signalling. 'ANKIB1 protein reduced at baseline in A565T cells' (restored by amlexanox, not upadacitinib) is an untested prediction whose meaning depends on which arm dominates.",
    "refs": [
      "betrancourt2026",
      "doc10arm",
      "docConcept"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q9P2G1",
      "ensembl": "ENSG00000001629",
      "hgnc": "HGNC:22215"
    }
  },
  {
    "id": "k11ub",
    "label": "K11-Ub chains",
    "full": "Lysine-11-linked polyubiquitin — the interferon-permissive linkage",
    "compartment": "cytosol",
    "klass": "metabolite",
    "pathways": [
      "ankib1"
    ],
    "pos": [
      12,
      28,
      2
    ],
    "lod": 1,
    "evidence": "G",
    "summary": "Distinct from K48 (degradation) and K63 (canonical signalling). K11 loading on the four substrates lowers scaffold-assembly threshold and recruits OPTN as a reader.",
    "detail": "Measurable with linkage-specific antibodies (clone 2A3/2E6) or K11-TUBE reagents — which is what makes K11-Ub/STING loading a candidate patient-stratification biomarker rather than a purely theoretical node. Updated 2026-11-22 against the full text of Betrancourt 2026: the paper names TRIF, STING, NEMO, OPTN and ANKIB1 itself as ANKIB1 substrates, and OPTN is also recruited by the K11 chains (UBAN domain). The model still carries four substrate edges plus a reader edge for OPTN (OPEN: whether to add a fifth substrate edge; see the ankib1 node and the k11ub->optn edge note).",
    "refs": [
      "betrancourt2026",
      "doc10arm"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "id": "optn",
    "label": "OPTN",
    "full": "Optineurin — TBK1 scaffold recruiter and mitophagy receptor",
    "compartment": "cytosol",
    "klass": "adaptor",
    "pathways": [
      "ankib1",
      "mitophagy"
    ],
    "pos": [
      18,
      34,
      12
    ],
    "lod": 1,
    "evidence": "G",
    "summary": "Dual role: recruits TBK1 into signalling scaffolds, and acts as an autophagy receptor on ubiquitinated mitochondria.",
    "detail": "OPTN sits at the exact junction where this disease turns on itself — the same protein that amplifies interferon signalling is the one needed to clear the damaged mitochondria producing the ligands.",
    "refs": [
      "betrancourt2026"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q96CV9",
      "ensembl": "ENSG00000123240",
      "hgnc": "HGNC:17142"
    }
  },
  {
    "id": "nemo",
    "label": "NEMO",
    "full": "NF-κB essential modulator (IKKγ)",
    "compartment": "cytosol",
    "klass": "adaptor",
    "pathways": [
      "nfkb",
      "ankib1"
    ],
    "pos": [
      -2,
      -10,
      26
    ],
    "lod": 1,
    "evidence": "G",
    "summary": "Regulatory subunit of the IKK complex; ubiquitin-chain receptor and ANKIB1 K11-Ub substrate.",
    "samhd1": "NEMO is an ANKIB1 K11-Ub substrate named in Betrancourt 2026 (see the ankib1 node). Proposed, not shown: that loss of SAMHD1's NF-κB-suppressive function leaves NEMO constitutively primed. HYPOTHESIS (grade I, 2026-11-22): no paper links SAMHD1 loss to ANKIB1 activity or K11 loading; see the ankib1 node.",
    "refs": [
      "wang2018",
      "betrancourt2026"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q9Y6K9",
      "ensembl": "ENSG00000269335",
      "hgnc": "HGNC:5961"
    }
  },
  {
    "id": "tbk1",
    "label": "TBK1",
    "full": "TANK-binding kinase 1",
    "compartment": "cytosol",
    "klass": "kinase",
    "pathways": [
      "cgas-sting",
      "rlr-mavs",
      "tlr",
      "ankib1"
    ],
    "pos": [
      12,
      26,
      22
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "The master switch linking every upstream sensor to IRF3/IRF7 transactivation. Trans-autophosphorylates at Ser172.",
    "detail": "TBK1 activation requires clustering on a scaffold, not simple ligand binding — which is precisely why K11-Ub priming of the scaffold components is a gain-control mechanism rather than an on/off switch.",
    "samhd1": "p-TBK1(Ser172) is unaffected by JAK1 inhibition, making it the cleanest pharmacologic separator across the study arms: it moves with amlexanox (Arms 5–6) and not with upadacitinib (Arm 2).",
    "drugs": [
      "amlexanox"
    ],
    "refs": [
      "betrancourt2026",
      "doc10arm",
      "reilly2013"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "kinetics": {
      "p_Ser172_turnover_s": 3.4,
      "amlexanox_IC50_uM": 5.6
    },
    "db_xrefs": {
      "uniprot": "Q9UHD2",
      "ensembl": "ENSG00000183735",
      "hgnc": "HGNC:11584",
      "chembl": "CHEMBL5408"
    }
  },
  {
    "id": "ikke",
    "label": "IKKε",
    "full": "Inhibitor of κB kinase ε (IKBKE)",
    "compartment": "cytosol",
    "klass": "kinase",
    "pathways": [
      "cgas-sting",
      "rlr-mavs",
      "ankib1",
      "metabolic"
    ],
    "pos": [
      24,
      28,
      16
    ],
    "lod": 1,
    "evidence": "S",
    "summary": "TBK1 paralogue; the dominant IRF7 kinase and an independent driver of metabolic inflammation.",
    "detail": "Reilly et al. showed TBK1/IKKε inhibition improves obesity-related metabolic dysfunction — which is why amlexanox lands on both the interferon and the metabolic arms of this phenotype at once.",
    "samhd1": "SAMHD1 occupies IRF7's inhibitory domain and physically prevents IKKε-mediated phosphorylation. Haploinsufficiency removes that block, so IKKε phosphorylates IRF7 constitutively.",
    "drugs": [
      "amlexanox"
    ],
    "refs": [
      "espada2023",
      "reilly2013",
      "bjork2025"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q14164",
      "ensembl": "ENSG00000263528",
      "hgnc": "HGNC:14552",
      "chembl": "CHEMBL3529"
    }
  },
  {
    "id": "irf3",
    "label": "IRF3",
    "full": "Interferon regulatory factor 3",
    "compartment": "cytosol",
    "klass": "tf",
    "pathways": [
      "cgas-sting",
      "rlr-mavs",
      "tlr"
    ],
    "pos": [
      -2,
      16,
      6
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "Constitutively expressed first-wave IFN transcription factor. Phosphorylation → dimerisation → nuclear import.",
    "detail": "IRF3 drives IFN-β (IFNB1) and a subset of ISGs directly, without needing new protein synthesis — it is the immediate response. It also drives SAMHD1 transcription, closing a normally protective loop.",
    "samhd1": "The IRF3→SAMHD1 induction arm is the therapeutic \"upward\" direction (Arms 3–4). It is also the reason amlexanox carries a genome-stability tradeoff: suppressing IRF3 lowers SAMHD1 transcription in a cell that is already haploinsufficient.",
    "refs": [
      "yang2016irf3",
      "doc10arm"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q14653",
      "ensembl": "ENSG00000126456",
      "hgnc": "HGNC:6118"
    }
  },
  {
    "id": "irf7",
    "label": "IRF7",
    "full": "Interferon regulatory factor 7 — the amplification-loop factor",
    "compartment": "cytosol",
    "klass": "tf",
    "pathways": [
      "cgas-sting",
      "tlr",
      "metabolic"
    ],
    "pos": [
      -10,
      4,
      16
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "The second-wave amplifier: itself an ISG, so once interferon starts, IRF7 rises and drives more interferon.",
    "detail": "IRF7 is the master regulator of the IFN-α subtypes. Because IRF7 is interferon-inducible, IRF3 → IFN-β → IFNAR → IRF7 → IFN-α is a positive-feedback amplifier with no intrinsic ceiling except its brakes.",
    "samhd1": "SAMHD1 physically occupies IRF7's inhibitory domain. This is Brake 1 of the four failed brakes: haploinsufficiency removes IRF7 restraint, giving constitutive second-wave interferon. IRF7 also transactivates MCP-1 SPECIFICALLY in visceral adipocytes — the mechanistic link from an immune gene to android-pattern adiposity and diet-refractory steatosis.",
    "refs": [
      "espada2023",
      "kuroda2020",
      "li2013irf7",
      "docConcept"
    ],
    "evidence_tier": "L3_cell_line",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "Q92985",
      "ensembl": "ENSG00000185507",
      "hgnc": "HGNC:6122"
    }
  },
  {
    "id": "ikk",
    "label": "IKKβ",
    "full": "Inhibitor of κB kinase beta (IKBKB) — the canonical catalytic subunit",
    "compartment": "cytosol",
    "klass": "kinase",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -8,
      -14,
      22
    ],
    "lod": 1,
    "evidence": "G",
    "summary": "Phosphorylates IκBα on Ser32/36, marking it for K48-Ub and proteasomal destruction. The canonical arm runs through here; IKKα carries the non-canonical one.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "O14920",
      "ensembl": "ENSG00000104365",
      "hgnc": "HGNC:5960"
    }
  },
  {
    "id": "ikba",
    "label": "IκBα",
    "full": "Nuclear factor of κB inhibitor alpha (NFKBIA)",
    "compartment": "cytosol",
    "klass": "structure",
    "pathways": [
      "nfkb"
    ],
    "pos": [
      -16,
      -10,
      18
    ],
    "lod": 2,
    "evidence": "G",
    "summary": "Masks the NF-κB nuclear localisation signal. Its degradation is the licensing step for NF-κB nuclear entry.",
    "detail": "IκBα is itself an NF-κB target gene, giving the pathway its classic oscillatory negative feedback — oscillation that a constitutively driven system flattens into a plateau.",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "P25963",
      "ensembl": "ENSG00000100906",
      "hgnc": "HGNC:7797"
    }
  },
  {
    "id": "nfkb",
    "label": "NF-κB p65/p50",
    "full": "Nuclear factor κB — RelA/p50 heterodimer",
    "compartment": "cytosol",
    "klass": "tf",
    "pathways": [
      "nfkb",
      "inflammasome"
    ],
    "pos": [
      -20,
      -18,
      12
    ],
    "lod": 1,
    "evidence": "S",
    "key": true,
    "summary": "Drives the NLRP3 priming signal (NLRP3 + pro-IL-1β transcription), IL-6, IL-23, TNF-α and IκBα.",
    "detail": "NF-κB is signal 1 of the two-signal inflammasome model. Without it, NLRP3 and pro-IL-1β are not present in sufficient quantity for signal 2 to matter.",
    "samhd1": "SAMHD1 suppresses innate immune responses by inhibiting the NF-κB pathway directly. Its loss is Brake 4 of the four failed brakes — de-suppressed IKK gives IL-1β/IL-23 → Th17 → the psoriatic arthritis axis.",
    "refs": [
      "wang2018",
      "swanson2019",
      "docConcept"
    ],
    "evidence_tier": "L4_primary_human",
    "evidenceTierNote": "Fixed 2026-09-15 (cell_context audit tier-reconciliation cleanup): upgraded L3_cell_line -> L4_primary_human -- wang2018/Chen2018 (THP-1 + primary human monocyte-derived macrophages) already supports this exact tier on nfkb.js's nfkb-targets node, which cites the same wang2018+swanson2019 pair. This file's own audit (PR #125) had left it at L3_cell_line before nfkb.js's later audit (PR #133) established the correct tier on the shared citation; queued in the handoff as a reconciliation follow-up, now resolved.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_xrefs": {
      "uniprot": "P19838",
      "ensembl": "ENSG00000109320",
      "hgnc": "HGNC:7794"
    }
  }
];

export const edges = [
  {
    "from": "cgas",
    "to": "cgamp",
    "kind": "produce",
    "label": "ATP + GTP → 2′3′-cGAMP",
    "pathways": [
      "cgas-sting"
    ],
    "evidence": "G",
    "loop": "A",
    "refs": [
      "ablasser2013"
    ],
    "evidence_tier": "L3_cell_line",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "cgamp",
    "to": "sting",
    "kind": "activate",
    "label": "binds CDN pocket, closes lid",
    "pathways": [
      "cgas-sting"
    ],
    "evidence": "G",
    "loop": "A",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "sting",
    "to": "sting-golgi",
    "kind": "translocate",
    "label": "ER → ERGIC → Golgi trafficking",
    "pathways": [
      "cgas-sting"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "compartment_translocation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "sting-golgi",
    "to": "tbk1",
    "kind": "activate",
    "label": "CTT recruits TBK1",
    "pathways": [
      "cgas-sting"
    ],
    "evidence": "G",
    "loop": "A",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "sting",
    "to": "tbk1",
    "kind": "activate",
    "label": "STING–TBK1 scaffold",
    "pathways": [
      "cgas-sting"
    ],
    "evidence": "G",
    "loop": "A",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0028): refs zhong2008, chen2011 (PMID 18818105, 22000020) from reactome,signor (phosphorylation,physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "zhong2008",
      "chen2011"
    ]
  },
  {
    "from": "sting",
    "to": "nemo",
    "kind": "activate",
    "label": "STING → NF-κB branch",
    "pathways": [
      "cgas-sting",
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "dsrna-cyt",
    "to": "mda5",
    "kind": "sense",
    "label": "long duplex → cooperative filament",
    "pathways": [
      "rlr-mavs",
      "retro"
    ],
    "evidence": "S",
    "refs": [
      "maharana2022"
    ],
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit follow-up): schumann2023 replaced with maharana2022 -- this edge represents dsRNA released from condensates becoming available to MDA5, which is maharana2022's finding, not schumann2023's (which has no condensate content). Note this citation covers the release/availability step, not the classical cooperative-filament-nucleation biophysics itself (Peisley/Hur-lab structural work, not cited in this atlas) -- flagged rather than left silently uncited.",
    "evidence_tier": "L3_cell_line",
    "interaction_type": "nucleic_acid_sensing",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "dsrna-cyt",
    "to": "rigi",
    "kind": "sense",
    "label": "5′ppp blunt end",
    "pathways": [
      "rlr-mavs"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "nucleic_acid_sensing",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "mtdsrna",
    "to": "mda5",
    "kind": "sense",
    "label": "mito dsRNA escape (stressor S5)",
    "pathways": [
      "rlr-mavs",
      "mito"
    ],
    "evidence": "I",
    "refs": [
      "docSiege"
    ],
    "evidence_tier": "L1_in_silico",
    "interaction_type": "nucleic_acid_sensing",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "lgp2",
    "to": "mda5",
    "kind": "activate",
    "label": "tunes filament nucleation",
    "pathways": [
      "rlr-mavs"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "mda5",
    "to": "mavs",
    "kind": "activate",
    "label": "CARD–CARD prion-like seeding",
    "pathways": [
      "rlr-mavs"
    ],
    "evidence": "S",
    "refs": [
      "espada2023"
    ],
    "evidence_tier": "L3_cell_line",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "rigi",
    "to": "mavs",
    "kind": "activate",
    "label": "CARD–CARD seeding",
    "pathways": [
      "rlr-mavs"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0034): refs seth2005, xu2005 (PMID 16125763, 16153868) from reactome,signor (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "seth2005",
      "xu2005"
    ]
  },
  {
    "from": "mda5",
    "to": "mavs-perox",
    "kind": "activate",
    "label": "peroxisomal platform — fast, IFN-independent ISGs",
    "pathways": [
      "rlr-mavs"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "mavs",
    "to": "traf3",
    "kind": "activate",
    "pathways": [
      "rlr-mavs"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0052): refs oganesyan2005, kayagaki2007 (PMID 16306936, 17991829) from reactome (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "oganesyan2005",
      "kayagaki2007"
    ]
  },
  {
    "from": "mavs",
    "to": "traf6",
    "kind": "activate",
    "pathways": [
      "rlr-mavs",
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0063): refs xu2005 (PMID 16153868) from reactome (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "xu2005"
    ]
  },
  {
    "from": "mavs-perox",
    "to": "traf3",
    "kind": "activate",
    "pathways": [
      "rlr-mavs"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "traf3",
    "to": "tbk1",
    "kind": "activate",
    "label": "K63-Ub scaffolding",
    "pathways": [
      "rlr-mavs",
      "tlr"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0014): refs fitzgerald2003, hemmi2004 (PMID 12692549, 15210742) from reactome,signor (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "fitzgerald2003",
      "hemmi2004"
    ]
  },
  {
    "from": "traf3",
    "to": "ikke",
    "kind": "activate",
    "pathways": [
      "rlr-mavs"
    ],
    "evidence": "S",
    "refs": [
      "espada2023"
    ],
    "evidence_tier": "L3_cell_line",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "traf6",
    "to": "ikk",
    "kind": "activate",
    "label": "K63-Ub → TAK1 → IKK",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "tlr3",
    "to": "trif",
    "kind": "activate",
    "label": "TIR–TIR, TRIF-exclusive",
    "pathways": [
      "tlr"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0041): refs yamamoto2003, jiang2004 (PMID 12855817, 14982987) from reactome (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "yamamoto2003",
      "jiang2004"
    ]
  },
  {
    "from": "tlr4",
    "to": "trif",
    "kind": "activate",
    "label": "after endocytosis (TRAM-dependent)",
    "pathways": [
      "tlr"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0038): refs yamamoto2003, piao2009 (PMID 12855817, 19656901) from reactome,signor (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "yamamoto2003",
      "piao2009"
    ]
  },
  {
    "from": "tlr4",
    "to": "myd88",
    "kind": "activate",
    "label": "surface, MAL-dependent",
    "pathways": [
      "tlr",
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0019): refs wesche1997, dunne2003 (PMID 9430229, 12888566) from reactome,signor (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "wesche1997",
      "dunne2003"
    ]
  },
  {
    "from": "tlr7",
    "to": "myd88",
    "kind": "activate",
    "pathways": [
      "tlr"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico. | Curated-database fill 2026-11-11 (CP-0045): refs wesche1997, lin2010 (PMID 9430229, 20485341) from reactome (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): matches the tlr7/myd88 nodes' own cell_context (no T-cell basis in this atlas's TLR7 vocabulary) -- cd4_tcell dropped, dendritic_cell added.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "refs": [
      "wesche1997",
      "lin2010"
    ]
  },
  {
    "from": "tlr9",
    "to": "myd88",
    "kind": "activate",
    "pathways": [
      "tlr"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico. | Curated-database fill 2026-11-11 (CP-0035): refs wesche1997, chockalingam2008 (PMID 9430229, 19079358) from reactome,signor (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): matches the tlr9/myd88 nodes' own cell_context -- cd4_tcell dropped, dendritic_cell added.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "refs": [
      "wesche1997",
      "chockalingam2008"
    ]
  },
  {
    "from": "myd88",
    "to": "irak14",
    "kind": "activate",
    "label": "Myddosome assembly",
    "pathways": [
      "tlr"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico. | Curated-database fill 2026-11-11 (CP-0002): refs wesche1997, knop1999 (PMID 9430229, 10217414) from reactome,signor (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): matches the myd88/irak14 nodes' own cell_context -- cd4_tcell dropped, dendritic_cell added.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "refs": [
      "wesche1997",
      "knop1999"
    ]
  },
  {
    "from": "irak14",
    "to": "traf6",
    "kind": "activate",
    "pathways": [
      "tlr",
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): zero refs -- config.js caps a zero-refs entry at L1_in_silico. | Curated-database fill 2026-11-11 (CP-0005): refs cao1996, burns1998 (PMID 8837778, 9575168) from reactome,signor (physical association,ubiquitination); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): matches its own source node (irak14) -- cd4_tcell dropped, dendritic_cell added, for consistency with irak14's other outgoing edge (->irf7) since this node's own cell_context no longer carries cd4_tcell at all.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ],
    "refs": [
      "cao1996",
      "burns1998"
    ]
  },
  {
    "from": "irak14",
    "to": "irf7",
    "kind": "phos",
    "label": "IRAK1 → IRF7 (pDC burst)",
    "pathways": [
      "tlr"
    ],
    "evidence": "G",
    "refs": [
      "uematsu2005"
    ],
    "evidence_tier": "L3_cell_line",
    "interaction_type": "kinase_phosphorylation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): this edge's own label says 'pDC burst' and its citation (uematsu2005) is a pDC-specific IFN-alpha induction paper -- cd4_tcell dropped, dendritic_cell added.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell"
    ]
  },
  {
    "from": "ll37",
    "to": "ll37-dna",
    "kind": "bind",
    "label": "condenses self-DNA into nuclease-resistant aggregates",
    "pathways": [
      "tlr"
    ],
    "evidence": "G",
    "refs": [
      "lande2007"
    ],
    "evidence_tier": "L3_cell_line",
    "interaction_type": "allosteric_binding",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): matches the ll37/ll37-dna nodes -- lande2007 is pDC-specific, narrowed from the generic myeloid+cd4_tcell template to dendritic_cell only.",
    "cell_context": [
      "dendritic_cell"
    ]
  },
  {
    "from": "ll37-dna",
    "to": "tlr9",
    "kind": "sense",
    "label": "the conversion step — self-DNA alone is NOT a TLR9 agonist, the complex is",
    "pathways": [
      "tlr"
    ],
    "evidence": "G",
    "refs": [
      "lande2007"
    ],
    "evidence_tier": "L3_cell_line",
    "interaction_type": "nucleic_acid_sensing",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): matches the ll37/ll37-dna nodes -- lande2007 is pDC-specific, and human TLR9 is itself pDC/B-cell restricted. Narrowed to dendritic_cell only.",
    "cell_context": [
      "dendritic_cell"
    ]
  },
  {
    "from": "trif",
    "to": "traf3",
    "kind": "activate",
    "pathways": [
      "tlr"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0042): refs oganesyan2005, tseng2009 (PMID 16306936, 19898473) from reactome (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "oganesyan2005",
      "tseng2009"
    ]
  },
  {
    "from": "trif",
    "to": "traf6",
    "kind": "activate",
    "pathways": [
      "tlr",
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0037): refs cussonhermance2005, lamothe2006 (PMID 16115877, 17135271) from reactome,signor (functional association,physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "cussonhermance2005",
      "lamothe2006"
    ]
  },
  {
    "from": "ankib1",
    "to": "k11ub",
    "kind": "produce",
    "label": "assembles K11-linked chains",
    "pathways": [
      "ankib1"
    ],
    "evidence": "G",
    "loop": "ankib1",
    "refs": [
      "betrancourt2026"
    ],
    "evidence_tier": "L3_cell_line",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "k11ub",
    "to": "sting",
    "kind": "ubiq",
    "label": "substrate 1 — primes STING",
    "pathways": [
      "ankib1"
    ],
    "evidence": "G",
    "loop": "ankib1",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "ubiquitin_conjugation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "k11ub",
    "to": "trif",
    "kind": "ubiq",
    "label": "substrate 2 — primes TRIF",
    "pathways": [
      "ankib1"
    ],
    "evidence": "G",
    "loop": "ankib1",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "ubiquitin_conjugation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "k11ub",
    "to": "nemo",
    "kind": "ubiq",
    "label": "substrate 3 — primes NEMO",
    "pathways": [
      "ankib1"
    ],
    "evidence": "G",
    "loop": "ankib1",
    "evidence_tier": "L1_in_silico",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.)",
    "interaction_type": "ubiquitin_conjugation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "k11ub",
    "to": "optn",
    "kind": "bind",
    "label": "OPTN reads the K11 mark via its UBAN domain (recruitment, not a substrate event)",
    "pathways": [
      "ankib1"
    ],
    "evidence": "G",
    "loop": "ankib1",
    "evidence_tier": "L1_in_silico",
    "interaction_type": "ubiquitin_reader_recruitment",
    "evidenceTierNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit + follow-up): zero refs, so capped at L1_in_silico per config.js's own rule. Separately, this edge previously modeled OPTN as ANKIB1's fourth K11-Ub substrate ('substrate 4 — primes OPTN', kind ubiq, interaction_type ubiquitin_conjugation). Per betrancourt2026's own abstract, OPTN is instead RECRUITED by the K11 chains already on STING/TRIF/NEMO, and that recruitment is what enables TBK1/IRF3 activation -- a reader event, not a conjugation event. Kind/label/interaction_type corrected accordingly; see the ankib1 node for the renumbered substrate count (four, not five). | OPEN 2026-11-21: the full text of betrancourt2026 also names OPTN as an ANKIB1 substrate (ubiquitination of NEMO and OPTN is impaired without ANKIB1), in addition to OPTN being recruited by the K11 chains. Left as a reader edge pending a decision on adding a ubiquitination edge; For OPTN itself, DUB profiling (Fig. 5c) suggests mainly K63-Ub with some K11-Ub (modest Cezanne effect); direct K11-linkage-specific pulldown evidence is shown explicitly for TRIF only.",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "k11ub",
    "to": "ankib1",
    "kind": "ubiq",
    "sign": 0,
    "signNote": "ANKIB1 auto-ubiquitination, with its consequence (degradation or not) explicitly not modelled. A + closed an ankib1 → k11ub → ankib1 self-amplifying loop that no source shows (issue #181).",
    "label": "substrate 4 — auto-ubiquitination (degradation not shown)",
    "pathways": [
      "ankib1"
    ],
    "evidence": "G",
    "loop": "ankib1",
    "bend": 0.4,
    "refs": [
      "betrancourt2026",
      "doc10arm"
    ],
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Renumbered 2026-09-13 (sensing.js literature audit follow-up) from 'substrate 5' to 'substrate 4' -- OPTN (the old substrate 4) is a K11-mark reader, not a fifth substrate; see the k11ub->optn edge and the ankib1 node. | Corrected 2026-11-21 (full text of betrancourt2026): this edge's label previously read 'AUTO-ubiquitination → proteasomal self-destruction'. The paper shows constitutive and stimulation-induced ANKIB1 auto-ubiquitination (lost with the RING1 catalytic mutant) but never shows ANKIB1 being degraded; the self-destruction reading is an inference (grade I).",
    "interaction_type": "ubiquitin_conjugation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "ankib1",
    "to": "mavs",
    "kind": "degrade",
    "label": "K48-linked ubiquitination of MAVS at K311 (identified with the K311R mutant) → proteasomal degradation; dampens RLR signalling (contested)",
    "pathways": [
      "ankib1",
      "rlr-mavs"
    ],
    "evidence": "G",
    "loop": "ankib1",
    "refs": [
      "liu2024",
      "betrancourt2026"
    ],
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Added 2026-11-21. liu2024 (Cell Rep 43:114687; abstract only read) reports HEK293 cells and mouse knockout, so L3 floor. betrancourt2026 (full text read) found ANKIB1 dispensable for RIG-I–MAVS signalling and detected no MAVS degradation, so this edge is contested. It is a different linkage (K48), substrate (MAVS) and pathway (RLR) from the K11 edges above and must not be merged with them.",
    "interaction_type": "ubiquitination_degradation",
    "detail": "Liu 2024: ANKIB1 binds MAVS and enhances K48-linked polyubiquitination at MAVS K311 (identified with the K311R mutant), causing proteasomal degradation of MAVS; ANKIB1 deficiency raises RLR-induced type-I interferon and pro-inflammatory factors and improves antiviral immunity in vivo. Opposite in direction to the K11 arm, where ANKIB1 drives interferon via OPTN–TBK1–IRF3.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "cellContextNote": "Added 2026-11-21: set to this atlas's default myeloid list (the disease population modelled); liu2024's own cell systems are HEK293 and mouse, read at abstract level only."
  },
  {
    "from": "optn",
    "to": "tbk1",
    "kind": "activate",
    "label": "OPTN recruits TBK1 to the scaffold",
    "pathways": [
      "ankib1"
    ],
    "evidence": "G",
    "loop": "ankib1",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0031): refs mankouri2010, gleason2011 (PMID 20174559, 21862579) from reactome,signor (phosphorylation,physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "mankouri2010",
      "gleason2011"
    ]
  },
  {
    "from": "tbk1",
    "to": "irf3",
    "kind": "phos",
    "label": "Ser386/396 → dimerisation",
    "pathways": [
      "cgas-sting",
      "rlr-mavs",
      "tlr"
    ],
    "evidence": "G",
    "loop": "A",
    "refs": [
      "sharma2003",
      "mori2004irf3",
      "servant2003",
      "mcwhirter2003"
    ],
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Was L1_in_silico with only an unsourced STRING score; sharma2003, mori2004irf3, servant2003 and mcwhirter2003 (Tbk1-/- MEFs) establish the mechanism and the Ser386/396 sites, all in human cell lines/mouse MEFs -- none SAMHD1-specific, hence evidence 'G' not 'S' (corrected 2026-09-12 per literature-agent review; the initial fix wrongly kept 'S').",
    "interaction_type": "kinase_phosphorylation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_scores": {
      "string_combined": 0.999,
      "string_experimental": 0.927,
      "string_database": 0.9
    }
  },
  {
    "from": "tbk1",
    "to": "irf7",
    "kind": "phos",
    "pathways": [
      "cgas-sting",
      "tlr"
    ],
    "evidence": "G",
    "refs": [
      "sharma2003",
      "lin2000irf7"
    ],
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Was L1_in_silico with only an unsourced STRING score (string_experimental 0.331 is notably weak vs tbk1->irf3's 0.927 -- kept visible rather than hidden behind the combined score). sharma2003 + lin2000irf7 (human IRF7 Ser477/Ser479 phospho-acceptor sites) establish the mechanism in human cell lines -- none SAMHD1-specific, hence 'G' not 'S' (corrected 2026-09-12 per literature-agent review; the initial fix wrongly kept 'S').",
    "interaction_type": "kinase_phosphorylation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "db_scores": {
      "string_combined": 0.992,
      "string_experimental": 0.331,
      "string_database": 0.9
    }
  },
  {
    "from": "ikke",
    "to": "irf7",
    "kind": "phos",
    "label": "dominant IRF7 kinase — blocked by SAMHD1 in health",
    "pathways": [
      "cgas-sting",
      "metabolic"
    ],
    "evidence": "S",
    "loop": "irf7",
    "refs": [
      "espada2023"
    ],
    "evidence_tier": "L3_cell_line",
    "interaction_type": "kinase_phosphorylation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "ikke",
    "to": "irf3",
    "kind": "phos",
    "pathways": [
      "rlr-mavs"
    ],
    "evidence": "G",
    "refs": [
      "sharma2003",
      "fitzgerald2003"
    ],
    "evidence_tier": "L3_cell_line",
    "interaction_type": "kinase_phosphorylation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ]
  },
  {
    "from": "nemo",
    "to": "ikk",
    "kind": "activate",
    "label": "ubiquitin-chain-dependent IKK activation",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0009): refs krappmann2000, gil2001 (PMID 10893415, 11313968) from reactome,signor (phosphorylation,physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "krappmann2000",
      "gil2001"
    ]
  },
  {
    "from": "ikk",
    "to": "ikba",
    "kind": "phos",
    "sign": -1,
    "signNote": "IKK phosphorylates IκBα at Ser32/36, which marks it for K48 ubiquitination and proteasomal destruction, so the phosphorylation LOWERS IκBα. Read with ikba ⊣ nfkb, IKK raises NF-κB, as canonical signalling requires (issue #181).",
    "label": "Ser32/36 → K48-Ub → proteasome",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0017): refs didonato1997, li1997 (PMID 9252186, 9315679) from reactome,signor (enzymatic reaction,phosphorylation); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "kinase_phosphorylation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "didonato1997",
      "li1997"
    ]
  },
  {
    "from": "ikba",
    "to": "nfkb",
    "kind": "inhibit",
    "label": "masks NLS until degraded",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0022): refs beg1992, baldi1996 (PMID 1340770, 8550590) from reactome,signor (physical association); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "allosteric_suppression",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "beg1992",
      "baldi1996"
    ]
  },
  {
    "from": "ikk",
    "to": "nfkb",
    "kind": "activate",
    "label": "releases p65/p50",
    "pathways": [
      "nfkb"
    ],
    "evidence": "G",
    "evidence_tier": "L3_cell_line",
    "evidenceTierNote": "Fixed 2026-09-14 (cell_context topical-fit literature audit follow-up): zero refs -- config.js caps a zero-refs entry at L1_in_silico. (Tier already correct; this note documents why, closing a gap Jules PR review caught on ifn.js and that also applied here.) | Curated-database fill 2026-11-11 (CP-0013): refs didonato1997, heissmeyer1999 (PMID 9252186, 10469655) from reactome,signor (enzymatic reaction,phosphorylation); Sol and DeepSeek both kept it. evidence_tier L1_in_silico -> L3_cell_line from the cited papers' MeSH (cell/animal system); a floor until someone reads the methods.",
    "interaction_type": "catalytic_activation",
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): dendritic_cell added to converge with this edge's own endpoint nodes, which already carried it -- the prior node/edge split was a batch-authoring artifact (identical-citation node/edge pairs, e.g. lande2007's ll37/ll37-dna nodes vs their edges, disagreed with no mechanistic reason). See analysis/handoffs/HANDOFF_2026-09-12_cell_context_topical_fit_audit.md.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "dendritic_cell",
      "cd4_tcell"
    ],
    "refs": [
      "didonato1997",
      "heissmeyer1999"
    ]
  },
  {
    "from": "fork",
    "to": "sting-nuclear",
    "kind": "drive",
    "label": "Replication stress drives nuclear/chromatin STING accumulation, cGAMP-independent (demonstrated in fibroblasts/U2OS; myeloid cell-context is atlas extrapolation, not directly tested)",
    "pathways": [
      "genome",
      "cgas-sting"
    ],
    "evidence": "S",
    "evidence_tier": "L3_cell_line",
    "interaction_type": "catalytic_activation",
    "refs": [
      "teodorocastro2026"
    ],
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "ipsc"
    ]
  },
  {
    "from": "sting-nuclear",
    "to": "isg-set",
    "kind": "drive",
    "label": "CANDIDATE non-canonical association between nuclear/chromatin STING and residual ISG activation (p-STAT1, ISG15, RIG-I), observed alongside absent p-TBK1/p-IRF3 -- the direct causal intermediary remains unresolved",
    "pathways": [
      "cgas-sting",
      "isg"
    ],
    "evidence": "I",
    "evidence_tier": "L3_cell_line",
    "interaction_type": "non_canonical_signaling",
    "detail": "Graded I deliberately: the source paper (fibroblasts/U2OS only) shows this ISG pattern co-occurring with nuclear STING accumulation, not a demonstrated mechanistic chain to it. Do not read `drive` here as established causation -- it is the closest available edge kind for a candidate/proposed association, not a claim the intermediary step is proven. Cell context (monocyte/macrophage/microglia/ipsc) is this atlas's own disease-relevant modeling target, not a tested system.",
    "refs": [
      "teodorocastro2026"
    ],
    "cellContextNote": "Fixed 2026-09-13 (cell_context topical-fit literature audit): converged to match its own source node (sting-nuclear) and sibling edge (fork->sting-nuclear), both of which use ipsc rather than dendritic_cell/cd4_tcell for the same fibroblast/U2OS-sourced, not-yet-tested-in-myeloid mechanism.",
    "cell_context": [
      "monocyte",
      "macrophage",
      "microglia",
      "ipsc"
    ]
  }
];

