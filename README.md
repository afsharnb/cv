# Academic portfolio

Open index.html locally to preview. To deploy, back up your GitHub cv repository, then copy the contents of this folder into its GitHub Pages publishing directory (usually the root of main). Commit and push. Keep the assets folder. Old academic page URLs redirect to their corresponding sections. Remove indexxx.html, site.html, venv and .idea from the publishing directory if no longer needed.

Review before publishing: the Dean end date is April 2025 based on prior CV context; Walletifai is shown as Oct 2022 – Sep 2025, as confirmed. The portrait is the previously supplied AI-assisted portrait; replace assets/portrait.webp with an authentic photograph if preferred. Publication links are preserved; no publication counts or metrics have been invented. External links have not been live-verified.

## Publish course materials automatically
1. Open materials/ in GitHub and open the course folder (for example Applied Probability).
2. Upload a PDF, MP4 or other supported file directly into that folder. Commit the change.
3. After GitHub Pages deploys, open Resources. Click Refresh Materials if needed. No editing JavaScript for uploaded files.

Supported files include PDFs, MP4, WebM, MOV, presentations, Office documents, notebooks, Python files, CSVs, archives and audio. Subfolders inside a course are supported. Filenames become display titles. Files directly inside materials/ are ignored.

External URLs (Drive, YouTube, etc.) can still be added using the optional existing assets/teaching-resources.js example. Keep the existing live file when updating so you do not overwrite any manually registered links. Large video files are better hosted externally. All files committed to this public repository are public.

Auto-detection uses the unauthenticated GitHub public tree API for afsharnb/cv on branch main, with a two-minute browser cache and manual refresh. If GitHub is rate-limited or unavailable, the UI shows cached materials if present and explains the issue. Newly committed files may need time to deploy. No server, personal token or API key is required.
