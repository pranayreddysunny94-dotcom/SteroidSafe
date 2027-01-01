export const QUIZ_LEVELS = [
  {
    id: 'Beginner',
    title: 'Beginner',
    subtitle: 'Foundational awareness',
    description: 'Core concepts on what anabolic steroids are, myths vs facts, and basic safe fitness.',
    questionCount: 8,
  },
  {
    id: 'Intermediate',
    title: 'Intermediate',
    subtitle: 'Health risks & causes',
    description: 'Body-system effects, hormonal disruption, social pressures, and medical supervision.',
    questionCount: 8,
  },
  {
    id: 'Advanced',
    title: 'Advanced',
    subtitle: 'Deep health literacy',
    description: 'Nuanced distinctions, adolescent vulnerability, organ strain, and evidence evaluation.',
    questionCount: 8,
  },
];

export const QUIZ_QUESTIONS = [
  // ---- BEGINNER (8) ----
  {
    id: 'b1',
    level: 'Beginner',
    category: 'Steroid Basics',
    question: 'What are anabolic-androgenic steroids primarily modeled after?',
    options: [
      'Natural vitamins found in leafy greens',
      'The male sex hormone testosterone',
      'Water-soluble minerals in sports drinks',
      'Digestive enzymes produced in the stomach',
    ],
    correctIndex: 1,
    explanation:
      'Anabolic-androgenic steroids are synthetic substances related to testosterone, which influences muscle-building (anabolic) and male sex-characteristic (androgenic) effects.',
  },
  {
    id: 'b2',
    level: 'Beginner',
    category: 'Steroid Basics',
    question: 'Which statement best describes the difference between medical steroid use and misuse?',
    options: [
      'There is no difference; all steroid use is identical',
      'Medical use is prescribed and monitored by a clinician for a specific condition',
      'Misuse only happens if someone skips cardio workouts',
      'Medical use is solely for winning athletic competitions',
    ],
    correctIndex: 1,
    explanation:
      'Legitimate medical treatment involves a qualified clinician prescribing a specific medication and monitoring the patient, whereas misuse refers to taking substances without medical need or supervision.',
  },
  {
    id: 'b3',
    level: 'Beginner',
    category: 'Health Risks',
    question: 'Which body system can be strained when anabolic steroids are misused outside medical care?',
    options: [
      'Only the fingernails',
      'Multiple systems including heart, liver, hormonal, and mental health',
      'Only the sense of taste',
      'None if the person drinks enough water',
    ],
    correctIndex: 1,
    explanation:
      'Non-medical anabolic steroid misuse has been associated with potential effects across cardiovascular, liver, endocrine/hormonal, reproductive, skin, and mental health systems.',
  },
  {
    id: 'b4',
    level: 'Beginner',
    category: 'Myths and Misconceptions',
    question: 'Is rapid muscle growth automatically a sign of better overall health?',
    options: [
      'Yes, bigger muscles always equal healthier organs',
      'Yes, as long as it happens in less than one month',
      'No, overall health also depends on heart, liver, hormone, and mental well-being',
      'No, because strength training is unhealthy',
    ],
    correctIndex: 2,
    explanation:
      'Appearance alone does not reflect internal health markers such as blood pressure, cholesterol balance, organ health, or emotional well-being.',
  },
  {
    id: 'b5',
    level: 'Beginner',
    category: 'Safe Fitness',
    question: 'Which combination best supports sustainable, natural fitness progress?',
    options: [
      'Overtraining every day with minimal sleep',
      'Structured training, balanced nutrition, hydration, and adequate recovery',
      'Skipping meals to lose weight rapidly',
      'Copying extreme routines from unverified online accounts',
    ],
    correctIndex: 1,
    explanation:
      'Safe fitness relies on four steady pillars: structured progressive exercise, balanced whole-food nutrition, hydration, and adequate sleep/recovery.',
  },
  {
    id: 'b6',
    level: 'Beginner',
    category: 'Safe Fitness',
    question: 'Why are rest days important in a weekly workout plan?',
    options: [
      'They stop you from ever getting stronger',
      'They give muscles, joints, and the nervous system time to repair and adapt',
      'They are only needed for professional athletes',
      'They replace the need to drink water',
    ],
    correctIndex: 1,
    explanation:
      'Exercise challenges your body, while recovery periods allow tissues to rebuild stronger and help reduce overtraining and injury risk.',
  },
  {
    id: 'b7',
    level: 'Beginner',
    category: 'Health Awareness',
    question: 'Which source is generally the most trustworthy for learning about steroid health risks?',
    options: [
      'Anonymous gym locker-room rumors',
      'Sponsored influencer posts selling quick results',
      'Recognized health authorities like WHO, NHS, NIH, or a licensed doctor',
      'Comment sections on social media videos',
    ],
    correctIndex: 2,
    explanation:
      'Evidence-based public health organizations and licensed healthcare professionals rely on peer-reviewed research rather than anecdotes or sales motives.',
  },
  {
    id: 'b8',
    level: 'Beginner',
    category: 'Myths and Misconceptions',
    question: 'Can SteroidSafe diagnose a medical condition or replace a doctor?',
    options: [
      'Yes, through its quiz score',
      'Yes, if you fill out the feedback form',
      'No, it is strictly an educational awareness platform',
      'Only for gym enthusiasts',
    ],
    correctIndex: 2,
    explanation:
      'SteroidSafe provides educational awareness only. It does not diagnose, treat, prescribe, or replace professional medical advice.',
  },

  // ---- INTERMEDIATE (8) ----
  {
    id: 'i1',
    level: 'Intermediate',
    category: 'Health Risks',
    question: 'How is anabolic steroid misuse commonly associated with cholesterol levels?',
    options: [
      'It lowers LDL ("bad") and raises HDL ("good") cholesterol',
      'It is linked to lower HDL ("good") and higher LDL ("bad") cholesterol',
      'It completely removes cholesterol from the bloodstream',
      'It has no known relationship with blood lipids',
    ],
    correctIndex: 1,
    explanation:
      'Anabolic steroid misuse is frequently associated with unfavorable cholesterol shifts—decreasing protective HDL and raising LDL—which adds cardiovascular strain.',
  },
  {
    id: 'i2',
    level: 'Intermediate',
    category: 'Health Risks',
    question: 'Why does introducing external anabolic hormones affect natural hormone production?',
    options: [
      'The body stops producing hormones permanently after a single meal',
      'It disrupts internal feedback loops, signaling the body to reduce its own production',
      'External hormones turn directly into carbohydrates',
      'It doubles natural hormone production forever',
    ],
    correctIndex: 1,
    explanation:
      'The brain and endocrine glands regulate hormone balance via negative feedback. Excess external hormones can suppress natural signaling.',
  },
  {
    id: 'i3',
    level: 'Intermediate',
    category: 'Health Risks',
    question: 'Which emotional or psychological change has been associated with steroid misuse in some individuals?',
    options: [
      'Guaranteed calm and zero stress at all times',
      'Mood swings, irritability, anxiety, or low mood during withdrawal',
      'Elimination of all body-image concerns',
      'Improved memory for every single person',
    ],
    correctIndex: 1,
    explanation:
      'Hormonal fluctuations can influence brain chemistry and emotional regulation, leading some people to experience mood instability, irritability, or depressive symptoms after stopping.',
  },
  {
    id: 'i4',
    level: 'Intermediate',
    category: 'Health Risks',
    question: 'Which group is particularly vulnerable to premature closure of bone growth plates from unprescribed steroid use?',
    options: [
      'Retired endurance runners',
      'Adolescents whose bones are still actively growing',
      'Adults who walk for 30 minutes daily',
      'People who stretch after workouts',
    ],
    correctIndex: 1,
    explanation:
      'During adolescence, long-bone growth plates remain open. Excess external hormones can cause them to close early, potentially limiting final adult height.',
  },
  {
    id: 'i5',
    level: 'Intermediate',
    category: 'Myths and Misconceptions',
    question: 'How do prescribed corticosteroids (such as asthma inhalers) compare to anabolic-androgenic steroids?',
    options: [
      'They are the exact same compound',
      'They are distinct drug classes with different purposes and risk profiles',
      'Asthma inhalers are banned because they cause rapid muscle growth',
      'Neither requires medical guidance',
    ],
    correctIndex: 1,
    explanation:
      'Corticosteroids reduce inflammation for conditions like asthma or autoimmune issues; they are chemically and functionally different from anabolic-androgenic steroids.',
  },
  {
    id: 'i6',
    level: 'Intermediate',
    category: 'Health Awareness',
    question: 'Which factor commonly contributes to steroid misuse among young adults and college students?',
    options: [
      'Accurate health education from qualified doctors',
      'Social media ideals, peer pressure, and desire for rapid physical results',
      'Getting 8 hours of quality sleep every night',
      'Tracking balanced meals and hydration',
    ],
    correctIndex: 1,
    explanation:
      'Unrealistic online comparisons, peer influence, competitive pressure, and impatience for quick results are widely recognized drivers of risky behavior.',
  },
  {
    id: 'i7',
    level: 'Intermediate',
    category: 'Safe Fitness',
    question: 'What does "progressive training" mean in safe fitness education?',
    options: [
      'Lifting the heaviest possible weight on your very first day',
      'Gradually and safely increasing training challenge as technique and strength improve',
      'Ignoring pain and pushing through injuries',
      'Changing random exercises every single hour',
    ],
    correctIndex: 1,
    explanation:
      'Progressive training applies small, manageable increases in workload over time while maintaining good form and sufficient recovery.',
  },
  {
    id: 'i8',
    level: 'Intermediate',
    category: 'Health Risks',
    question: 'Why might liver strain from certain oral anabolic steroids go unnoticed at first?',
    options: [
      'Because liver stress never affects health',
      'Because early liver enzyme or tissue changes often produce no obvious symptoms',
      'Because gym lighting hides all internal signs',
      'Because drinking coffee reverses liver damage instantly',
    ],
    correctIndex: 1,
    explanation:
      'Many liver-related changes are asymptomatic in early stages and are only detected through clinical evaluation and laboratory blood work.',
  },

  // ---- ADVANCED (8) ----
  {
    id: 'a1',
    level: 'Advanced',
    category: 'Steroid Basics',
    question: 'Why is it inaccurate to claim that every person experiences identical risks from anabolic steroid misuse?',
    options: [
      'Risks only depend on gym membership cost',
      'Health outcomes vary by substance, duration, age, sex, genetics, and underlying health',
      'Only people who skip stretching experience risks',
      'Everyone is completely immune after age 21',
    ],
    correctIndex: 1,
    explanation:
      'Responsible medical communication acknowledges individual variability—genetics, baseline health, compound type, route, and duration all shape potential risks.',
  },
  {
    id: 'a2',
    level: 'Advanced',
    category: 'Health Risks',
    question: 'Which reproductive effect can occur in females exposed to non-medical anabolic-androgenic steroids?',
    options: [
      'Menstrual irregularities and certain androgenic changes such as voice deepening',
      'Guaranteed protection from hormonal disruption',
      'Improved bone growth plate flexibility',
      'No interaction with endocrine signaling',
    ],
    correctIndex: 0,
    explanation:
      'Excess androgens can disrupt menstrual cycles and cause virilizing effects such as increased body hair or voice deepening, some of which may be irreversible.',
  },
  {
    id: 'a3',
    level: 'Advanced',
    category: 'Health Risks',
    question: 'What is gynecomastia in the context of anabolic steroid misuse?',
    options: [
      'A cardiovascular warm-up exercise',
      'Enlargement of breast tissue in males due to altered hormone ratios and estrogen conversion',
      'A type of balanced recovery snack',
      'An indicator of optimal tendon flexibility',
    ],
    correctIndex: 1,
    explanation:
      'When excess androgens convert into estrogenic compounds via aromatase activity, the altered hormone balance can stimulate breast-tissue development in males.',
  },
  {
    id: 'a4',
    level: 'Advanced',
    category: 'Health Risks',
    question: 'How can structural heart changes such as left ventricular enlargement affect health over time?',
    options: [
      'They always guarantee a lower resting heart rate with zero risk',
      'They may impair efficient pumping and elevate long-term cardiovascular risk',
      'They exclusively strengthen the skin barrier',
      'They occur only from eating too many vegetables',
    ],
    correctIndex: 1,
    explanation:
      'Pathological thickening or enlargement of the heart’s main pumping chamber can reduce efficiency and increase vulnerability to rhythm and vascular complications.',
  },
  {
    id: 'a5',
    level: 'Advanced',
    category: 'Health Awareness',
    question: 'Which psychological pattern can make stopping non-medical steroid use harder for some individuals?',
    options: [
      'Fear of losing muscle size tied to body-image distress alongside withdrawal mood changes',
      'Over-reliance on eating fruit and whole grains',
      'Sleeping eight hours regularly',
      'Consulting a sports physician annually',
    ],
    correctIndex: 0,
    explanation:
      'Body-image pressures combined with fatigue or low mood during hormonal rebound can reinforce continued use, which is why non-judgmental professional support helps.',
  },
  {
    id: 'a6',
    level: 'Advanced',
    category: 'Myths and Misconceptions',
    question: 'Why should gym-goers remain cautious about poorly regulated online "muscle-building" supplements?',
    options: [
      'All supplements are automatically approved as prescription drugs everywhere',
      'Some unverified products have contained undeclared or prohibited substances',
      'Supplements can never interact with medications',
      'Expensive packaging guarantees clinical safety',
    ],
    correctIndex: 1,
    explanation:
      'Dietary supplement oversight varies worldwide. Unverified products sometimes carry inaccurate labels or undisclosed ingredients; checking credible standards and asking clinicians reduces risk.',
  },
  {
    id: 'a7',
    level: 'Advanced',
    category: 'Safe Fitness',
    question: 'In a balanced nutrition approach, what role do carbohydrates play for active individuals?',
    options: [
      'They are toxic and must be eliminated completely',
      'They provide primary energy to fuel workouts and replenish muscle glycogen',
      'They only affect hair growth',
      'They replace the need for protein and hydration',
    ],
    correctIndex: 1,
    explanation:
      'Whole-food carbohydrates supply accessible energy for physical activity and help restore glycogen stores after exercise, working alongside protein and healthy fats.',
  },
  {
    id: 'a8',
    level: 'Advanced',
    category: 'Health Awareness',
    question: 'What is the most responsible first step if a friend discloses they are experiencing concerning symptoms from unprescribed steroid use?',
    options: [
      'Search anonymous forums for guesswork remedies',
      'Shame or lecture them until they stop talking',
      'Listen without judgment and encourage confidential evaluation by a qualified healthcare professional',
      'Advise them to stop discussing it permanently',
    ],
    correctIndex: 2,
    explanation:
      'Empathetic, non-judgmental support encourages people to seek safe, confidential medical guidance where risks and safe next steps can be properly evaluated.',
  },
];
