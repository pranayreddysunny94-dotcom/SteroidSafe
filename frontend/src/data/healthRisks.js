export const HEALTH_RISKS = [
  {
    id: 'cardiovascular',
    label: 'Cardiovascular Health',
    shortLabel: 'Heart',
    icon: 'HeartPulse',
    severity: 'High Concern',
    badgeType: 'danger',
    hotspot: { cx: 118, cy: 132, r: 10 },
    summary:
      'Non-medical misuse of anabolic-androgenic steroids has been associated with strain on the heart and blood vessels. Cardiovascular effects can develop quietly over time, even in people who appear physically fit on the outside.',
    effects: [
      {
        title: 'Blood pressure elevation',
        detail: 'Misuse may contribute to higher blood pressure, increasing ongoing workload on the heart and arteries.',
      },
      {
        title: 'Cholesterol balance shifts',
        detail: 'Anabolic steroid misuse is commonly associated with lower HDL ("good") cholesterol and higher LDL ("bad") cholesterol.',
      },
      {
        title: 'Heart muscle changes',
        detail: 'Longer-term misuse may be linked to structural enlargement of the left ventricle, affecting how efficiently the heart pumps.',
      },
      {
        title: 'Clotting and vascular risks',
        detail: 'Changes in blood thickness and lipid profiles may elevate the risk of blood clots and cardiovascular events.',
      },
    ],
    awarenessNote:
      'Regular exercise improves cardiovascular health, but it does not cancel out the potential heart and blood-vessel risks linked to unsupervised steroid use.',
    variability:
      'Cardiovascular risks vary according to the substance, individual health history, family background, dosage, and duration of use. Only a qualified healthcare professional can assess heart health accurately.',
  },
  {
    id: 'liver',
    label: 'Liver Health',
    shortLabel: 'Liver',
    icon: 'Activity',
    severity: 'Significant Concern',
    badgeType: 'warning',
    hotspot: { cx: 95, cy: 168, r: 9.5 },
    summary:
      'The liver processes many substances that enter the body. Certain anabolic steroids—particularly some oral formulations—have been associated with liver stress and structural complications.',
    effects: [
      {
        title: 'Elevated liver enzymes',
        detail: 'Routine blood testing can sometimes detect signs that the liver is under extra strain during non-medical steroid use.',
      },
      {
        title: 'Bile flow disruption',
        detail: 'Some substances may interfere with normal bile movement (cholestasis), occasionally contributing to jaundice.',
      },
      {
        title: 'Fluid-filled cysts & growths',
        detail: 'Prolonged misuse of certain oral anabolic steroids has been linked to rare liver conditions such as blood-filled cysts or benign/malignant tumors.',
      },
      {
        title: 'Unpredictable interactions',
        detail: 'Combining unprescribed substances with alcohol, other medications, or unverified supplements may compound liver strain.',
      },
    ],
    awarenessNote:
      'Liver stress often has no obvious early symptoms. Feeling strong or energetic in the gym does not indicate normal liver function.',
    variability:
      'Liver impact depends heavily on the specific compound, route of administration, duration, and pre-existing liver conditions.',
  },
  {
    id: 'hormonal',
    label: 'Hormonal Health',
    shortLabel: 'Hormones',
    icon: 'Scale',
    severity: 'System-Wide Impact',
    badgeType: 'warning',
    hotspot: { cx: 110, cy: 100, r: 8.5 },
    summary:
      'The body carefully regulates hormones through feedback loops involving the brain and endocrine glands. Introducing external anabolic hormones without medical supervision can disrupt those natural signals.',
    effects: [
      {
        title: 'Suppressed natural hormone production',
        detail: 'When the body detects excess external androgens, it may reduce or pause its own natural hormone signaling.',
      },
      {
        title: 'Delayed recovery after stopping',
        detail: 'Natural hormonal balance may take weeks, months, or longer to recover—and in some cases may not return fully without clinical support.',
      },
      {
        title: 'Hormone conversion effects',
        detail: 'Some excess androgens can convert into estrogen-related compounds in the body, contributing to tissue changes such as gynecomastia.',
      },
      {
        title: 'Metabolic & energy fluctuations',
        detail: 'Disrupted endocrine signaling can influence sleep quality, energy levels, mood, and fluid retention.',
      },
    ],
    awarenessNote:
      'Hormonal balance affects far more than muscle size—it influences mood, bone health, metabolism, energy, and long-term well-being.',
    variability:
      'Endocrine responses differ significantly between individuals depending on age, sex, baseline hormone levels, substance, and length of exposure.',
  },
  {
    id: 'reproductive',
    label: 'Reproductive Health',
    shortLabel: 'Reproductive',
    icon: 'ShieldAlert',
    severity: 'Reversible to Prolonged',
    badgeType: 'danger',
    hotspot: { cx: 110, cy: 205, r: 9.5 },
    summary:
      'Because reproductive health relies directly on balanced hormone signaling, non-medical anabolic steroid use can interfere with fertility and normal reproductive function across sexes.',
    effects: [
      {
        title: 'Reduced sperm count & fertility',
        detail: 'In males, suppressed natural signaling can lower sperm production and reduce fertility during and after use.',
      },
      {
        title: 'Testicular size changes',
        detail: 'Decreased natural hormone stimulation can lead to noticeable reduction in testicular volume.',
      },
      {
        title: 'Menstrual irregularities',
        detail: 'In females, anabolic steroid misuse can disrupt menstrual cycles and normal ovulation.',
      },
      {
        title: 'Libido & sexual function shifts',
        detail: 'Changes in sex-hormone ratios can cause unpredictable increases or decreases in libido and sexual function.',
      },
    ],
    awarenessNote:
      'Anyone experiencing reproductive or hormonal concerns should speak confidentially with a qualified healthcare professional.',
    variability:
      'Some reproductive effects improve after stopping misuse, while others may persist for extended periods depending on the individual and duration of use.',
  },
  {
    id: 'mental',
    label: 'Mental and Emotional Health',
    shortLabel: 'Mental Health',
    icon: 'Brain',
    severity: 'Behavioral Concern',
    badgeType: 'info',
    hotspot: { cx: 110, cy: 48, r: 10 },
    summary:
      'Hormone pathways are closely connected to brain chemistry and emotional regulation. Non-medical steroid use has been linked to mood swings, irritability, and changes in how people perceive their own bodies.',
    effects: [
      {
        title: 'Mood swings & irritability',
        detail: 'Some individuals report heightened irritability, restlessness, anxiety, or rapid mood shifts during misuse.',
      },
      {
        title: 'Aggressive or impulsive behavior',
        detail: 'While responses vary widely, elevated hormone exposure is associated with increased impulsivity or aggression in certain individuals.',
      },
      {
        title: 'Low mood during withdrawal',
        detail: 'Stopping steroid misuse abruptly can sometimes coincide with fatigue, reduced motivation, or depressive symptoms.',
      },
      {
        title: 'Body image & dependence patterns',
        detail: 'Fear of losing muscle size can reinforce body dissatisfaction and make stopping difficult without support.',
      },
    ],
    awarenessNote:
      'Mental well-being is a core pillar of fitness. If you or someone you know is struggling with mood changes or pressure around body image, reaching out to a doctor or counselor helps.',
    variability:
      'Not everyone experiences the same emotional effects; prior mental health history, sleep, stress, social environment, and specific substances all play a role.',
  },
  {
    id: 'skin',
    label: 'Skin and Hair',
    shortLabel: 'Skin & Hair',
    icon: 'Sparkles',
    severity: 'Visible Effects',
    badgeType: 'warning',
    hotspot: { cx: 66, cy: 148, r: 8.5 },
    summary:
      'Changes in circulating androgens can directly stimulate oil glands and hair follicles, causing visible dermatological and hair-pattern changes.',
    effects: [
      {
        title: 'Severe acne & oily skin',
        detail: 'Increased sebum production can trigger persistent acne, often affecting the face, shoulders, chest, and back.',
      },
      {
        title: 'Accelerated hair thinning',
        detail: 'In people genetically prone to pattern hair loss, excess androgens may speed up scalp hair thinning or receding.',
      },
      {
        title: 'Stretch marks & skin changes',
        detail: 'Rapid changes in tissue size can cause pronounced stretch marks, and fluid retention can change skin appearance.',
      },
      {
        title: 'Voice & body-hair changes in females',
        detail: 'Non-medical androgen exposure in females can contribute to increased facial/body hair and voice deepening, some of which may be permanent.',
      },
    ],
    awarenessNote:
      'Visible changes are often among the earliest outward signs that hormone balance is being pushed outside its normal range.',
    variability:
      'Genetics strongly influence whether someone develops acne, hair thinning, or other dermatological changes.',
  },
  {
    id: 'adolescent',
    label: 'Adolescent Health',
    shortLabel: 'Adolescents',
    icon: 'GraduationCap',
    severity: 'Elevated Vulnerability',
    badgeType: 'danger',
    hotspot: { cx: 152, cy: 190, r: 9 },
    summary:
      'Adolescence is a critical period of natural growth—bones, organs, hormones, and the brain are still actively maturing. Introducing unprescribed anabolic steroids during this stage carries heightened long-term concerns.',
    effects: [
      {
        title: 'Premature growth-plate closure',
        detail: 'External hormone surges can signal growth plates in long bones to close early, potentially limiting final adult height.',
      },
      {
        title: 'Disrupted puberty progression',
        detail: 'Natural hormonal rhythms that guide healthy maturation can be interrupted before they stabilize.',
      },
      {
        title: 'Developing brain vulnerability',
        detail: 'Emotional regulation and decision-making circuits continue maturing through the teenage years and early twenties.',
      },
      {
        title: 'Increased injury & habit risks',
        detail: 'Rapid increases in muscle force may outpace developing tendons and ligaments, and early misuse can establish harmful long-term habits.',
      },
    ],
    awarenessNote:
      'Teenagers and young adults naturally experience strong potential for strength gains through balanced food, quality sleep, and structured age-appropriate training.',
    variability:
      'Because developmental timing varies across teens, any health concern during adolescence is best discussed with a pediatrician, sports physician, or qualified healthcare provider.',
  },
];
