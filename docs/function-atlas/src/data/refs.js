/**
 * SAMHD1 Citation & Reference Registry — 3D Atlas Data Layer
 * Primary Authoritative Source of Truth for SAMHD1 literature citations,
 * findings, and provenance metadata.
 *
 * Sibling of viz/innate-immune-3d/src/data/refs.js
 */

export const REFS_SCHEMA_VERSION = 2;

export const REFS = {
  "[1]": {
    "bibliography": {
      "short": "Starostin J et al. 2023",
      "full": "Starostin J et al. SAMHD1 compound heterozygous rare variants associated with moyamoya disease. Human Mol Genetics. 2023;32(20):3021-3031.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11700514/"
    },
    "atlas": {
      "finding": "Novel SAMHD1 mutations cause moyamoya disease without typical AGS symptoms"
    }
  },
  "[2]": {
    "bibliography": {
      "short": "Nasrallah R et al. 2023",
      "full": "Nasrallah R et al. Aicardi-Gouteres Syndrome, Type 5, with a Novel Mutation in SAMHD1. Case Rep Neurol Med. 2023;2023:6670722.",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37371788/"
    },
    "atlas": {
      "finding": "R145P mutation in SAMHD1 causes juvenile dermatomyositis and cerebral palsy"
    }
  },
  "[3]": {
    "bibliography": {
      "short": "R&D Systems 2025",
      "full": "R&D Systems. Human SAMHD1 Antibody MAB8120. Protein expression and function data. 2025.",
      "url": "https://www.rndsystems.com/products/human-samhd1-antibody-883335_mab8120"
    },
    "atlas": {
      "finding": "Commercial antibody validation for SAMHD1 protein detection and research applications",
      "flag": "vendor"
    }
  },
  "[4]": {
    "bibliography": {
      "short": "Simermeyer TL et al. 2023 - Oxidation",
      "full": "Simermeyer TL, Batalis S, Rogers LC, Zalesak OJ, Hollis T. Protein oxidation increases SAMHD1 binding ssDNA via its regulatory site. Nucleic Acids Res. 2023;51(13):7014-7033.",
      "url": "https://doi.org/10.1093/nar/gkad447",
      "doi": "10.1093/nar/gkad447",
      "pmid": "37246644"
    },
    "atlas": {
      "finding": "Oxidation (C522 sensor, then C341-C350 disulfide) raises SAMHD1 ssDNA binding about 40-fold (Kd 0.8 vs 33 uM) and overhang/fork DNA about 5-fold; ssDNA binds the A1/A2 regulatory sites of the dimer and GTP competes; oxidation occurs in S and G2/M in PC3 cells",
      "note": "Full text read 2026-11-25; earlier atlas wording (C522 sulfenic acid, 5-10 fold) corrected. Resolved 2026-09-14: author was previously stored as publisher name 'Academic OUP' and title was truncated. True source is Simermeyer TL et al., Nucleic Acids Res 2023;51(13):7014-7033 (PMID 37246644, DOI 10.1093/nar/gkad447)."
    }
  },
  "[5]": {
    "bibliography": {
      "short": "Yang J et al. 2021 - MCL",
      "full": "Yang J et al. SAMHD1 Mutations and Expression in Mantle Cell Lymphoma. Front Oncol. 2021;11:763151.",
      "url": "https://doi.org/10.3389/fonc.2021.763151",
      "doi": "10.3389/fonc.2021.763151",
      "pmid": "34976810"
    },
    "atlas": {
      "finding": "Four novel missense mutations in SAMHD1 discovered in mantle cell lymphoma patients"
    }
  },
  "[6]": {
    "bibliography": {
      "short": "Xu B et al. 2023 - SAMHD1/VDAC1, TLR4 inflammation",
      "full": "Xu B, Sui Q, Hu H, Hu X, Zhou X, Qian C, Li N. SAMHD1 Attenuates Acute Inflammation by Maintaining Mitochondrial Function in Macrophages via Interaction with VDAC1. Int J Mol Sci 2023;24(9):7888.",
      "url": "https://doi.org/10.3390/ijms24097888",
      "doi": "10.3390/ijms24097888",
      "pmid": "37175593"
    },
    "atlas": {
      "finding": "SAMHD1 interacts with VDAC1 to maintain mitochondrial function and suppress inflammation; TLR4 inhibition",
      "note": "The workbook gave the first author as 'Feng K'. Three independent sources give Xu B. This citation sits behind the VDAC1 node and most of the mitochondrial arm, so it is the single most load-bearing reference in the atlas.",
      "verifiedBy": "bib:xu_samhd1_2023 + immune-atlas:xu2023vdac1 (with PMID) + PubMed search",
      "caution": "Mouse peritoneal macrophages, and the paper discusses phosphosite T634 — MOUSE numbering, equivalent to human T592. Worth stating wherever the atlas cites it alongside the human T592 node."
    }
  },
  "[7]": {
    "bibliography": {
      "short": "Ji X et al. 2014 - Structure",
      "full": "Ji X et al. Structural basis of cellular dNTP regulation by SAMHD1. Proc Natl Acad Sci USA. 2014;111(41):E4305-E4314.",
      "url": "https://www.pnas.org/doi/10.1073/pnas.1412289111"
    },
    "atlas": {
      "finding": "Structural basis of SAMHD1 activation by GTP and dNTPs; complete regulatory mechanism"
    }
  },
  "[8]": {
    "bibliography": {
      "short": "NanoString 2021",
      "full": "NanoString Technologies. SAMHD1 suppresses innate immune responses to viral infections and inflammatory stimuli by inhibiting the NF-κB and interferon pathways. 2021.",
      "url": "https://nanostring.com/publication/samhd1-suppresses-innate-immune-responses/"
    },
    "atlas": {
      "finding": "SAMHD1 suppresses NF-κB and interferon pathways during viral infections",
      "flag": "vendor"
    }
  },
  "[9]": {
    "bibliography": {
      "short": "Coggins SA et al. 2021",
      "full": "Coggins SA et al. SAMHD1 in cancer: curse or cure? PMC. 2021;9:148.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8843919/"
    },
    "atlas": {
      "finding": "Comprehensive review of SAMHD1 tumor suppressor and oncogenic roles across cancer types"
    }
  },
  "[10]": {
    "bibliography": {
      "short": "Chen S et al. 2019 - Antiviral suppression",
      "full": "Chen S, Bonifati S, Qin Z, St Gelais C, Wu L. SAMHD1 Suppression of Antiviral Immune Responses. Trends Microbiol. 2019;27(3):254-267.",
      "url": "https://doi.org/10.1016/j.tim.2018.09.009",
      "doi": "10.1016/j.tim.2018.09.009",
      "pmid": "30336972"
    },
    "atlas": {
      "finding": "SAMHD1 suppresses antiviral immune responses through NF-κB and interferon pathway inhibition",
      "note": "Resolved 2026-09-14: author was previously stored as publisher name 'ScienceDirect'. True source is Chen S et al., Trends Microbiol 2019;27(3):254-267 (PMID 30336972, DOI 10.1016/j.tim.2018.09.009)."
    }
  },
  "[11]": {
    "bibliography": {
      "short": "Apolonio JD et al. 2023 - Breast",
      "full": "Apolonio JD et al. SAMHD1 expression is a surrogate marker of immune infiltration and predicts prognosis in breast cancer. BMC Cancer. 2023;23:850.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10899429/"
    },
    "atlas": {
      "finding": "SAMHD1 expression predicts prognosis in breast cancer through immune infiltration modulation"
    }
  },
  "[12]": {
    "bibliography": {
      "short": "Ablasser A et al. 2021",
      "full": "Ablasser A et al. STING Signaling and Sterile Inflammation. Front Immunol. 2021;12:753789.",
      "url": "https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2021.753789/full"
    },
    "atlas": {
      "finding": "STING signaling central to sterile inflammation and autoimmune diseases"
    }
  },
  "[13]": {
    "bibliography": {
      "short": "Zhang H et al. 2023 - Cancer bioRxiv",
      "full": "Zhang H et al. Multifaceted roles of SAMHD1 in cancer. bioRxiv. 2023.",
      "url": "https://www.biorxiv.org/content/10.1101/2021.07.03.451003v2.full-text"
    },
    "atlas": {
      "finding": "Systematic analysis of SAMHD1 roles across multiple cancer types using TCGA data",
      "flag": "preprint"
    }
  },
  
  "[15]": {
    "bibliography": {
      "short": "Cabello-Lobato MJ et al. 2017",
      "full": "Cabello-Lobato MJ et al. SAMHD1 Sheds Moonlight on DNA Double-Strand Break Repair. Trends Biochem Sci. 2017;42(9):681-684.",
      "url": "https://christie.openrepository.com/bitstream/handle/10541/620603/PIIS0168952517301671.pdf"
    },
    "atlas": {
      "finding": "SAMHD1 facilitates homologous recombination through CtIP recruitment to DNA breaks",
      "flag": "mirror"
    }
  },
  "[16]": {
    "bibliography": {
      "short": "Chen S et al. 2018 - SAMHD1 suppresses NF-κB and IFN",
      "full": "Chen S, Bonifati S, Qin Z, St Gelais C, Wu L. SAMHD1 suppresses innate immune responses to viral infections and inflammatory stimuli by inhibiting the NF-κB and interferon pathways. Proc Natl Acad Sci USA. 2018;115(16):E3798-E3807.",
      "url": "https://doi.org/10.1073/pnas.1801213115",
      "doi": "10.1073/pnas.1801213115"
    },
    "atlas": {
      "finding": "SAMHD1 suppresses NF-κB and interferon pathways through direct protein interactions",
      "note": "The workbook gave the first author as 'Zhao K'. The bib entry for the same DOI gives Chen. Single-source correction — confirm against PubMed before treating the surname as settled; the DOI itself is not in doubt.",
      "verifiedBy": "bib:chen_samhd1_2018"
    }
  },
  
  
  
  "[20]": {
    "bibliography": {
      "short": "Shoshan-Barmatz V et al. 2020",
      "full": "Shoshan-Barmatz V et al. VDAC1 at the Intersection of Cell Metabolism, Apoptosis, and Diseases. Biomolecules. 2020;10(11):1485.",
      "url": "https://doi.org/10.3390/biom10111485",
      "doi": "10.3390/biom10111485",
      "pmid": "33114780"
    },
    "atlas": {
      "finding": "VDAC1 central role in cell metabolism, apoptosis, and disease pathogenesis",
      "note": "Was linked to a semanticscholar PDF mirror. DOI recovered from the bib without leaving the repository.",
      "verifiedBy": "bib:shoshan-barmatz_vdac1_2020 (title and journal both match: Biomolecules)"
    }
  },
  "[21]": {
    "bibliography": {
      "short": "Jang S et al. 2025 - Multifaceted",
      "full": "Jang S et al. The multifaceted nature of SAMHD1-mediated viral restriction. PMC. 2025;PMC12090746.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12090746/"
    },
    "atlas": {
      "finding": "K580 acetylation crucial for SAMHD1 dNTPase-independent antiviral restriction"
    }
  },
  "[22]": {
    "bibliography": {
      "short": "Rehwinkel J et al. 2023",
      "full": "Rehwinkel J et al. Deficiency for SAMHD1 activates MDA5 in a cGAS/STING-dependent manner. J Exp Med. 2023;220(1):e20220829.",
      "url": "https://rupress.org/jem/article/220/1/e20220829/213670/"
    },
    "atlas": {
      "finding": "SAMHD1 deficiency activates MDA5 through cGAS/STING pathway priming"
    }
  },
  "[23]": {
    "bibliography": {
      "short": "Shoshan-Barmatz V 2017 - VDAC1",
      "full": "Shoshan-Barmatz V et al. VDAC1 as a Player in Mitochondria-Mediated Apoptosis and Target for Modulating Apoptosis. PubMed. 2017.",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28618997/"
    },
    "atlas": {
      "finding": "VDAC1 oligomerization key step in mitochondria-mediated apoptosis pathway"
    }
  },
  "[24]": {
    "bibliography": {
      "short": "Yang C et al. 2024 - K580",
      "full": "Yang C et al. Acetylation of SAMHD1 at lysine 580 is crucial for blocking HIV-1. mBio. 2024;e01958-24.",
      "url": "https://journals.asm.org/doi/10.1128/mbio.01958-24"
    },
    "atlas": {
      "finding": "K580 acetylation essential for SAMHD1 HIV-1 restriction independent of dNTPase activity"
    }
  },
  "[25]": {
    "bibliography": {
      "short": "Halldén E et al. 2025 - Prostate",
      "full": "Halldén E, et al. Assessing the contribution of rare protein-coding germline variants to prostate cancer risk and severity. Nature Communications. 2025;16:944.",
      "url": "https://doi.org/10.1038/s41467-025-56944-1",
      "doi": "10.1038/s41467-025-56944-1"
    },
    "atlas": {
      "finding": "Meta-analysis of 37,184 prostate cancer cases confirms SAMHD1 as hereditary cancer gene with OR=2.02 [1.65-2.45]"
    }
  },
  "[26]": {
    "bibliography": {
      "short": "Lu J et al. 2024 - Prostate medRxiv",
      "full": "Lu J, et al. Characterising the contribution of rare protein-coding germline variants to prostate cancer risk and severity. medRxiv. 2024.",
      "url": "https://doi.org/10.1101/2024.05.10.24307164"
    },
    "atlas": {
      "finding": "Independent validation of SAMHD1 association with prostate cancer through telomere maintenance"
    }
  },
  "[27]": {
    "bibliography": {
      "short": "An S et al. 2023 - ccRCC",
      "full": "An S, et al. SAMHD1-induced endosomal FAK signaling promotes human renal clear cell carcinoma metastasis by activating Rac1-mediated lamellipodia protrusion. Experimental & Molecular Medicine. 2023;55:760-773.",
      "url": "https://doi.org/10.1038/s12276-023-00961-x",
      "doi": "10.1038/s12276-023-00961-x"
    },
    "atlas": {
      "finding": "SAMHD1 acts as oncogene in ccRCC via cortactin-FAK-Rac1 signaling and metastasis promotion"
    }
  },
  
  "[29]": {
    "bibliography": {
      "short": "Chen S et al. 2019 - Antiviral suppression (as [10])",
      "full": "Chen S, Bonifati S, Qin Z, St Gelais C, Wu L. SAMHD1 Suppression of Antiviral Immune Responses. Trends Microbiol. 2019;27(3):254-267. PMID 30336972; PMCID PMC6377309.",
      "url": "https://doi.org/10.1016/j.tim.2018.09.009",
      "doi": "10.1016/j.tim.2018.09.009",
      "pmid": "30336972"
    },
    "atlas": {
      "finding": "Details how SAMHD1 suppresses CD8+ T cell hyperactivation and prevents autoimmune responses"
    }
  },
  "[30]": {
    "bibliography": {
      "short": "Yang H et al. 2025 - BIK mBio",
      "full": "Yang H, Cheung PH, Wu L. SAMHD1 enhances HIV-1-induced apoptosis in monocytic cells via the mitochondrial pathway. mBio. 2025;16(7):e00425-25.",
      "url": "https://journals.asm.org/doi/10.1128/mbio.00425-25",
      "doi": "10.1128/mbio.00425-25"
    },
    "atlas": {
      "finding": "SAMHD1 increases BIK mRNA/protein; BIK mediates mitochondrial depolarization; monocyte vs macrophage dichotomy"
    }
  },
  
  
  "[33]": {
    "bibliography": {
      "short": "Che X, Klimas N et al. 2025 - Columbia ME/CFS",
      "full": "Che X, Ranjan A, Guo C, Zhang K, Goldsmith R, Levine S, Moneghetti KJ, Zhai Y, Ge L, Mishra N, Hornig M, Bateman L, Klimas NG, Montoya JG, Peterson DL, Klein SL, Fiehn O, Komaroff AL, Lipkin WI. Heightened innate immunity may trigger chronic inflammation, fatigue and post-exertional malaise in ME/CFS. npj Metab Health Dis. 2025;3(1):34.",
      "url": "https://doi.org/10.1038/s44324-025-00079-w",
      "doi": "10.1038/s44324-025-00079-w"
    },
    "atlas": {
      "finding": "Columbia/Lipkin study with Dr. Nancy Klimas. ME/CFS shows heightened innate immune responses with elevated IL-6, IL-1β, TNF-α, IFN-γ. LPS stimulation produces excessive cytokines, demonstrating clinical phenotypes aligned with modeled SAMHD1 insufficiency hypotheses",
      "note": "One of the two entries the PII guard flags for the reviewer term 'Klimas' — a genuine co-author, not an identifier. Left in place deliberately.",
      "verifiedBy": "bib:che_heightened_2025 (npj Metab Health Dis; title matches)"
    }
  },
  "[34]": {
    "bibliography": {
      "short": "Columbia University 2025 - Press Release",
      "full": "Columbia University Mailman School of Public Health. Overactive Immune System Seen in Patients with Chronic Fatigue Syndrome (ME/CFS). Press Release. September 2, 2025.",
      "url": "https://www.publichealth.columbia.edu/news/overactive-immune-system-seen-patients-chronic-fatigue-syndrome-me-cfs"
    },
    "atlas": {
      "finding": "Press release summarizing Columbia ME/CFS study. Heightened innate immunity, metabolic dysfunction. Authors include Nancy Klimas. Proposed therapies: metformin, IL-37, rapamycin",
      "flag": "press"
    }
  },
  "[35]": {
    "bibliography": {
      "short": "Hu S et al. 2015 - LINE-1",
      "full": "Hu S et al. SAMHD1 Inhibits LINE-1 Retrotransposition by Promoting Stress Granule Assembly. PLoS Genet. 2015;11(7):e1005367.",
      "url": "https://journals.plos.org/plosgenetics/article?id=10.1371%2Fjournal.pgen.1005367"
    },
    "atlas": {
      "finding": "SAMHD1 promotes stress granule assembly through eIF2α phosphorylation and disrupted eIF4A/eIF4G interaction; sequesters LINE-1 RNP in stress granules blocking retrotransposition; dNTPase-independent mechanism in cycling cells"
    }
  },
  "[36]": {
    "bibliography": {
      "short": "Herrmann A et al. 2018 - LINE-1 phosphorylation",
      "full": "Herrmann A, Wittmann S, Thomas D, Shepard CN, Kim B, Ferreirós N, Gramberg T. The SAMHD1-mediated block of LINE-1 retroelements is regulated by phosphorylation. Mob DNA. 2018;9:11.",
      "url": "https://doi.org/10.1186/s13100-018-0116-5",
      "doi": "10.1186/s13100-018-0116-5",
      "pmid": "29610582"
    },
    "atlas": {
      "finding": "SAMHD1 restricts LINE-1 in cell cycle-dependent manner; stress granule mechanism active when dNTPase function reduced during S-phase"
    }
  },
  "[37]": {
    "bibliography": {
      "short": "Choi J et al. 2015 - RNase",
      "full": "Choi J et al. SAMHD1 specifically restricts retroviruses through its RNase activity. Retrovirology. 2015;12:46.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4450836/"
    },
    "atlas": {
      "finding": "Reports direct RNase activity degrading retroviral genomic RNA in macrophages independent of dNTPase; reduces viral cDNA synthesis ~2-fold; specifically restricts retroviruses (FIV, F-MLV, EIAV, HIV) but not non-retro RNA viruses",
      "note": "CONTESTED, and the atlas treats the nuclease activity as unresolved rather than established. Seamon 2015 (ref [39]) found no active-site-associated nuclease activity, and Orris 2023 (ref [74]) reports <=5% ssRNA degradation in 2 h with trace E. coli nucleases detected by proteomics and no RNA density in the HD active site. This paper stands unretracted and Orris is the disputing lab, so neither side is cited here as settled. Do not harden either into a refutation."
    }
  },
  "[38]": {
    "bibliography": {
      "short": "Maharana S et al. 2022 - Mol Cell",
      "full": "Maharana S, et al. SAMHD1 controls innate immunity by regulating condensation of immunogenic self RNA. Mol Cell. 2022;82(19):3712-3728.e10. (First posted as a bioRxiv preprint, 10.1101/2022.07.12.499661, listed there under a different first author.)",
      "url": "https://doi.org/10.1016/j.molcel.2022.08.031",
      "doi": "10.1016/j.molcel.2022.08.031",
      "pmid": "36150385"
    },
    "atlas": {
      "finding": "SAMHD1 binds RNA and regulates RNA-containing condensates; loss leaves immunogenic dsRNA free and drives RIG-I-like receptor signalling and type I IFN",
      "note": "Replaces the bioRxiv preprint previously cited here; the published Mol Cell paper is already in the immune atlas as maharana2022. The earlier wording 'ssRNA-degrading RNase' is withdrawn (see Seamon 2015, no active-site-associated nuclease activity). Abstract-level summary; full text not read."
    }
  },
  "[39]": {
    "bibliography": {
      "short": "Seamon KJ et al. 2015 - ssRNA binding",
      "full": "Seamon KJ et al. SAMHD1 is a single-stranded nucleic acid binding protein with no active site-associated nuclease activity. Nucleic Acids Res. 2015;43(13):6486-6499.",
      "url": "https://academic.oup.com/nar/article/43/13/6486/2414346"
    },
    "atlas": {
      "finding": "SAMHD1 binds preferentially to ssRNA; monomeric form binds RNA while tetrameric form required for dNTPase binds weakly; ssRNA binding induces higher-order oligomeric states distinct from tetramer"
    }
  },
  
  "[41]": {
    "bibliography": {
      "short": "Yaxian L et al. 2025 - Autophagy in ulcerative colitis",
      "full": "Yaxian L, Xiaodong W, Futao M, Huizhen W, Chuansheng W, Mengdi M, Bo Y, Yida L, Xin X, Ziqing F, Mingdian L, Yuxian S, Yongxiang L. SAMHD1 deficiency disrupts macrophage autophagy-lysosomal homeostasis and promotes inflammation via the mTOR-MITF-CTSD axis in ulcerative colitis. Int J Biol Macromol. 2025;327(Pt 1):147188.",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40886983/",
      "doi": "10.1016/j.ijbiomac.2025.147188",
      "pmid": "40886983"
    },
    "atlas": {
      "finding": "Validates autophagy-lysosomal dysfunction in SAMHD1 deficiency with therapeutic implications for inflammatory diseases",
      "note": "Original entry misattributed this to 'Zeng M et al.' with a truncated title -- no author named Zeng appears anywhere in the actual 13-author list. Corrected 2026-09-11 by checking PMID 40886983 directly against PubMed; matches typst/refs.bib:yaxian_samhd1_2025 and immune-atlas:yaxian2025, both of which already had it right."
    }
  },
  "[42]": {
    "bibliography": {
      "short": "Zhang H et al. 2026 - M1/M2 NSCLC",
      "full": "Zhang H et al. SAMHD1 drives immunosuppression in non-small cell lung cancer by regulating macrophage recruitment. PMC. 2026;PMC12853542.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12853542/"
    },
    "atlas": {
      "finding": "SAMHD1 regulates macrophage polarization via DUSP6-ERK1/2 pathway; high SAMHD1 increases TAM infiltration and M1 polarization; demonstrates SAMHD1 control of M1/M2 balance affecting inflammation and tissue repair"
    }
  },
  "[43]": {
    "bibliography": {
      "short": "Kim ET et al. 2013 - HSV-1",
      "full": "Kim ET et al. SAMHD1 Restricts Herpes Simplex Virus 1 in Macrophages by Limiting DNA Replication. J Virol. 2013;87(23):12949-12956.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3838123/"
    },
    "atlas": {
      "finding": "SAMHD1 restricts HSV-1 DNA replication in differentiated macrophages through HD domain-dependent dNTP depletion; demonstrates broad DNA virus restriction beyond retroviruses"
    }
  },
  "[44]": {
    "bibliography": {
      "short": "Hollenbaugh JA et al. 2013 - DNA viruses",
      "full": "Hollenbaugh JA et al. Host Factor SAMHD1 Restricts DNA Viruses in Non-Dividing Myeloid Cells. PLoS Pathog. 2013;9(6):e1003481.",
      "url": "https://journals.plos.org/plospathogens/article?id=10.1371%2Fjournal.ppat.1003481"
    },
    "atlas": {
      "finding": "SAMHD1 restricts vaccinia virus and HSV-1 in non-dividing cells; demonstrates broad spectrum DNA virus restriction function in myeloid cells"
    }
  },
  "[45]": {
    "bibliography": {
      "short": "Rentoft M et al. 2018 - Telomere",
      "full": "Rentoft M et al. Transformation-induced stress at telomeres is counteracted through changes in the telomeric proteome including SAMHD1. PMC. 2018;PMC6238619.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6238619/"
    },
    "atlas": {
      "finding": "SAMHD1 prevents telomere breakage events working with TRF1; telomere stress induces SAMHD1 recruitment; protects telomere stability during transformation"
    }
  },
  "[46]": {
    "bibliography": {
      "short": "Guo H et al. 2023 - Telomere dGTP",
      "full": "Guo H et al. SAMHD1 restricts the deoxyguanosine triphosphate pool elevation and telomere elongation by telomerase. FASEB J. 2023;37(5):e22884.",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36934410/"
    },
    "atlas": {
      "finding": "SAMHD1 controls telomere length by restricting dGTP pools regulating telomerase processivity; deficiency causes excessive telomere lengthening and chromosome instability"
    }
  },
  "[47]": {
    "bibliography": {
      "short": "Yin X et al. 2020 - O-GlcNAc",
      "full": "Yin X et al. Hexosamine biosynthetic pathway promotes the antiviral function of SAMHD1 through O-GlcNAcylation. PMC. 2020;PMC7738853.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7738853/"
    },
    "atlas": {
      "finding": "OGT-mediated O-GlcNAcylation at Ser93 stabilizes SAMHD1 and enhances antiviral activity; glucose metabolism reprogramming drives modification; metabolic-immune crosstalk mechanism"
    }
  },
  "[48]": {
    "bibliography": {
      "short": "Haist M et al. 2022 - Metabolism TNF",
      "full": "Haist M et al. TNFα-induced metabolic reprogramming drives an intrinsic anti-viral state. PLoS Pathog. 2022;18(7):e1010722.",
      "url": "https://journals.plos.org/plospathogens/article?id=10.1371%2Fjournal.ppat.1010722"
    },
    "atlas": {
      "finding": "SAMHD1 involved in TNF-induced metabolic reprogramming; links inflammatory cytokine signaling to cellular metabolism affecting antiviral state"
    }
  },
  "[49]": {
    "bibliography": {
      "short": "Goldstone DC et al. 2011 - Nature",
      "full": "Goldstone DC, Ennis-Adeniran V, Hedden JJ, et al. HIV-1 restriction factor SAMHD1 is a deoxynucleoside triphosphate triphosphohydrolase. Nature. 2011;480(7377):379-382.",
      "url": "https://doi.org/10.1038/nature10623",
      "doi": "10.1038/nature10623",
      "pmid": "22056990"
    },
    "atlas": {
      "finding": "First crystal structure showing tetrameric assembly; identifies dNTP triphosphohydrolase activity responsible for retroviral restriction in myeloid and resting T cells"
    }
  },
  "[50]": {
    "bibliography": {
      "short": "Ji X et al. 2013 - NSMB Allostery",
      "full": "Ji X, Wu Y, Yan J, Mehrens J, Yang H, DeLucia M, Hao C, Gronenborn AM, Skowronski J, Ahn J, Xiong Y. Mechanism of allosteric activation of SAMHD1 by dGTP. Nat Struct Mol Biol. 2013;20(11):1304-1309.",
      "url": "https://doi.org/10.1038/nsmb.2692",
      "doi": "10.1038/nsmb.2692",
      "pmid": "24141705"
    },
    "atlas": {
      "finding": "Crystal structure of the tetrameric SAMHD1-dGTP complex: dGTP binding at allosteric sites promotes tetramerization of two inactive dimers and reorganises the substrate-binding pocket to give the active enzyme"
    }
  },
  "[51]": {
    "bibliography": {
      "short": "Zhu C et al. 2013 - Nat Commun",
      "full": "Zhu C, Gao W, Zhao K, Qin X, Zhang Y, Peng X, Zhang L, Dong Y, Zhang W, Li P, Wei W, Gong Y, Yu XF. Structural insight into dGTP-dependent activation of tetrameric SAMHD1 deoxynucleoside triphosphate triphosphohydrolase. Nat Commun. 2013;4:2722.",
      "url": "https://doi.org/10.1038/ncomms3722",
      "doi": "10.1038/ncomms3722",
      "pmid": "24217394"
    },
    "atlas": {
      "finding": "1.8 A crystal structure of homotetrameric SAMHD1 with dGTP/dATP; dGTP-dependent tetramer formation requires three subunits; allosteric-site mutations impair tetramer formation and dNTPase activity. NOTE: the earlier text here (a >75% collapse in the active tetramer pool at 50% monomer) is not stated in this paper; if it is a modelled result it belongs to the project's own calculation, not this citation"
    }
  },
  "[52]": {
    "bibliography": {
      "short": "Betrancourt et al. 2026 - Nat Cell Biol",
      "full": "Betrancourt A, Cinko MT, Rieser E, Walczak H. Lysine-11 ubiquitination drives type-I/III interferon induction by cGAS-STING and Toll-like receptors 3 and 4. Nat Cell Biol. 2026;28(3):608-621.",
      "url": "https://doi.org/10.1038/s41556-026-01886-z",
      "doi": "10.1038/s41556-026-01886-z",
      "pmid": "41792265"
    },
    "atlas": {
      "finding": "ANKIB1 attaches K11-linked ubiquitin to components of the TLR3 and cGAS-STING signalosomes (substrates named: TRIF, STING, NEMO, OPTN and ANKIB1 itself), facilitating OPTN recruitment and so TBK1/IRF3 activation; ANKIB1 knockout lowers type-I/III interferon induction in mice. SAMHD1 is not a reported substrate.",
      "note": "Replaced 2026-11-21. The earlier [52] entry (Rieser E et al., 'ANKIB1-mediated K11-ubiquitination of SAMHD1 potentiates STING-dependent innate immune signaling', Nat Cell Biol 2026;28(2):215-228, doi 10.1038/s41556-026-01582-y) does not resolve at Crossref and its title does not match any published paper. The paper it was meant to be is this one."
    }
  },
  "[53]": {
    "bibliography": {
      "short": "Liu D et al. 2026 - Science",
      "full": "Liu D, Zhou C, Wang X, Luo Z, Xu R, Huo S, Guo L, Luo X, Yang S, Click A, Vancil J, Barajas P, Mijares V, Baniasadi H, Yan N, Rehwinkel J, Hancks DC, Chen EH, Liang S, Zhong Z. Nucleotide metabolic rewiring enables NLRP3 inflammasome hyperactivation in obesity. Science. 2026;391(6782):eadq9006.",
      "url": "https://doi.org/10.1126/science.adq9006",
      "doi": "10.1126/science.adq9006",
      "pmid": "41538457"
    },
    "atlas": {
      "finding": "Obesity disrupts SAMHD1 in macrophages; the resulting dNTP accumulation is transported into mitochondria, drives mtDNA neosynthesis and oxidised mtDNA, and hyperactivates the NLRP3 inflammasome (IL-1β). SAMHD1 deletion promotes NLRP3 hyperactivation in zebrafish, mouse and human cells; blocking mitochondrial dNTP transport prevents it"
    }
  },
  "[54]": {
    "bibliography": {
      "short": "Schneider C et al. 2017 - Nat Med",
      "full": "Schneider C, et al. SAMHD1 is a biomarker for cytarabine response and a therapeutic target in acute myeloid leukemia. Nature Medicine. 2017;23(2):250-255.",
      "url": "https://doi.org/10.1038/nm.4255",
      "doi": "10.1038/nm.4255",
      "pmid": "28067901"
    },
    "atlas": {
      "finding": "SAMHD1 hydrolyzes and inactivates cytarabine triphosphate (Ara-CTP); high SAMHD1 mediates chemoresistance whereas deficiency confers dramatic hypersensitivity"
    }
  },
  "[55]": {
    "bibliography": {
      "short": "UNVERIFIED - Morris ER et al. 2020 - JBC (no matching paper found)",
      "full": "UNVERIFIED citation. Morris ER, Caswell SJ, et al. J Biol Chem. 2020;295(28):9642-9654, as originally listed. No record under this title, journal or pages was found in PubMed on 2026-11-21, and the DOI and PMID previously given did not match it (PMID 32467228 is an unrelated receptor tyrosine kinase paper). Do not cite until a real source is identified.",
      "url": "",
      "doi": ""
    },
    "atlas": {
      "finding": "Biophysical characterization of the C-terminal allosteric relay; demonstrates how mutations at subunit interfaces uncouple allosteric activation from catalytic firing"
    }
  },
  "[56]": {
    "bibliography": {
      "short": "Daddacha W et al. 2017 - End resection / CtIP",
      "full": "Daddacha W, Koyen AE, Bastien AJ, Head PE, Dhere VR, Nabeta GN, Connolly EC, Werner E, Madden MZ, Daly MB, Minten EV, Whelan DR, Schlafstein AJ, Zhang H, Anand R, Doronio C, Withers D, Yu DS. SAMHD1 Promotes DNA End Resection to Facilitate DNA Repair by Homologous Recombination. Cell Rep. 2017;20(8):1921-1935.",
      "url": "https://doi.org/10.1016/j.celrep.2017.08.008",
      "doi": "10.1016/j.celrep.2017.08.008",
      "pmid": "28834754"
    },
    "atlas": {
      "finding": "Shows SAMHD1 physical interaction with CtIP at double-strand breaks and stalled replication forks, promoting MRE11 recruitment, end resection, and RAD51 filament assembly"
    }
  },
  "[57]": {
    "bibliography": {
      "short": "Hrecka K et al. 2011 - Nature",
      "full": "Hrecka K, Hao C, Gierszewska M, et al. Vpx relieves inhibition of HIV-1 infection of macrophages by promoting the degradation of SAMHD1. Nature. 2011;474(7353):658-661.",
      "url": "https://doi.org/10.1038/nature10195",
      "doi": "10.1038/nature10195",
      "pmid": "21720370"
    },
    "atlas": {
      "finding": "Discovers that HIV-2/SIV accessory protein Vpx hijacks the CRL4-DCAF1 E3 ubiquitin ligase to trigger proteasomal degradation of SAMHD1"
    }
  },
  "[58]": {
    "bibliography": {
      "short": "Rice GI et al. 2009 - Nat Genet",
      "full": "Rice GI, Bond J, Asipu A, et al. Mutations involved in Aicardi-Goutières syndrome implicate SAMHD1 as regulator of the innate immune response. Nat Genet. 2009;41(7):829-832.",
      "url": "https://doi.org/10.1038/ng.373",
      "doi": "10.1038/ng.373",
      "pmid": "19525956"
    },
    "atlas": {
      "finding": "Identifies homozygous and compound heterozygous loss-of-function SAMHD1 mutations causing Aicardi-Goutières syndrome (AGS5) with chronic intracranial interferonopathy"
    }
  },
  "[59]": {
    "bibliography": {
      "short": "Zuo Y et al. 2026 - Cell",
      "full": "Zuo Y, Wang Q, Tian W, Wang X, Zheng Z, et al. Pyruvate is a natural suppressor of interferon signaling by inducing STAT1 protein pyruvilation. Cell. 2026;189(8):1975-1989.e19.",
      "url": "https://doi.org/10.1016/j.cell.2026.01.023",
      "doi": "10.1016/j.cell.2026.01.023"
    },
    "atlas": {
      "finding": "Pyruvate covalently modifies STAT1 at Lys201 (pyruvilation), sterically blocking STAT1-STAT2 heterodimerization and selectively shutting down antiviral ISGs without dampening NF-κB or STAT3"
    }
  },
  "[60]": {
    "bibliography": {
      "short": "Marcucci F & Rumio C 2026",
      "full": "Marcucci F, Rumio C. The consequences of mitochondrial dysfunction and upregulated glycolysis on innate and adaptive immune responses. Cell Signal Inflamm Dis. 2026;1(1):5.",
      "url": "https://doi.org/10.1186/s44505-026-00005-x",
      "doi": "10.1186/s44505-026-00005-x"
    },
    "atlas": {
      "finding": "Mitochondrial failure and compensatory glycolysis act as emergency necrosis defense, but fuel pyruvate overflow and lactate accumulation that reprogram immune and metabolic memory"
    }
  },
  "[61]": {
    "bibliography": {
      "short": "Ziogas A et al. 2025 - Cell",
      "full": "Ziogas A, Novakovic B, Ventriglia L, Galang N, Tran KA, et al. Long-term histone lactylation connects metabolic and epigenetic rewiring in innate immune memory. Cell. 2025;188(11):2992-3012.e16.",
      "url": "https://doi.org/10.1016/j.cell.2025.03.048",
      "doi": "10.1016/j.cell.2025.03.048"
    },
    "atlas": {
      "finding": "Long-term histone H3 Lys18 lactylation (H3K18la) establishes an epigenetic chromatin lock at enhancer elements, sustaining an exhausted, refractory state in macrophages and immune cells"
    }
  },
  "[62]": {
    "bibliography": {
      "short": "Certo M et al. 2025 - Nat Metab",
      "full": "Certo M, Pontarini E, Gilbert SG, Schmidt R, Turner JD, et al. Lactate signalling leads to aggregation of immune-inflammatory hotspots and SLC5A12 blockade promotes their resolution. Nat Metab. 2025;7(10):1663-1680.",
      "url": "https://doi.org/10.1038/s42255-025-01331-9",
      "doi": "10.1038/s42255-025-01331-9"
    },
    "atlas": {
      "finding": "Lactate accumulation in inflamed synovium delivers an arrest signal that traps migrating T cells, promoting local IL-23/Th17 differentiation and tissue enthesitis"
    }
  },
  "[63]": {
    "bibliography": {
      "short": "Med-Docs In Silico Consortium 2026",
      "full": "Med-Docs Computational Biophysics Pipeline. Multi-tier structural modeling of SAMHD1 A565T: AlphaFold 3 co-folding ensemble (N=346 runs, 1,795 models) and OpenMM 100 ns explicit-solvent MD simulations. 2026.",
      "url": "file:///analysis/reports/SAMHD1_AF3_Phosphorylation_Claude_Science_Briefing.md"
    },
    "atlas": {
      "finding": "Heterozygous A565T modeling suggests preservation of basal allosteric catalytic core under nucleotide saturation (~50% dNTPase capacity). An earlier AlphaFold 3 reading of an asymmetric C-terminal torsional mismatch on Thr592 phosphorylation, proposed as dominant-negative uncoupling of PTM-dependent replication fork protection, was withdrawn as a specific mechanism after the later MD and free-energy work (residue 565 is not an interface residue and the Thr565-Cys554 contact carries almost none of the A565T cost). The question stays open: the tetramer folds with the substitution, and the computed energy and packing changes with only one substituted chain leave a partial and/or conformational dominant-negative effect possible, but what the extra energy represents is not yet characterized"
    }
  },
  "[64]": {
    "bibliography": {
      "short": "Coquel F et al. 2018 - Nature",
      "full": "Coquel F, Silva MJ, Techer H, et al. SAMHD1 acts at stalled replication forks to prevent interferon induction. Nature. 2018;557(7703):57-61.",
      "url": "https://doi.org/10.1038/s41586-018-0050-1",
      "doi": "10.1038/s41586-018-0050-1",
      "pmid": "29670289"
    },
    "atlas": {
      "finding": "SAMHD1 promotes degradation of nascent DNA at stalled forks by stimulating MRE11 exonuclease activity, activating ATR-CHK1 and allowing restart; without it ssDNA fragments reach the cytosol and activate cGAS-STING",
      "note": "Nature body text is paywalled; figures and Extended Data legends were read directly (2026-11-25). Verified from the figures: in SAMHD1-depleted HEK293T cells, phosphomimetic T592E restores fork speed (Fig 2f, 4.1 vs 2.2 um) and MRE11-dependent nascent-DNA degradation under HU (Fig 3b) and lowers cytosolic ssDNA (Fig 3c-d), whereas non-phosphorylatable T592A does not; K312A (dNTPase-dead) also rescues, so dNTPase activity is not required. Not tested with T592 variants per the legends: iPOND/nascent-DNA association (Fig 2b, Ext Data 2; wild type only) and the in vitro MRE11 stimulation, EMSA and MST binding assays (Fig 3e-f, Ext Data 7; purified SAMHD1, no phospho-variants or CDK inhibitor named). T592 variants were also tested for dNTP pools (Ext Data 4b) and CHK1 activation (Ext Data 5g). Cellular complementation shows a requirement for T592 phosphorylation in vivo, not that pT592 on monomers is needed for MRE11 or CtIP binding."
    }
  },
  "[65]": {
    "bibliography": {
      "short": "Schneider S 2022 - LMU thesis",
      "full": "Schneider S. The potential role of SAMHD1 in the chemotherapy of glioblastoma multiforme. PhD dissertation, Ludwig-Maximilians-Universitat Munchen (Max von Pettenkofer Institute, supervisor O. T. Keppler); 2022.",
      "url": "https://edoc.ub.uni-muenchen.de/30871/",
      "doi": "10.5282/edoc.30871"
    },
    "atlas": {
      "finding": "In SAMHD1-knockout LN-18 glioblastoma cells reconstituted with A565T, protein was 2.4-fold lower than wild-type reconstitution, ara-C ED50 was comparable to knockout, and ara-CTP was raised",
      "note": "Single-construct reconstitution in a knockout background, not heterozygous carriers. Record URL and DOI (10.5282/edoc.30871) taken from the LMU repository record."
    }
  },
  "[66]": {
    "bibliography": {
      "short": "Orris B et al. 2022 - Nucleic Acids Res",
      "full": "Orris B, Huynh KW, Ammirati M, Han S, Bolanos B, Carmody J, Petroski MD, Bosbach B, Shields DJ, Stivers JT. Phosphorylation of SAMHD1 Thr592 increases C-terminal domain dynamics, tetramer dissociation and ssDNA binding kinetics. Nucleic Acids Res. 2022;50(13):7545-7559.",
      "url": "https://doi.org/10.1093/nar/gkac573",
      "doi": "10.1093/nar/gkac573",
      "pmid": "35801923"
    },
    "atlas": {
      "finding": "T592 phosphorylation has only a small effect on dNTPase activity and ssDNA affinity but accelerates tetramer dissociation about 15-fold (with or without ssDNA); ssDNA competes with GTP at the A1 site; proposed rapid, regiospecific inactivation of pSAMHD1 dNTPase at stalled forks"
    }
  },
  "[67]": {
    "bibliography": {
      "short": "Calderone LA et al. 2026 - ACS Chem Biol",
      "full": "Calderone LA, Gizzi A, Pinninti S, Stivers JT, Pandelia ME. Transition Metal Activation Reframes SAMHD1 Regulation. ACS Chem Biol. 2026;21(8):2001-2011.",
      "url": "https://doi.org/10.1021/acschembio.6c00438",
      "doi": "10.1021/acschembio.6c00438",
      "pmid": "42457644"
    },
    "atlas": {
      "finding": "Robust SAMHD1 activity is supported preferentially by transition metals; iron organizes one site of the dinuclear core and recruits a permissive second divalent metal; Mn can substitute but assembles the site less efficiently; mixed-metal sites keep activity under redox conditions that suppress diiron sites; transition metals are higher-affinity allosteric activators than Mg2+",
      "note": "Recombinant enzyme under controlled metal and redox conditions. No A565T construct."
    }
  },
  "[68]": {
    "bibliography": {
      "short": "Klootsema Y et al. 2026 - Cell Cycle",
      "full": "Klootsema Y, Tsesmetzis N, Sharma S, et al. Targeting IMPDH to inhibit SAMHD1 in KMT2A-rearranged leukaemia. Cell Cycle. 2026;25(1):1-19.",
      "url": "https://doi.org/10.1080/15384101.2025.2601796",
      "doi": "10.1080/15384101.2025.2601796",
      "pmid": "41399259"
    },
    "atlas": {
      "finding": "IMPDH inhibition (mycophenolic acid) depleted the allosteric SAMHD1 activators GTP and dGTP, raising active ara-C/F-ara-A triphosphates in SAMHD1-proficient but not SAMHD1-deficient AML cells; synergy in a subset of AML lines, not ALL lines",
      "note": "Abstract read via PubMed; full text not read."
    }
  },
  "[69]": {
    "bibliography": {
      "short": "Smith BE et al. 2025 - Biochemistry",
      "full": "Smith BE, Pohnerkar A, Orris B, Bhat S, Egleston M, Stivers JT. ssDNA and ssRNA Promote Phase Condensation of SAMHD1. Biochemistry. 2025;64(18):3886-3900.",
      "url": "https://doi.org/10.1021/acs.biochem.5c00422",
      "doi": "10.1021/acs.biochem.5c00422",
      "pmid": "40913614"
    },
    "atlas": {
      "finding": "With ssDNA or ssRNA and 9% PEG 2000, SAMHD1 condenses into liquid-like droplets that need the SAM and C-terminal domains and are dissolved by A1-site ligands (GTP, dGTP) and small-molecule inhibitors; ssDNA-SAMHD1 condensates form in nuclei of microinjected human cells",
      "note": "Abstract read via PubMed; full text not read in this session. Recombinant protein; no A565T construct."
    }
  },
  "[70]": {
    "bibliography": {
      "short": "Liu J et al. 2023 - Oncogene",
      "full": "Liu J, Zhou T, Dong X, et al. De-ubiquitination of SAMHD1 by USP7 promotes DNA damage repair to overcome oncogenic stress and affect chemotherapy sensitivity. Oncogene. 2023;42(22):1843-1856.",
      "url": "https://doi.org/10.1038/s41388-023-02667-w",
      "doi": "10.1038/s41388-023-02667-w",
      "pmid": "37081042"
    },
    "atlas": {
      "finding": "USP7 interacts with SAMHD1 and de-ubiquitinates it at K421, stabilizing the protein for interaction with CtIP in DNA damage repair; USP7 inhibitor lowers SAMHD1 and sensitizes tumour cells to chemotherapy in vitro and in vivo",
      "note": "Abstract read via PubMed (PMC10238270); full text not read here. Human carcinoma cell lines and tumour models; no A565T construct."
    }
  },
  "[71]": {
    "bibliography": {
      "short": "Saiada F et al. 2021 - Cell Biosci",
      "full": "Saiada F, Zhang K, Li R. PIAS1 potentiates the anti-EBV activity of SAMHD1 through SUMOylation. Cell Biosci. 2021;11(1):127.",
      "url": "https://doi.org/10.1186/s13578-021-00636-y",
      "doi": "10.1186/s13578-021-00636-y",
      "pmid": "34238351"
    },
    "atlas": {
      "finding": "PIAS1 interacts with and SUMOylates SAMHD1; K469, K595 and K622 on the protein surface are the major SUMOylation sites; SUMOylation-deficient SAMHD1 loses anti-EBV activity; phosphorylated SAMHD1 can be SUMOylated and the reverse",
      "note": "Abstract read via PubMed (PMC8264492); full text not read here. EBV lytic replication in cell lines; no A565T construct."
    }
  },
  "[72]": {
    "bibliography": {
      "short": "Martinat C et al. 2021 - Nat Commun",
      "full": "Martinat C, Cormier A, Tobaly-Tapiero J, et al. SUMOylation of SAMHD1 at Lysine 595 is required for HIV-1 restriction in non-cycling cells. Nat Commun. 2021;12(1):4582.",
      "url": "https://doi.org/10.1038/s41467-021-24802-5",
      "doi": "10.1038/s41467-021-24802-5",
      "pmid": "34321470"
    },
    "atlas": {
      "finding": "SUMOylation at K595 is required for a dNTPase-independent antiviral activity in non-cycling cells; cyclin/CDK phosphorylation of T592 in cycling cells antagonizes this antiviral activity (the two modifications are not shown to exclude each other)",
      "note": "Abstract read via PubMed (PMC8319325); names K595 only. The 2020 bioRxiv version (10.1101/2020.06.04.133439) is the preprint. Claims about K469/K622 poly-SUMO chains under MG132 were not verified from the abstract."
    }
  },
  "[73]": {
    "bibliography": {
      "short": "Yang H et al. 2023 - J Biol Chem",
      "full": "Yang H, Espada CE, Phillips S, Martinez N, Kenney AD, Yount JS, Xiong Y, Wu L. The host antiviral protein SAMHD1 suppresses NF-κB activation by interacting with the IKK complex during inflammatory responses and viral infection. J Biol Chem. 2023;299(6):104750.",
      "url": "https://doi.org/10.1016/j.jbc.2023.104750",
      "doi": "10.1016/j.jbc.2023.104750",
      "pmid": "37100289"
    },
    "atlas": {
      "finding": "SAMHD1 binds IKKα and IKKβ and suppresses IKKα/β/γ and IκBα phosphorylation after LPS or Sendai virus in THP-1 cells; the HD domain mediates binding and SAMHD1 reduces TAK1 association with IKKα/β",
      "note": "Full text read 2026-12-12. THP-1 knockout/knock-in plus endogenous co-IP and recombinant in vitro binding; domain mapping and TAK1 displacement are HEK293T overexpression only. No primary cells, no heterozygous or A565T data."
    }
  },
  "[74]": {
    "bibliography": {
      "short": "Orris B et al. 2023 - Nucleic Acids Res",
      "full": "Orris B, Sung MW, Bhat S, Xu Y, Huynh KW, Han S, Johnson DC, Bosbach B, Shields DJ, Stivers JT. Guanine-containing ssDNA and RNA induce dimeric and tetrameric structural forms of SAMHD1. Nucleic Acids Res. 2023;51(22):12443-12458.",
      "url": "https://doi.org/10.1093/nar/gkad971",
      "doi": "10.1093/nar/gkad971",
      "pmid": "37930833"
    },
    "atlas": {
      "finding": "The guanine-specific A1 activator site targets SAMHD1 to guanine bases in ssDNA and ssRNA; one guanine induces a dimer and two or more spaced ~20 nt apart induce a tetramer (T*) bridged by a single nucleic-acid strand across two A1 sites, the defined-spacing optimum being an ssRNA result (the matched two-guanine ssDNA series gave very little T*, though mixed-sequence ssDNA32 did form it); T* has neither dNTPase nor RNase activity despite full catalytic iron occupancy, and lacks the protein-protein dimer-dimer network that stabilises the canonical tetramer",
      "note": "Full text read 2026-12-17 (PMC10711556). Recombinant human SAMHD1; cryo-EM structures PDB 8TDV/EMD-41174 (closed T*) and 8TDW/EMD-41175 (open T*), compared with the dGTPaS-saturated canonical tetramer 7UJN. Cryo-EM sample composition at 3.5 uM ssRNA32 against 6.2 uM protein was about 40% dimer, 40% tetramer and 20% hexamer particles, so T* is not the sole species even below parity; the hexamer was unsolvable and its significance unknown. Inactivity is not a metal problem: 0.96 Fe per monomer by ICP-MS, with the active site compressed and partly occluded by residues 503-510. The interfacial D361/H364/R372 hydrogen-bond network is displaced relative to the canonical tetramer. Specificity proved by the D137N xanthine-specificity swap; guanine in T* hydrogen-bonds D137, Q142 and R145 exactly as GTP does. The authors propose, without measuring it, that tethered guanines out-compete free GTP for A1 through avidity. Their ssNA titrations also show T* giving way to the dimer once strand concentration exceeds the SAMHD1 concentration, so T* is favoured near stoichiometric parity rather than at maximal ssNA load; and in the defined two-guanine constructs the ~20 nt spacing optimum was an ssRNA result, with very little T* from the matched ssDNA series. Also reports negative evidence on SAMHD1 nuclease activity (<=5% ssRNA degradation in 2 h; trace E. coli PNPase, RNase E, RpsP and uvrA detected by proteomics; no RNA density in the HD active site) -- treated here as unresolved rather than refuted, since cell-based RNase claims stand unretracted and this is the disputing lab. No heterozygous or A565T data. In typst/refs.bib as orris_guanine_2023."
    }
  }
};
