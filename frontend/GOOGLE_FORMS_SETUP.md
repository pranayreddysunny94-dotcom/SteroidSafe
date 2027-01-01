# Google Forms Setup Guide for SteroidSafe

Because no Google account / Google Forms API is connected to this workspace, the three official Google Forms have **not** been invented or fabricated. Instead, SteroidSafe is wired to accept your real official Google Forms URLs via a single configuration file (or `.env`).

## Step 1: Create the Three Forms in Google Forms

Go to <https://forms.google.com> and create **three separate forms** using the exact questions below.

---

### Form 1: Steroid Awareness Survey

- **Description:** Understand visitors' awareness and knowledge about anabolic steroid misuse. No name or sensitive medical history is requested.
- **Questions:**
  1. **Age group** *(Multiple choice)*: `Below 18`, `18–24`, `25–34`, `35 and above`
  2. **Have you heard about anabolic steroids?** *(Multiple choice)*: `Yes`, `No`
  3. **Do you know the difference between medical steroid use and misuse?** *(Multiple choice)*: `Yes`, `Somewhat`, `No`
  4. **Do you think steroid misuse can affect human health?** *(Multiple choice)*: `Yes`, `No`, `Not sure`
  5. **Which health risks associated with steroid misuse are you aware of?** *(Checkboxes)*: `Heart-related risks`, `Liver-related risks`, `Hormonal changes`, `Mental and emotional effects`, `Not aware of any`
  6. **What do you think influences people to misuse steroids?** *(Checkboxes)*: `Social media`, `Peer pressure`, `Body image expectations`, `Desire for rapid muscle growth`, `Other`
  7. **Where do you usually get fitness information?** *(Checkboxes or Multiple choice)*: `Fitness professionals`, `Social media`, `Friends`, `Healthcare professionals`, `Websites and online resources`
  8. **Would you like to learn more about safe fitness practices?** *(Multiple choice)*: `Yes`, `No`, `Maybe`
  9. **What additional awareness information would you like to see?** *(Paragraph — Optional)*

---

### Form 2: SteroidSafe User Registration

- **Description:** Explain clearly that information is collected solely to record voluntary interest in SteroidSafe educational activities, contact details are optional where practical, and sensitive medical details must not be submitted.
- **Questions:**
  1. **Full name** *(Short answer — Optional where practical)*
  2. **Email address** *(Short answer — Optional where practical)*
  3. **Age group** *(Multiple choice)*: `Below 18`, `18–24`, `25–34`, `35 and above`
  4. **Occupation** *(Multiple choice)*: `Student`, `Working professional`, `Athlete`, `Fitness enthusiast`, `Other`
  5. **City** *(Short answer — Optional where practical)*
  6. **Area of interest** *(Checkboxes)*: `Steroid awareness`, `Health risks`, `Safe fitness`, `Nutrition`, `General health education`
  7. **Consent to participate in educational activities** *(Required checkbox)*: `I understand this is a voluntary educational initiative and agree to participate. I will not submit sensitive medical information.`

---

### Form 3: SteroidSafe Feedback Form

- **Description:** Collect feedback about the website, navigation, and educational content.
- **Questions:**
  1. **Name (optional)** *(Short answer — Optional)*
  2. **Email (optional)** *(Short answer — Optional)*
  3. **Overall website rating** *(Multiple choice / Linear scale)*: `1 – Poor`, `2 – Fair`, `3 – Good`, `4 – Very Good`, `5 – Excellent`
  4. **How useful did you find the educational information?** *(Multiple choice)*: `Very useful`, `Useful`, `Somewhat useful`, `Not useful`
  5. **Which section did you find most useful?** *(Multiple choice)*: `About Steroids`, `Health Risks`, `Causes`, `Myth vs Fact`, `Awareness Quiz`, `Safe Fitness`, `Resources`
  6. **Was the website easy to navigate?** *(Multiple choice)*: `Yes`, `Somewhat`, `No`
  7. **What did you like most about SteroidSafe?** *(Paragraph — Optional)*
  8. **What improvements would you suggest?** *(Paragraph — Optional)*
  9. **Would you recommend this awareness platform to others?** *(Multiple choice)*: `Yes`, `No`, `Maybe`

---

## Step 2: Copy Your Official URLs

For each form in Google Forms:

1. Click **Send** (or **Publish** → share link).
2. Copy the **full View URL** (format: `https://docs.google.com/forms/d/e/<FORM_ID>/viewform`).
3. Click the **`<>` Embed HTML** tab and copy only the `src="..."` URL (format: `https://docs.google.com/forms/d/e/<FORM_ID>/viewform?embedded=true`).

> Tip: In Google Forms, make sure **Limit to 1 response** is turned **off** if you want visitors to fill it out without signing in, and keep **Collect email addresses** set to **Do not collect** so optional fields stay truly optional.

---

## Step 3: Paste the URLs into SteroidSafe

### Option A — Edit `src/config/googleFormsConfig.js`

Replace the placeholder strings in `src/config/googleFormsConfig.js`:

- `AWARENESS_SURVEY_FORM_URL` & `AWARENESS_SURVEY_EMBED_URL`
- `USER_REGISTRATION_FORM_URL` & `USER_REGISTRATION_EMBED_URL`
- `WEBSITE_FEEDBACK_FORM_URL` & `WEBSITE_FEEDBACK_EMBED_URL`

### Option B — Use a local `.env` file

Copy `.env.example` to `.env` and fill in:

```env
VITE_GOOGLE_FORM_SURVEY_URL=
VITE_GOOGLE_FORM_SURVEY_EMBED_URL=
VITE_GOOGLE_FORM_REGISTRATION_URL=
VITE_GOOGLE_FORM_REGISTRATION_EMBED_URL=
VITE_GOOGLE_FORM_FEEDBACK_URL=
VITE_GOOGLE_FORM_FEEDBACK_EMBED_URL=
```

Restart `npm run dev` (or run `npm run build`) after updating `.env`.
SteroidSafe will automatically detect the configured URLs, mark each card **Ready** on `/participate`, embed each form responsively, and provide a secure **Open Form in New Tab** fallback button.
