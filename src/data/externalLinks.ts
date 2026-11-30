import { settingsContent as settings } from "./.cms-content";

export const eventsSignupPath = "/updates";

const digits = settings.phone.replace(/\D/g, "");

export const contact = {
  email: settings.email,
  phoneHref: `tel:+${digits.length === 10 ? "1" : ""}${digits}`,
  phoneLabel: settings.phone,
};

export const donateUrl =
  import.meta.env.VITE_STRIPE_DONATE_URL || settings.donateUrl;

export const airtableEventsUrl =
  import.meta.env.VITE_AIRTABLE_EVENTS_EMBED_URL || settings.airtableEventsUrl;
export const brevoFormUrl =
  import.meta.env.VITE_BREVO_FORM_URL || settings.brevoFormUrl;
export const galleryUploadUrl =
  import.meta.env.VITE_GALLERY_UPLOAD_URL || settings.galleryUploadUrl;
export const galleryEmbedUrl =
  import.meta.env.VITE_GALLERY_EMBED_URL || settings.galleryEmbedUrl;
export const socialLinks = {
  facebook: settings.facebookUrl,
  instagram: settings.instagramUrl,
};
