# Review Team follow-up: Skills Agency

The review observed production `5ab3e09`. The implementation starts from GitHub main `e4b8f21`, which already adds the bilingual public landing and presents the catalogue at `/app`. Approval-gated PR #7 is separate. Preserve legacy archive URLs for existing native clients.

| Review item | Disposition |
| --- | --- |
| 1. Commercial entry point | The report found no sales path, but the repository classifies this as a showcase. No invented pricing, paid engagements, or lead form. Added a description of the actual public product. |
| 2. Unclear value, English, repeated install promotion | The deployed catalogue showed the install action and timed card together; both could also be mistaken for skill setup. Clarified the catalogue's purpose, the bilingual landing's scope, and install-on-request behavior. Full catalogue localization is a product decision. |
| 3. Engagement fit promise | Replaced vague wording with the actual profile sections and setup path. No engagement claim. |
| 4. Status wording | Added consistent demo labels rather than calling example statuses real availability. Assigned headcount and status counts still mean different things. |
| 5. Two-letter mobile nav | Source already had department accessibility labels, so `title` was not the only accessible name. Replaced visible initials with readable names and send Floor to `/app`. |
| 6. Design heading | Extraction artifact at 390 px: separate rendered lines, not glued text. No redesign. |
| 7. Static activity feed | Confirmed static source; visible sample labels and example ordering replace apparent current elapsed times. |
| 8. Encryption and terminal claims | Removed unsupported public statements and described the actual directory and privacy behavior. No new data collection. |
| 9. Manifest | Added English manifest locale. Kept the existing install identity and start route; omitted the proposed directory and setup shortcuts because their destinations are not cached offline. Combined icon purposes are allowed; physical mask clipping and screenshot quality were not verified, so no unsupported visual claim. |
| 10. Sitemap | Confirmed one URL on production. Added About and generated canonical entries for existing public catalogue routes. |
| 11. 3840-wide image claim | Not reproduced on mobile; natural browser selection was 750 px for loaded images in the 390 px test. This does not rule out high-DPR desktop optimization. No image regression assumed. |
| 12. Lead capture and measurement | Do not gate public downloads or assume analytics are absent from static page text. Source already includes an external visit counter, optional Google Analytics, and Vercel Analytics; these are described on Privacy. Terms/pricing require a product decision. |
| 13. Pack usage | The sampled agent ZIP already contains README and SKILL.md, so it was not undocumented. Published setup and clear platform-specific usage on the site; existing pack contents and URLs were not changed. |
| 14. Arabic and UTC | The old production catalogue is English. Current main already offers a bilingual landing. Full catalogue RTL is a product decision; the timeline is explicitly illustrative, not a live clock. |
| 15. Bare 404 | Added a branded recovery route and removed inherited marketing share metadata from unknown routes. |
| 16. Engineering heading | Already fixed before this change, as the review notes. |
