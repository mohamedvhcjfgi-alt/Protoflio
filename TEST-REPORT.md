# Test report

**Browser used:** Chromium 144.0.7559.96 (headless)

## Results

- All five pages render with one main heading and the correct active navigation item.
- Responsive-width checks passed at 320, 375, 390, 430, 768, 1024 and 1365 CSS pixels. No horizontal overflow was detected on any page.
- Arabic mode passed on all five pages, including RTL direction and overflow checks.
- Mobile navigation opens, closes, and responds to the Escape key.
- Project filters passed for hardware, concepts, software/coursework and all work.
- Skills filters passed for foundations, hardware exposure, digital tools, interests and all areas.
- Project detail disclosures open correctly.
- The decorative radar animation pauses and resumes through its control.
- Reduced-motion mode leaves reveal content visible.
- Internal page links and fragment targets were checked; no missing local targets were found.
- No JavaScript page errors or browser-console errors were observed during the interaction checks.

## Size and dependencies

The source folder is approximately 113 KB before compression. All CSS, JavaScript and the favicon are local. The project uses no external libraries, fonts, image CDNs or paid plugins.

## Scope note

These checks cover the site files and interactions in a browser test harness. The website has not been deployed to a public domain. Final contact links and the academic/project facts marked as awaiting confirmation should be completed before public launch.
