# Pages CMS experiment checklist

Run these experiments after the repository, GitHub Pages, and Pages CMS are connected. Record the observed result rather than assuming the hosted UI behaves exactly like a local Git client.

## 1. Edit one comunicado end to end

1. In Pages CMS, change the summary of **Primer comunicado** and save.
2. Open the repository commit history and locate the new commit.
3. Open **Actions → Deploy to GitHub Pages** and inspect its build/deploy jobs.
4. When deployment finishes, reload the public detail page.

Observed: commit ____ · workflow ____ · public update ____

## 2. Publish as another person

There are two different access routes:

| Route | What is needed | Expected capability |
|---|---|---|
| Secondary GitHub account | Add that account as a repository collaborator with **Write** access and accept the invitation. | Signs into Pages CMS with GitHub as a manager and can edit content/configuration. |
| Another person without repository access | In Pages CMS, open **Collaborators** and invite their email; they sign in with that invited address. | Can edit content/media exposed by `.pages.yml`; cannot manage configuration or invitations. |

Repeat experiment 1 with the second identity and note which route you used.

Observed: identity/route ____ · save/commit ____ · deployment ____ · limitation found ____

## 3. Try invalid frontmatter

### Empty required field

1. Try to save a comunicado with an empty `titulo` in Pages CMS.
2. Expected from the CMS: `required: true` prevents the save.
3. To test the independent Astro guard, set `titulo: ""` directly in a temporary Git commit and push it.
4. Expected from Astro: the Action build fails with a schema error naming `titulo`; the last successful public deployment remains online.

### Malformed date

1. The Pages CMS date field only offers its configured date format. Try an invalid value if the UI permits it.
2. Independently, push a temporary Markdown edit containing `fecha: no-es-una-fecha`.
3. Expected from Astro: the Action build fails with a schema error naming `fecha`.

Restore valid content with a new commit after each failed-build experiment. Do not force-push the practice history away: the failed Action is part of the evidence.

Observed: CMS validation ____ · Astro failure ____ · previous site remained available ____

## 4. Try an 8 MB image

1. Create or select an image larger than 8 MB.
2. Upload it through the Pages CMS media library or insert it into the rich-text body.
3. Expected: `.pages.yml` sets `media.maxsize: 2MB`, so Pages CMS rejects the upload and creates no commit.
4. Inspect the file size in the repository if the upload unexpectedly succeeds.

This limit belongs to Pages CMS, not Git or Astro. A direct Git push can still add an 8 MB file; there is no repository-side size check in this exercise.

Observed: upload rejected/accepted ____ · commit created ____ · message shown ____

## 5. Edit the same file simultaneously

1. Open the same comunicado in two browser sessions as two editors; do not refresh either form after both are open.
2. In session A, change the title and save.
3. In session B, change the summary using the already-open form and save.
4. Inspect both commits, the final Markdown file, any Pages CMS error, and the deployed result.

Do not assume that the second save produces a visible Git conflict. Record whether Pages CMS rejects it, retries on the newer commit, or overwrites the earlier edit.

Observed: second save ____ · commits ____ · final content ____ · UI warning ____

## Local evidence already covered

`npm test` verifies that a valid build renders the three comunicados and that malformed dates and empty titles fail in isolated source copies. Hosted CMS validation, permissions, upload handling, conflict behavior, commits, and deployments still require the observations above.
