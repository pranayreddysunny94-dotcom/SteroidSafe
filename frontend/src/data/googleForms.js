export const GOOGLE_FORMS_DEFINITIONS = [
  {
    id: 'survey',
    route: '/participate/survey',
    badge: 'Form 1 • Survey',
    title: 'Awareness Survey',
    fullTitle: 'Steroid Awareness Survey',
    icon: 'ClipboardList',
    estimatedTime: '3–4 min',
    shortDescription:
      'Share what you already know about anabolic steroid misuse, health risks, influences, and where you get fitness information.',
    purposeNote:
      'Collected through Google Forms solely to understand awareness levels and improve future educational topics. No name or sensitive medical history is requested.',
    questions: [
      {
        number: 1,
        prompt: 'Age group',
        type: 'Multiple choice',
        options: ['Below 18', '18–24', '25–34', '35 and above'],
      },
      {
        number: 2,
        prompt: 'Have you heard about anabolic steroids?',
        type: 'Multiple choice',
        options: ['Yes', 'No'],
      },
      {
        number: 3,
        prompt: 'Do you know the difference between medical steroid use and misuse?',
        type: 'Multiple choice',
        options: ['Yes', 'Somewhat', 'No'],
      },
      {
        number: 4,
        prompt: 'Do you think steroid misuse can affect human health?',
        type: 'Multiple choice',
        options: ['Yes', 'No', 'Not sure'],
      },
      {
        number: 5,
        prompt: 'Which health risks associated with steroid misuse are you aware of?',
        type: 'Checkboxes (select all that apply)',
        options: [
          'Heart-related risks',
          'Liver-related risks',
          'Hormonal changes',
          'Mental and emotional effects',
          'Not aware of any',
        ],
      },
      {
        number: 6,
        prompt: 'What do you think influences people to misuse steroids?',
        type: 'Checkboxes (select all that apply)',
        options: [
          'Social media',
          'Peer pressure',
          'Body image expectations',
          'Desire for rapid muscle growth',
          'Other',
        ],
      },
      {
        number: 7,
        prompt: 'Where do you usually get fitness information?',
        type: 'Checkboxes or multiple choice',
        options: [
          'Fitness professionals',
          'Social media',
          'Friends',
          'Healthcare professionals',
          'Websites and online resources',
        ],
      },
      {
        number: 8,
        prompt: 'Would you like to learn more about safe fitness practices?',
        type: 'Multiple choice',
        options: ['Yes', 'No', 'Maybe'],
      },
      {
        number: 9,
        prompt: 'What additional awareness information would you like to see?',
        type: 'Long answer (optional)',
        options: [],
      },
    ],
  },
  {
    id: 'register',
    route: '/participate/register',
    badge: 'Form 2 • Registration',
    title: 'User Registration',
    fullTitle: 'SteroidSafe User Registration',
    icon: 'UserPlus',
    estimatedTime: '2 min',
    shortDescription:
      'Register your voluntary interest in the SteroidSafe awareness initiative and choose the educational topics that matter most to you.',
    purposeNote:
      'Information collected in this form is used solely to record voluntary participation and tailor educational awareness activities. Name and contact fields should be kept optional wherever practical, and no sensitive medical details should be submitted.',
    questions: [
      {
        number: 1,
        prompt: 'Full name (optional where practical)',
        type: 'Short answer',
        options: [],
      },
      {
        number: 2,
        prompt: 'Email address (optional where practical)',
        type: 'Short answer (email)',
        options: [],
      },
      {
        number: 3,
        prompt: 'Age group',
        type: 'Multiple choice',
        options: ['Below 18', '18–24', '25–34', '35 and above'],
      },
      {
        number: 4,
        prompt: 'Occupation',
        type: 'Multiple choice',
        options: [
          'Student',
          'Working professional',
          'Athlete',
          'Fitness enthusiast',
          'Other',
        ],
      },
      {
        number: 5,
        prompt: 'City',
        type: 'Short answer',
        options: [],
      },
      {
        number: 6,
        prompt: 'Area of interest',
        type: 'Checkboxes or multiple choice',
        options: [
          'Steroid awareness',
          'Health risks',
          'Safe fitness',
          'Nutrition',
          'General health education',
        ],
      },
      {
        number: 7,
        prompt: 'Consent to participate in educational activities',
        type: 'Checkbox (required before submission)',
        options: [
          'I understand this is a voluntary educational initiative and agree to participate. I will not submit sensitive medical information.',
        ],
      },
    ],
  },
  {
    id: 'feedback',
    route: '/participate/feedback',
    badge: 'Form 3 • Feedback',
    title: 'Website Feedback',
    fullTitle: 'SteroidSafe Feedback Form',
    icon: 'MessageSquareText',
    estimatedTime: '2–3 min',
    shortDescription:
      'Tell us what worked well on SteroidSafe, which educational modules were most useful, and what we should improve next.',
    purposeNote:
      'Collected through Google Forms solely to evaluate website usability, educational clarity, and navigation. Name and email remain completely optional.',
    questions: [
      {
        number: 1,
        prompt: 'Name (optional)',
        type: 'Short answer',
        options: [],
      },
      {
        number: 2,
        prompt: 'Email (optional)',
        type: 'Short answer (email)',
        options: [],
      },
      {
        number: 3,
        prompt: 'Overall website rating',
        type: 'Multiple choice / linear scale',
        options: [
          '1 – Poor',
          '2 – Fair',
          '3 – Good',
          '4 – Very Good',
          '5 – Excellent',
        ],
      },
      {
        number: 4,
        prompt: 'How useful did you find the educational information?',
        type: 'Multiple choice',
        options: ['Very useful', 'Useful', 'Somewhat useful', 'Not useful'],
      },
      {
        number: 5,
        prompt: 'Which section did you find most useful?',
        type: 'Multiple choice',
        options: [
          'About Steroids',
          'Health Risks',
          'Causes',
          'Myth vs Fact',
          'Awareness Quiz',
          'Safe Fitness',
          'Resources',
        ],
      },
      {
        number: 6,
        prompt: 'Was the website easy to navigate?',
        type: 'Multiple choice',
        options: ['Yes', 'Somewhat', 'No'],
      },
      {
        number: 7,
        prompt: 'What did you like most about SteroidSafe?',
        type: 'Long answer (optional)',
        options: [],
      },
      {
        number: 8,
        prompt: 'What improvements would you suggest?',
        type: 'Long answer (optional)',
        options: [],
      },
      {
        number: 9,
        prompt: 'Would you recommend this awareness platform to others?',
        type: 'Multiple choice',
        options: ['Yes', 'No', 'Maybe'],
      },
    ],
  },
];

export const GOOGLE_FORMS_PRIVACY_POINTS = [
  'Responses are collected directly through Google Forms — not through SteroidSafe’s local browser storage.',
  'Submitted data is handled by Google’s form service according to Google’s privacy policies and the form owner’s settings.',
  'Only information necessary for each form’s stated educational purpose should be collected.',
  'Please do not submit sensitive personal medical records, diagnoses, or private health details.',
];
