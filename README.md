# Gamez

Open index.html to play the bundled edition. Node 22 or newer rebuilds the single-file app with `node build.mjs`. No dependencies are required. The included index.html is a snapshot. Rebuild after pulling changes. GitHub Actions always builds a fresh copy.

## Set up GitHub

Put the contents of this folder, including .github, at the root of a repository named gamez. Use main as your default branch. The Gamez workflow checks pull requests. To require the check before merging, add the catalog check to your main branch rules.

For automatic publishing, select GitHub Actions in Settings → Pages, then set the Actions repository variable PUBLISH_GAMEZ to yes. Run the Gamez workflow on main or push a change to main. Only the generated page is deployed.

## Add a game

Fork the repository. Create one file such as games/moon-hop.json and open a pull request against main. Use a unique lowercase filename with letters, digits and hyphens. Keep this filename stable because favorites use it.

```json
{
  "Name": "Moon Hop",
  "Description": "Tap to jump between craters.",
  "Logo url/location": "gameopso/moon-hop.png",
  "Game url/location": "gameopso/moon-hop.html",
  "Age": "4-10",
  "Gender": "both",
  "Category": "Action",
  "Creator": "Your public studio name"
}
```

All fields are required. Replace the example files with your own. Either location can also be a full HTTPS URL. Local paths are relative to the repository root. Add local files in gameopso/ in the same pull request. Use a self-contained HTML file with inline CSS, scripts and assets. Use PNG, JPEG, GIF, WebP or SVG for logos. External games must allow framing and work in a sandbox with scripts only. A link to open an external game separately is provided if embedding fails.

- Age is an inclusive range in years, such as 6-99.
- Gender accepts male, female or both. Use both for broad appeal.
- Category accepts Arcade, Puzzle, Action or Creative.

Try your game in the rebuilt page. Include its controls, asset credits and any external services in your PR. Only submit content you have permission to share.

## Review and privacy

Review code, links, artwork, age suitability and network requests manually before merging. The build checks metadata and local files. It cannot certify content, verify remote availability or prevent tracking by third-party games. Reject unnecessary permissions, analytics, ads and personal data collection. Review workflow changes separately.

Profiles and hearts use browser storage when available. My profile → Clear profile removes age and gender. Gamez ranks age matches first and favors matching or shared audiences within that group. Gender is optional. Recommendations are suggestions and do not restrict access. Featured games are editorial picks. Third-party images and games can contact their hosts. Gamez does not send them profile fields.
