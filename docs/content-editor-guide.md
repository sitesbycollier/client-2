# AIM Website Content Guide

## Sign In

Open https://app.pagescms.org/github/sitesbycollier/client-2/main and sign in
with the email address invited to the project. Stay on `main`.

Use the free plan. Routine content editing, repository photo uploads, and
collaborators do not need Pro, cloud storage, API keys, or another subscription.

## Edit Wording and Images

Open **Page wording and images**, choose the page, edit its labeled fields,
then **Save**. Header and footer wording have their own editors in that group.
Each section has its existing headings, paragraphs, and images. Lists can be
reordered and edited. Keep navigation labels and button text short.

Use **Contact, links and site settings** for the public email, phone, social
profiles, Stripe donation link, and search-result title and description. A blank
Instagram link hides that icon. Leave the working Airtable and Brevo links alone
unless those accounts provide replacement embed links.

The campaign goal is included in the page wording. When changing it, update
the homepage, campaign page, and footer together so the amounts agree.

## Add Gallery Photos

1. Open **Gallery albums** and choose **New entry** or an existing album.
2. Enter the album name, date, and optional description.
3. Under **Album photos**, select or upload multiple JPG, PNG, or WebP images.
4. Rearrange the photos as desired. An optional cover can override the first photo.
5. Leave **Show album on website** enabled and save.

Small display-order numbers appear first. An empty album does not appear on the
website. Disable **Show album on website** to hide an album without deleting it.
Optional captions can be assigned to individual photos below the bulk photo list.
The website automatically makes web-sized photos and thumbnails during publishing.
For practical uploads, use batches and avoid giant camera originals; export phone
HEIC photos as JPG first.

Remove a photo from the album before deleting its upload from the Media library.
Do not delete images still used by a page, board member, or another album.
This is a staff-managed gallery, not an anonymous public upload form. Only upload
photos AIM has permission to publish. Never upload private records or credentials:
the website's repository and its history are public.

## Manage Board Members

Open **Board members / Meet the Team**. Add a member's name, position, optional
biography, and optional portrait. Smaller display-order numbers appear first.
Disable **Show member on website** to hide a member. Save when finished.

The section appears on About after the first visible member is added; it is hidden
while the member list is empty. No placeholder people are published.

## Events, Email, and Donations

- Add, edit, and delete events and flyers in **Airtable**, as before.
- Manage subscribers and send campaigns in **Brevo**.
- Manage donations, payouts, and receipts in **Stripe**.

Pages CMS manages the website's content, not those services' accounts or data.

## Publishing

Saving writes the change to GitHub. **Publish AIM website** runs automatically,
checks the content and images, builds the website, and publishes it. Allow a few
minutes, then refresh https://aim-hotsprings.org. No manual build or push is needed.
Uploading a photo alone does not place it in an album: select it in the album and save.

If a check fails, the last successful site stays online. Check the run at
https://github.com/sitesbycollier/client-2/actions, correct the named field (for
example, replace a missing image), and save again. Every saved edit is recorded
in GitHub history; a repository manager can restore an older version if needed.

## Organization Access and Ownership

A project manager can open **Collaborators** and invite the organization's editors
by email. Invitees do not need GitHub accounts. Free collaborators can manage all
configured content and media, but cannot change the site's code or CMS configuration.
Per-person restrictions require Pro and are not part of this setup.

For independence from Garrett, AIM should designate its own long-term project
manager with GitHub write access and keep organization-controlled recovery access
to its domain, Airtable, Brevo, and Stripe. Do not share passwords between editors.
Inviting editors does not transfer domain or GitHub repository ownership.

Routine updates no longer need a developer. Layout changes, new functionality,
dependency/security maintenance, and hosting/account issues can still require
technical help. Existing Stripe fees and any existing email-service charges are
unchanged; this setup adds no new paid service.
