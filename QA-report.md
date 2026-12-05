# ClearDay Cleaning | Website QA report

**Build tested:** Local portfolio demo · **Date:** December 5, 2026  
**Environment:** ChatGPT in-app browser with 375 px and 1280 px viewport widths

| Test | Steps | Expected and observed result | Status |
|---|---|---|---|
| Service navigation | Open Home, select Explore services, then Get a deep cleaning quote | Quote page opens with Deep cleaning selected | Pass |
| Required fields | Submit the preselected Deep cleaning form without entering other details | Name, email and home size show errors. Focus moves to Full name. | Pass |
| Invalid email | Enter a name and home size, type an email without an @ sign, then submit | Email error remains visible and the form stays open | Pass |
| Valid submission | Correct the email and submit with notes blank | Confirmation shows Deep cleaning and 2 bedrooms. Focus moves to the confirmation heading. | Pass |
| Start over | Select Start another request | The form reopens with the name field empty and focused | Pass |
| Responsive layout | Open Home, Services, and Get a quote at widths of 375 px and 1280 px | Each page fits without horizontal scrolling. The home photo loads. | Pass |

The form simulates a quote submission in the browser. It does not send or store entries. Testing used a browser viewport override and did not cover physical devices or multiple browser engines.
