/**
 * Official Google Forms Configuration for SteroidSafe
 * ---------------------------------------------------------------------------
 * Replace the placeholder strings below with your real official Google Forms
 * URLs once you have created the three forms in Google Forms, OR set the
 * matching VITE_* environment variables in a local `.env` file.
 *
 * Accepted URL formats:
 *   - View / share link: https://docs.google.com/forms/d/e/<FORM_ID>/viewform
 *   - Short link:        https://forms.gle/<SHORT_ID>
 *   - Embed link:        https://docs.google.com/forms/d/e/<FORM_ID>/viewform?embedded=true
 *
 * IMPORTANT: Do NOT put fake or invented URLs here. While a value remains
 * empty or uses a placeholder, SteroidSafe displays a helpful configuration
 * message instead of pretending to accept or submit responses.
 */

export const AWARENESS_SURVEY_FORM_URL =
  import.meta.env.VITE_GOOGLE_FORM_SURVEY_URL || 'YOUR_AWARENESS_SURVEY_FORM_URL';

export const AWARENESS_SURVEY_EMBED_URL =
  import.meta.env.VITE_GOOGLE_FORM_SURVEY_EMBED_URL || 'YOUR_AWARENESS_SURVEY_EMBED_URL';

export const USER_REGISTRATION_FORM_URL =
  import.meta.env.VITE_GOOGLE_FORM_REGISTRATION_URL || 'YOUR_USER_REGISTRATION_FORM_URL';

export const USER_REGISTRATION_EMBED_URL =
  import.meta.env.VITE_GOOGLE_FORM_REGISTRATION_EMBED_URL || 'YOUR_USER_REGISTRATION_EMBED_URL';

export const WEBSITE_FEEDBACK_FORM_URL =
  import.meta.env.VITE_GOOGLE_FORM_FEEDBACK_URL || 'YOUR_WEBSITE_FEEDBACK_FORM_URL';

export const WEBSITE_FEEDBACK_EMBED_URL =
  import.meta.env.VITE_GOOGLE_FORM_FEEDBACK_EMBED_URL || 'YOUR_WEBSITE_FEEDBACK_EMBED_URL';

export const GOOGLE_FORMS_URLS = {
  survey: {
    viewUrl: AWARENESS_SURVEY_FORM_URL,
    embedUrl: AWARENESS_SURVEY_EMBED_URL,
    configKey: 'AWARENESS_SURVEY_FORM_URL',
    embedConfigKey: 'AWARENESS_SURVEY_EMBED_URL',
    envKey: 'VITE_GOOGLE_FORM_SURVEY_URL',
    embedEnvKey: 'VITE_GOOGLE_FORM_SURVEY_EMBED_URL',
  },
  register: {
    viewUrl: USER_REGISTRATION_FORM_URL,
    embedUrl: USER_REGISTRATION_EMBED_URL,
    configKey: 'USER_REGISTRATION_FORM_URL',
    embedConfigKey: 'USER_REGISTRATION_EMBED_URL',
    envKey: 'VITE_GOOGLE_FORM_REGISTRATION_URL',
    embedEnvKey: 'VITE_GOOGLE_FORM_REGISTRATION_EMBED_URL',
  },
  feedback: {
    viewUrl: WEBSITE_FEEDBACK_FORM_URL,
    embedUrl: WEBSITE_FEEDBACK_EMBED_URL,
    configKey: 'WEBSITE_FEEDBACK_FORM_URL',
    embedConfigKey: 'WEBSITE_FEEDBACK_EMBED_URL',
    envKey: 'VITE_GOOGLE_FORM_FEEDBACK_URL',
    embedEnvKey: 'VITE_GOOGLE_FORM_FEEDBACK_EMBED_URL',
  },
};

/**
 * Checks whether a value is a valid, non-placeholder Google Forms URL.
 */
export function isConfiguredGoogleFormUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('YOUR_')) return false;
  try {
    const parsed = new URL(trimmed);
    const validHost =
      parsed.hostname === 'docs.google.com' || parsed.hostname === 'forms.gle';
    if (parsed.protocol !== 'https:' || !validHost) return false;
    if (parsed.hostname === 'docs.google.com') {
      return parsed.pathname.startsWith('/forms/');
    }
    return parsed.pathname.length > 1;
  } catch {
    return false;
  }
}

/**
 * Resolves the best iframe embed URL for a configured Google Form.
 * If an explicit embed URL is configured, it is used directly.
 * Otherwise, if the view URL is a docs.google.com/forms/.../viewform link,
 * `?embedded=true` is appended automatically.
 */
export function resolveGoogleFormEmbedUrl(viewUrl, embedUrl) {
  if (isConfiguredGoogleFormUrl(embedUrl)) {
    return embedUrl.trim();
  }
  if (!isConfiguredGoogleFormUrl(viewUrl)) {
    return '';
  }
  try {
    const parsed = new URL(viewUrl.trim());
    if (parsed.hostname === 'docs.google.com' && parsed.pathname.includes('/viewform')) {
      parsed.searchParams.set('embedded', 'true');
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}
