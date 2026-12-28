# Remaining edits (paste this to Claude Code inside the live project)

The files in this folder are already fixed. Copy them over the same paths first.
Then make the edits below. Do not redesign anything or remove existing features.
If the project stores the Loan Process or home components elsewhere, search for the quoted text.

## 1. app/construction/page.tsx

Keep the existing metadata and calculator exactly as they are. Add:

    import { ConstructionIntro, ConstructionDetails } from "@/components/ConstructionContent";

Put `<ConstructionIntro />` directly above the calculator section and `<ConstructionDetails />` directly below it.
Then check that no global rule or wrapper hides these sections, including print styles for the calculator report.

## 2. Loan Process page (/Loan-Process)

Replace all three `https://www.huntington.com/mortgage/schmidt-ken` links
(two "Apply Now", one "Apply Online") with `https://www.huntington.com/mortgage/Schmidt-Ken`.

## 3. About page (/kenSchmidt)

The Apply Now href has a trailing space: `"https://www.huntington.com/mortgage/Schmidt-Ken "`. Remove the space.

## 4. Header menu "Other Loan Programs" (desktop and mobile)

Add, matching the existing items:

- Title: Traditional Financing
- Text: Conventional home loans with fixed and adjustable rate options.
- Icon: Landmark
- Link: /loan-programs?program=traditional

## 5. Home page loan program carousel

Add a "Traditional Financing" card in the same style as FHA, VA, Jumbo and Refinance.
Learn More link: /loan-programs?program=traditional
Check that the carousel arrows and dots still reach every card.

## 6. Coverage area

Use exactly: Coverage Area: Illinois, Wisconsin, and many other eligible states.

- Home page contact section: replace "Service Area: Illinois".
- Contact page: add the missing comma after "Wisconsin" and the final period.
- Search the project for "Service Area", "Coverage Area" and "additional eligible" and fix anything left.

## 7. Mortgage Banker

Search the project for "Banker ", ignoring case, and list every match. Replace any that describe Ken with "Mortgage Banker".
Headings can split the words, for example "MORTGAGE<br />Banker ", so do not search only for the full phrase.
Leave the home FAQ question "Are you a direct lender or a Banker ?" but show its answer for review.
Check every logo image in public/ for the words "Mortgage Banker ".

## 8. Verify

Run the production build. Open every page at desktop, tablet and mobile widths. Click every Apply Now button.
Test the calculator, View report and Reset. Report the files changed and the results.
