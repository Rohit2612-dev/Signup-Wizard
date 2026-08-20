# CampusLoop — Signup Wizard

A front-end-only replica of a 4-step campus-social signup flow: landing page →
terms & conditions → email/OTP verification → profile → identity → campus, ending
in a success screen. Built with React + Vite, no backend — everything is simulated
in-browser.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Flow

1. **Landing page** — email entry, validated on blur/submit, routes into the wizard.
2. **Terms & Conditions** — reachable from the landing page and from Step 4 of the
   wizard (opens inline, without losing anything you've already typed).
3. **Step 1 — Account**: enter email → send a 6-digit code → verify. Demo code is
   `123456`. Wrong codes shake the inputs, count down remaining attempts, and lock
   after 5 tries until you request a new code. Resend has a 30s cooldown.
4. **Step 2 — Profile**: full name (letters only, 2–50 chars), date of birth, and a
   10-digit phone number. Age is computed from DOB and **anyone under 18 is blocked
   with an explicit error** — the reference app doesn't surface this, so it's one of
   the deliberate improvements called out in the assessment brief.
5. **Step 3 — Identity**: pronouns (with a self-describe option), an optional bio
   with a live character counter that also rejects whitespace-only text, and up to
   5 interest chips.
6. **Step 4 — Campus**: cascading State → City → College dropdowns (each resets its
   children on change), a required Terms acceptance checkbox, and profile
   submission. Submission has a realistic ~12% simulated failure rate to exercise
   the global error banner and retry path.
7. **Success screen** — summary of the created profile with a restart action.

## Notable UX improvements over a typical "as-is" clone

- Explicit 18+ age gate with a clear inline error (see Step 2).
- OTP screen redesigned as individual auto-advancing digit boxes with paste
  support, a visible attempts counter, lockout state, and a resend cooldown timer
  — rather than a single free-text code field.
- Editable email from the OTP screen without losing the rest of the form.
- Global toasts for background actions (code sent, code resent, disabled demo
  buttons) plus inline field errors for anything the user needs to fix directly.
- Step pips let you jump back to any completed step; forward steps are locked
  until prior ones are valid.
- Buttons disable and show a spinner during every simulated async action to
  prevent duplicate submissions.

## Stack

- React 18 + Vite 5, plain CSS (custom properties, no framework)
- Poppins (display/body) + JetBrains Mono (step tags, OTP digits) via Google Fonts
