---
version: 1
slug: "src-app-auth-login-page-tsx"
primary_target: "src/app/(auth)/login/page.tsx"
related_targets: ["src/app/(auth)/layout.tsx","src/app/(auth)/leaf.tsx","src/app/(auth)/change-password/page.tsx","src/app/(auth)/change-password/form.tsx"]
---

# Surface brief: Login (`/login`) and Change password (`/change-password`)

Mode: Operate. Inherits the Calendar Leaf world in DESIGN.md; this brief only holds what is true of the sign-in screens.

- **Who and when:** every pilot user, first thing each working morning (cookie expired, new laptop), and once more on first login when the temporary password must be replaced.
- **Job:** get in within seconds: email, password, Log in. Change password: replace the temporary password and carry on to Today.
- **Proof:** today's date printed the way Today prints it (month, year, the day numeral, weekday in English and Hindi), from the server's clock in the default workspace zone (Asia/Kolkata). No workspace data, no due times, no off-day colouring: logged out we do not know the reader's schedule, so nothing on the leaf claims one.
- **Untouched:** Better Auth sign-in, the 429 message, the change-password server action and its redirect, every copy string, every label, the error-message style, the footer line, the e2e selectors ("Email", "Password", "Log in" button and heading, "Email or password is wrong", "Current password", "New password", "Confirm new password", "Change password").
- **Anti-goals:** marketing copy or claims, a hero illustration, a centred floating card on grey, gradients, shadows on paper, anything that slows the morning login.

## Direction contract

THESIS: The sign-in screen is the morning's first leaf: today's date printed on a wall-calendar leaf with the firm's name at its foot, beside a ruled sign-in form. It refuses the generic centred login card with a logo floating above it.

OWN-WORLD: Calendar Leaf. White paper (night ink in dark), near-black ink; the leaf with its tear-off edge and punched holes, the heavy condensed Archivo numeral, the weekday in semi-condensed capitals with the Hindi weekday in Hind over a 2px ink rule; the sunrise mark and Dinacharya with दिनचर्या printed at the leaf's foot like the firm's name on an office calendar; the form's heading standing on a 2px ink rule; indigo for the one primary action; red only as the error's ink and margin rule.

STORY: The user sees today's date and the name at a glance, the cursor is already in Email, they type email and password (eye toggle to check it), press Log in, and land on Today, where the same leaf greets them. On first login the same frame asks for the new password instead.

FIRST VIEWPORT: Desktop: one sheet centred on the page, the 300px leaf at left (13.5rem numeral, as on Today) and the sign-in form at right (Log in over a 2px ink rule, the one-line instruction, Email, Password, the full-width indigo Log in), the footer line under a hairline across the sheet. Phone: the leaf folds into a band (numeral beside month and weekday, name at its foot) above the form, all within the first screen.

FORM: Calendar leaf beside a ruled form (the brief's own composition); seed: none (pinned) "Login (still a card layout)" (the user's list) with DESIGN.md's "Do carry this world into the remaining screens, … then Login"

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Signature: the leaf's foot. Like the firm's name printed under an office calendar's date, the sunrise mark, Dinacharya and दिनचर्या sit below the weekday on today's leaf; it is the only place the full bilingual name is printed.
