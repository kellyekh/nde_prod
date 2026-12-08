# Angular 20 upgrade check (February 2027)

Ex Libris upgrades Primo NDE from Angular 19 to Angular 20 in the February 2027 release:

- **Sandbox:** January 24, 2027
- **Production:** February 7, 2027

This folder's files live outside `assets/`, so they are never included in the upload zip.

## Do we need to change anything?

No CSS changes are required. Ex Libris's migration guide says only CSS that sets Angular Material design tokens (`--mdc-*` and some `--mat-*` variables) is affected. Our package has none in use:

- No `--mat-*` tokens.
- One `--mdc-icon-button-icon-size`, in `custom.css` (the `mat-mdc-icon-button svg` rule). That rule already matches nothing: its selector is missing a leading dot. It can be deleted any time; renaming it isn't needed.
- Our `--sys-*` colors are NDE's own variables and are not in the migration list.
- We have no custom Angular module, so nothing needs rebuilding.

The remaining risk is that Angular 20 changes Primo's page structure or class names (`.mat-mdc-button`, `.mdc-button__label`, `mat-icon[data-mat-icon-name]`, the snackbar classes and so on). Our CSS and `custom.js` depend on those. The health check below tests every one of them.

## The health check

`tools/nde-health-check.js` checks that each Primo page part our CSS and JS hook into is still there, and that our JS ran. It doesn't change anything on the page.

**To run it:** open a page below, open Developer Tools (Cmd+Option+J in Chrome), paste the whole file into the Console and press Return. The first line shows the Angular version and how many checks are MISSING. A table lists each check:

- **OK:** found.
- **not here:** a conditional check (for example, signed out only or digital records only) that doesn't apply to this page. This is fine if the baseline also says "not here".
- **MISSING:** a check that should always be there. Investigate it.

Compare each page with the baseline below. Anything that was OK in the baseline and is now "not here" or MISSING needs a look.

### Pages to check (signed out)

| # | Page | URL (production; for the sandbox, swap in the sandbox host and view) |
|---|---|---|
| 1 | Home | `/nde/home?vid=01CACCL_AHC:NDE` |
| 2 | Search results | search **climate change** |
| 3 | Search results, phone width | same, with the window narrowed to phone size (or Device Toolbar in Developer Tools) |
| 4 | Print book record | *Climate change*, `docid=alma991002314535305262` (first result for climate change) |
| 5 | Digital files record | *Survey of accounting*, `docid=alma991002468199905262` |
| 6 | Check for Online Access record | `docid=cdi_cambridge_journals_10_1017_asr_2026_10260` |
| 7 | Online Textbooks | `/nde/collectionDiscovery?vid=01CACCL_AHC:NDE&collectionId=81113511170005262` |

### Also check by hand, signed in

The script ran signed out only. After signing in, open these and look at the Requests section (see `requests-section-customizations.md`):

- *Elementary statistics* (`alma991002403015005262`): our "no request options" notice.
- *Undocumented lives* (`alma991002027329705262`): request cards and their buttons.
- The user-account initials circle in the header, which should be 32px.

## Baseline: production, Angular 19.1.3, December 8, 2026

All 7 pages: **0 MISSING.**

| Page | Results |
|---|---|
| 1 Home | Logo, user icon, back-to-top, report-a-problem, Search Tips links, footer, chat tab and label, banner, search heading, 5 quick links, book slider (30 slides), featured collection: all OK. Sign-in bar: not here (it appears on results). |
| 2 Results | Everything on Home plus the sign-in pop-up, moved into the yellow bar with all of its parts (surface, label, content, text, close X), Filters icon, 11 `.mat-title-medium` titles: all OK. |
| 3 Results, phone | Mobile Filters button label: OK. |
| 4 Print book | 8 record action icons, availability status, Requests section, 2 locations, Requests sign-in notice (icon, button label, box), Links section, harmful-language note and "Learn more": all OK. |
| 5 Digital files | As above (no availability status line on this record, which is expected) plus View It section, lock icon, our Sign in button, `.mat-body-medium` text: all OK. |
| 6 Check for Online Access | Availability status, Requests sign-in notice, our online-access step cards, Links section and harmful-language "Learn more": all OK. |
| 7 Online Textbooks | Collection top bar, search box, our search tip, breadcrumbs, Sort by: all OK. |

## Plan

1. **January 24 to February 7:** upload the current package to the sandbox view, run the check on all 7 pages and do the signed-in checks. Fix anything that changed in the TEST repo first.
2. **February 7 or 8:** run the check again on production.
3. If something breaks, update `custom.css` or `custom.js`, zip, and re-upload the package.
