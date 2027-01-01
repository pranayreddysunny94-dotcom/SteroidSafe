export const GLOSSARY_TERMS = [
  {
    term: 'Anabolic Steroids',
    definition:
      'Synthetic substances modeled after testosterone that promote muscle-building (anabolic) and androgenic effects. Legal medical use requires a prescription and clinical supervision.',
  },
  {
    term: 'Androgenic',
    definition:
      'Referring to hormones or effects that promote male sexual characteristics, such as facial hair growth, voice deepening, and increased oil gland activity.',
  },
  {
    term: 'Hormones',
    definition:
      'Chemical messengers produced by endocrine glands that regulate growth, metabolism, mood, reproduction, sleep, and numerous vital body functions.',
  },
  {
    term: 'Testosterone',
    definition:
      'A naturally occurring hormone present in all sexes (typically at higher levels in males) that influences muscle maintenance, bone density, red blood cell production, and mood.',
  },
  {
    term: 'Corticosteroids',
    definition:
      'A distinct class of steroid medications prescribed to reduce inflammation or modulate immune responses (e.g., for asthma or arthritis). Not the same as anabolic steroids.',
  },
  {
    term: 'Misuse',
    definition:
      'Using a prescription or controlled substance without medical necessity, without a doctor’s guidance, or in a manner other than medically directed.',
  },
  {
    term: 'Performance-Enhancing Drugs (PEDs)',
    definition:
      'Substances used outside medical care to artificially alter physical appearance, strength, stamina, or recovery—often carrying health, ethical, and anti-doping concerns.',
  },
  {
    term: 'Medical Supervision',
    definition:
      'Ongoing oversight by a licensed healthcare professional who evaluates necessity, prescribes appropriate therapy, monitors lab markers, and manages side effects.',
  },
  {
    term: 'Endocrine System',
    definition:
      'The network of glands—including the pituitary, thyroid, adrenals, and gonads—that produce and balance hormones through delicate feedback loops.',
  },
  {
    term: 'Progressive Training',
    definition:
      'Gradually increasing exercise challenge over time (such as resistance, reps, or control) while maintaining safe technique and proper recovery.',
  },
  {
    term: 'Recovery',
    definition:
      'The biological repair period following physical activity—supported by sleep, rest days, hydration, and balanced nutrition—during which adaptation occurs.',
  },
  {
    term: 'Overtraining',
    definition:
      'Accumulated physical and mental fatigue caused when training volume or intensity consistently exceeds the body’s ability to recover.',
  },
];

/**
 * Verified authoritative public-health and medical education URLs.
 */
export const AUTHORITATIVE_SOURCES = [
  {
    org: 'NHS (UK)',
    title: 'Anabolic steroid misuse',
    description:
      'Clear public-health guidance on what anabolic steroids are, potential physical and mental health effects, and where to seek confidential support.',
    url: 'https://www.nhs.uk/live-well/addiction/anabolic-steroid-misuse/',
    category: 'Steroid Awareness',
  },
  {
    org: 'NIDA / NIH',
    title: 'Anabolic Steroids & Other APEDs Research Report',
    description:
      'Science-based overview from the National Institute on Drug Abuse covering appearance- and performance-enhancing drugs and their health impacts.',
    url: 'https://nida.nih.gov/publications/research-reports/steroids-other-appearance-performance-enhancing-drugs-apeds/introduction',
    category: 'Research & Science',
  },
  {
    org: 'MedlinePlus (U.S. NLM)',
    title: 'Anabolic Steroids Health Topic',
    description:
      'Accessible medical encyclopedia summary from the U.S. National Library of Medicine explaining legitimate uses, misuse, and health risks.',
    url: 'https://medlineplus.gov/anabolicsteroids.html',
    category: 'Medical Reference',
  },
  {
    org: 'Mayo Clinic',
    title: 'Performance-enhancing drugs: Know the risks',
    description:
      'Clinically reviewed overview detailing how different performance-enhancing substances affect the body and why safer training matters.',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/performance-enhancing-drugs/art-20046134',
    category: 'Clinical Guidance',
  },
  {
    org: 'World Health Organization (WHO)',
    title: 'Physical Activity Fact Sheet & Guidance',
    description:
      'Global evidence-based recommendations for safe, health-promoting physical activity across youth, adults, and older age groups.',
    url: 'https://www.who.int/health-topics/physical-activity',
    category: 'Safe Fitness',
  },
  {
    org: 'World Health Organization (WHO)',
    title: 'Healthy Diet Fact Sheet',
    description:
      'Foundational guidance on balanced nutrition, whole foods, hydration, and dietary patterns supporting lifelong health.',
    url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
    category: 'Nutrition',
  },
  {
    org: 'CDC',
    title: 'Physical Activity Basics and Your Health',
    description:
      'Practical public-health guidance on building safe aerobic, strength, and balance routines into everyday life.',
    url: 'https://www.cdc.gov/physical-activity-basics/about/index.html',
    category: 'Safe Fitness',
  },
];

export const EDUCATIONAL_TOPICS_INDEX = [
  {
    title: 'About Anabolic Steroids',
    category: 'Educational Topic',
    summary:
      'Understand what anabolic steroids are, legitimate medical uses versus non-medical misuse, and why medical supervision matters.',
    route: '/about',
  },
  {
    title: 'Interactive Health Risk Explorer',
    category: 'Health Risks',
    summary:
      'Explore potential effects across cardiovascular, liver, hormonal, reproductive, mental, skin/hair, and adolescent health.',
    route: '/health-risks',
  },
  {
    title: 'Causes & Risk Factors',
    category: 'Awareness',
    summary:
      'Learn how social media influence, peer pressure, body-image expectations, sports pressure, and misleading advice drive misuse.',
    route: '/causes',
  },
  {
    title: 'Myth vs Fact Challenge',
    category: 'Misconceptions',
    summary:
      'Test 16 common statements about steroids, supplements, recovery, medical use, and online fitness advice with instant explanations.',
    route: '/myth-fact',
  },
  {
    title: 'Advanced Awareness Quiz',
    category: 'Assessment',
    summary:
      'Take Beginner, Intermediate, or Advanced quizzes across 24 questions and generate a browser-based participation certificate.',
    route: '/quiz',
  },
  {
    title: 'Safe Fitness Planner',
    category: 'Safe Fitness',
    summary:
      'Build a weekly Monday–Sunday activity routine covering strength, cardio, mobility, rest, and recovery saved locally.',
    route: '/safe-fitness',
  },
];

export const SAFE_FITNESS_DOS = [
  'Maintain steady consistency rather than chasing overnight results.',
  'Focus on safe, controlled exercise technique before adding resistance.',
  'Eat balanced meals combining protein, whole carbohydrates, healthy fats, and micronutrients.',
  'Stay consistently hydrated before, during, and after physical activity.',
  'Prioritize quality sleep and scheduled rest days for recovery.',
  'Seek qualified guidance from certified coaches, dietitians, or healthcare professionals.',
];

export const SAFE_FITNESS_DONTS = [
  'Do not follow unverified fitness, supplement, or drug advice from anonymous forums.',
  'Do not ignore warning signs such as persistent pain, chest discomfort, dizziness, or mood shifts.',
  'Do not set unrealistic physique deadlines driven by edited social media comparisons.',
  'Do not use unprescribed performance-enhancing substances or anabolic steroids.',
  'Do not sacrifice sleep and recovery just to cram in extra workouts.',
  'Do not compare your personal fitness journey to someone else’s genetics or routine.',
];

export const FITNESS_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const ACTIVITY_CATEGORIES = [
  { id: 'Strength Training', badge: 'mint' },
  { id: 'Cardio', badge: 'info' },
  { id: 'Mobility', badge: 'success' },
  { id: 'Rest', badge: 'warning' },
  { id: 'Recovery', badge: 'mint' },
];
