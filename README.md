# Academic portfolio

Open index.html locally to preview. To deploy, back up your GitHub cv repository, then copy the contents of this folder into its GitHub Pages publishing directory (usually the root of main). Commit and push. Keep the assets folder. Old academic page URLs redirect to their corresponding sections. Remove indexxx.html, site.html, venv and .idea from the publishing directory if no longer needed.

Review before publishing: the Dean end date is April 2025 based on prior CV context; Walletifai is shown as Oct 2022 – Sep 2025, as confirmed. The portrait is the previously supplied AI-assisted portrait; replace assets/portrait.webp with an authentic photograph if preferred. Publication links are preserved; no publication counts or metrics have been invented. External links have not been live-verified.

## Add a lecture (simple workflow)

1. Upload a PDF into the repository's `materials/` folder, or upload it to Google Drive. For video recordings, Google Drive or an unlisted YouTube video is recommended.
2. In Google Drive, grant viewer access to the intended students and copy the share link. Restricted Drive files require authorized accounts.
3. In the GitHub repository, open `assets/teaching-resources.js` and click Edit (pencil icon). Copy the commented example object into the array without comment markers, fill in the course, title and real links, and save/commit. Leave unused link fields as empty strings. Separate multiple objects with a comma.
4. After GitHub Pages deploys, open Teaching Resources. Students select their course or search by lecture title and open the available links.

The section starts empty; no actual lecture files have been supplied. All GitHub Pages materials and links listed on this public website are visible to visitors. Use restricted Google Drive permissions for student-only files, and avoid committing student data or private materials to the public repository. The simple static version does not have a secure admin upload interface.

The standalone preview is a snapshot for reviewing the layout; future edits to teaching-resources.js appear in the GitHub deployment, not in the old standalone preview.
