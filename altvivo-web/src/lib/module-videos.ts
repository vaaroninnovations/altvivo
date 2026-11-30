// The narrated demo of each XPRISM module (recorded with XPRISM/tools/demo-videos), served from the public media bucket.
// Generated from XPRISM/lab/modules.json; the files are videos/xprism/expNN.mp4 and .jpg (poster) on MEDIA_URL.
export const MEDIA_URL = process.env.NEXT_PUBLIC_MEDIA_URL ?? "https://media.altvivo.bio";

export interface ModuleVideo {
  no: number;
  title: string;
  cat: string;
  level: string;
  description: string;
  /** m:ss */
  length: string;
}

export const moduleVideoUrl = (no: number, ext: "mp4" | "jpg") => `${MEDIA_URL}/videos/xprism/exp${String(no).padStart(2, "0")}.${ext}`;

export const MODULE_VIDEOS: ModuleVideo[] = [
  {
    no: 1,
    title: "Routes of Drug Administration",
    cat: "In-vivo",
    level: "Basic",
    description: "Onset and duration of pentobarbitone sleep via oral, s.c., i.m., i.p. and i.v. routes in mice.",
    length: "3:22"
  },
  {
    no: 2,
    title: "Effects of Drugs on Rabbit Eye",
    cat: "In-vivo",
    level: "Basic",
    description: "Mydriatics, miotics and local anaesthetics: pupil size, light reflex and corneal reflex.",
    length: "3:17"
  },
  {
    no: 3,
    title: "Anticonvulsant Activity: MES (Electroconvulsometer)",
    cat: "In-vivo",
    level: "Basic",
    description: "Maximal electroshock seizures in rats; abolition of tonic hind-limb extension by phenytoin.",
    length: "3:41"
  },
  {
    no: 4,
    title: "Muscle Relaxant Activity: Rota-Rod",
    cat: "In-vivo",
    level: "Basic",
    description: "Fall-off time of mice on a rotating rod before and after diazepam.",
    length: "5:09"
  },
  {
    no: 5,
    title: "Anticonvulsant Activity: PTZ-Induced Seizures",
    cat: "In-vivo",
    level: "Basic",
    description: "Latency and protection against pentylenetetrazole clonic convulsions with diazepam.",
    length: "3:20"
  },
  {
    no: 6,
    title: "Hepatic Enzyme Induction: Phenobarbitone Sleeping Time",
    cat: "In-vivo",
    level: "Basic",
    description: "Effect of enzyme inducers and inhibitors on barbiturate sleeping time in mice.",
    length: "2:39"
  },
  {
    no: 7,
    title: "Ciliary Motility of Frog Oesophagus",
    cat: "Isolated tissue",
    level: "Basic",
    description: "Time for a poppy seed to travel 20 mm along the oesophagus with ACh, physostigmine and atropine.",
    length: "3:25"
  },
  {
    no: 8,
    title: "Local Anaesthetics",
    cat: "In-vivo",
    level: "Basic",
    description: "Surface (rabbit cornea), infiltration and nerve-block methods; onset and duration.",
    length: "2:57"
  },
  {
    no: 9,
    title: "Locomotor Activity: Actophotometer",
    cat: "In-vivo",
    level: "Basic",
    description: "CNS depressant and stimulant effects on photocell beam counts in mice.",
    length: "3:35"
  },
  {
    no: 10,
    title: "Catalepsy & Stereotypy",
    cat: "In-vivo",
    level: "Basic",
    description: "Haloperidol-induced catalepsy (bar test) and amphetamine stereotypy; reversal by anti-catatonic drugs.",
    length: "2:41"
  },
  {
    no: 11,
    title: "Anxiolytic Activity: Elevated Plus Maze",
    cat: "In-vivo",
    level: "Basic",
    description: "Open-arm entries and time spent with diazepam in mice.",
    length: "2:53"
  },
  {
    no: 12,
    title: "DRC of Acetylcholine: Frog Rectus Abdominis",
    cat: "Isolated tissue",
    level: "Basic",
    description: "Graded contractions on a kymograph; log dose–response curve and EC50.",
    length: "4:14"
  },
  {
    no: 13,
    title: "Physostigmine & Atropine on ACh DRC (Rat Ileum)",
    cat: "Isolated tissue",
    level: "Basic",
    description: "Left shift by anticholinesterase and parallel right shift by competitive antagonist.",
    length: "2:50"
  },
  {
    no: 14,
    title: "Histamine Bioassay: Matching Method",
    cat: "Bioassay",
    level: "Basic",
    description: "Estimate an unknown histamine concentration on guinea-pig ileum by matching responses.",
    length: "4:17"
  },
  {
    no: 15,
    title: "Histamine Bioassay: Interpolation & Bracketing",
    cat: "Bioassay",
    level: "Basic",
    description: "Interpolate the test response between standard doses.",
    length: "4:10"
  },
  {
    no: 16,
    title: "Three-Point Bioassay",
    cat: "Bioassay",
    level: "Basic",
    description: "Two standard doses and one test dose; potency by formula.",
    length: "3:17"
  },
  {
    no: 17,
    title: "Four-Point Bioassay",
    cat: "Bioassay",
    level: "Basic",
    description: "Two standard and two test doses in Latin-square order; potency ratio.",
    length: "3:19"
  },
  {
    no: 18,
    title: "pA2 Value: Schild Plot",
    cat: "Bioassay",
    level: "Basic",
    description: "pA2 of atropine (ACh) or mepyramine (histamine) from dose ratios.",
    length: "2:51"
  },
  {
    no: 19,
    title: "Analgesic Activity: Eddy's Hot Plate",
    cat: "In-vivo",
    level: "Basic",
    description: "Reaction time (paw licking / jumping) with morphine or pentazocine.",
    length: "2:36"
  },
  {
    no: 20,
    title: "Analgesic Activity: Tail-Flick Analgesiometer",
    cat: "In-vivo",
    level: "Basic",
    description: "Radiant heat tail withdrawal latency and % maximum possible effect.",
    length: "2:29"
  },
  {
    no: 21,
    title: "Anti-inflammatory Activity: Carrageenan Paw Oedema",
    cat: "In-vivo",
    level: "Basic",
    description: "Plethysmometer paw volume and % inhibition with indomethacin / diclofenac.",
    length: "3:04"
  },
  {
    no: 22,
    title: "Drugs on Blood Pressure & Heart Rate",
    cat: "In-vivo",
    level: "Basic",
    description: "Dale's adrenaline reversal, ACh reversal after atropine, histamine and β-agonist responses in the anaesthetised rat.",
    length: "3:34"
  },
  {
    no: 23,
    title: "Anti-ulcer Activity: Pylorus Ligation",
    cat: "In-vivo",
    level: "Basic",
    description: "Gastric volume, acidity and ulcer index with ranitidine / omeprazole.",
    length: "2:34"
  },
  {
    no: 24,
    title: "Gastrointestinal Motility: Charcoal Meal",
    cat: "In-vivo",
    level: "Basic",
    description: "Percentage intestinal transit with atropine and metoclopramide; measure the charcoal front on a scale.",
    length: "2:49"
  },
  {
    no: 25,
    title: "Antidiarrhoeal Activity: Castor Oil Model",
    cat: "In-vivo",
    level: "Basic",
    description: "Onset, wet and total faeces with loperamide and atropine; % inhibition.",
    length: "2:34"
  },
  {
    no: 26,
    title: "Polymerase Chain Reaction (PCR) Analysis",
    cat: "Molecular biology",
    level: "Research",
    description: "Tissue or cell selection, RNA and DNA separation, RNA quantification, cDNA preparation, real-time PCR with fold-change analysis, and gel electrophoresis of DNA and RNA.",
    length: "4:34"
  },
  {
    no: 27,
    title: "MTT Assay: Cell Viability and IC50",
    cat: "Cell culture",
    level: "Research",
    description: "Culture and count cancer cells, seed a 96-well plate, treat with a serial dilution, convert MTT to formazan, read at 570 nm and find the IC50.",
    length: "3:31"
  },
  {
    no: 28,
    title: "Y-Maze: Spontaneous Alternation",
    cat: "Neurobehavioural",
    level: "Advanced",
    description: "M.Pharm. Spatial working memory by spontaneous alternation, with scopolamine amnesia and reversal by a test drug; one-way ANOVA and Dunnett.",
    length: "2:03"
  },
  {
    no: 29,
    title: "Radial Arm Maze: Working and Reference Memory",
    cat: "Neurobehavioural",
    level: "Advanced",
    description: "M.Pharm. Food restriction, training, baiting 4 of 8 arms, then working and reference memory errors after scopolamine and a test drug.",
    length: "2:17"
  },
  {
    no: 30,
    title: "Light-Dark Box: Anxiolytic Activity",
    cat: "Neurobehavioural",
    level: "Basic",
    description: "Time in the light, transitions and latency against vehicle and diazepam, with the lamp set by the student.",
    length: "2:19"
  },
  {
    no: 31,
    title: "Morris Water Maze: Spatial Learning and Memory",
    cat: "Neurobehavioural",
    level: "Advanced",
    description: "M.Pharm. Pool set-up, four days of hidden-platform training, a probe trial and video tracking; repeated-measures ANOVA.",
    length: "2:27"
  },
  {
    no: 32,
    title: "Barnes Maze: Spatial Learning and Memory",
    cat: "Neurobehavioural",
    level: "Advanced",
    description: "M.Pharm. Habituation, four days of escape training, primary latency and errors, search strategy and a probe trial.",
    length: "2:24"
  },
  {
    no: 33,
    title: "Pole Climbing: Conditioned Avoidance Response",
    cat: "Neurobehavioural",
    level: "Advanced",
    description: "M.Pharm. Cook's pole climbing test in trained rats: avoidance and escape after chlorpromazine and a test drug, separating antipsychotic action from sedation.",
    length: "2:36"
  },
  {
    no: 34,
    title: "Forced Swim Test: Antidepressant Activity",
    cat: "Neurobehavioural",
    level: "Advanced",
    description: "M.Pharm. Immobility, swimming and climbing in the last 4 minutes of a 6-minute swim, with imipramine, a test drug and a locomotor check for false positives.",
    length: "2:42"
  },
  {
    no: 35,
    title: "Pharmacovigilance: ADR Reporting and Causality",
    cat: "Ethics and clinical",
    level: "Research",
    description: "M.Pharm. Fictional cases: complete a suspected ADR report, judge seriousness and assess causality with the Naranjo algorithm.",
    length: "2:04"
  },
  {
    no: 36,
    title: "Animal Ethics: IAEC Protocol Review",
    cat: "Ethics and clinical",
    level: "Advanced",
    description: "M.Pharm. Apply the 3Rs, justify group sizes with the resource equation, check a housing plan and decide on fictional IAEC proposals.",
    length: "1:48"
  },
  {
    no: 37,
    title: "Clinical Trial Protocol Design",
    cat: "Ethics and clinical",
    level: "Research",
    description: "M.Pharm. Essential documents, trial phases, sample size, randomisation, blinding and Good Clinical Practice scenarios.",
    length: "1:43"
  },
  {
    no: 38,
    title: "Serum Biochemical Parameters",
    cat: "Biochemical assays",
    level: "Basic",
    description: "Run the kit protocol, then calculate glucose, urea, creatinine, ALT and AST from photometer readings and interpret the pattern.",
    length: "2:26"
  },
  {
    no: 39,
    title: "ELISA: Cytokine Quantification",
    cat: "Biochemical assays",
    level: "Research",
    description: "M.Pharm. Sandwich ELISA steps, a fitted standard curve, TNF-α concentrations and the effect of a test treatment.",
    length: "2:11"
  },
  {
    no: 40,
    title: "Antioxidant and Oxidative Stress Assays",
    cat: "Biochemical assays",
    level: "Research",
    description: "M.Pharm. Tissue homogenates, then MDA, reduced glutathione, SOD and catalase calculated from your own readings.",
    length: "2:02"
  },
  {
    no: 41,
    title: "Introduction to Experimental Pharmacology",
    cat: "Laboratory foundations",
    level: "Basic",
    description: "Common laboratory animals, what each instrument measures, gentle handling and good laboratory habits.",
    length: "1:39"
  },
  {
    no: 42,
    title: "Salt Solutions and Organ Bath Setup",
    cat: "Laboratory foundations",
    level: "Basic",
    description: "Choose and prepare physiological salt solutions, set the bath conditions and mount an isolated tissue.",
    length: "1:41"
  },
  {
    no: 43,
    title: "Molecular Docking and Binding Affinity",
    cat: "In silico",
    level: "Research",
    description: "M.Pharm. Plan and validate a docking run, then interpret binding energies for a fictional target.",
    length: "1:33"
  },
  {
    no: 44,
    title: "Blood Collection Techniques",
    cat: "Laboratory foundations",
    level: "Basic",
    description: "Choose the right sampling site for each species, calculate safe blood volumes, pick the correct tube and anticoagulant, and refine your technique.",
    length: "2:40"
  }
];
