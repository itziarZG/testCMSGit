# Astro + GitHub Pages + Pages CMS practice
Local base first; hosted CMS and second-user checks remain explicit external verification.

## Specs

S1 — “[Probable] Crea un repo público de prueba con un Astro mínimo y una content collection comunicados con dos o tres archivos .md y frontmatter (título, fecha, resumen). Es la parte que ya dominas.”
S2 — “[Probable] Despliégalo en GitHub Pages con una Action de GitHub, para ver el ciclo completo de push, build y publicación.”
S3 — “[Certeza] Entra en app.pagescms.org con tu cuenta de GitHub y conecta ese repo. La configuración va en un archivo .pages.yml en el repositorio, que describe qué se puede editar. Define ahí la colección comunicados con sus campos.”
S4 — “[Probable] Edita un comunicado desde el CMS y comprueba tres cosas: que aparece un commit en el repo, que se dispara el despliegue y que la web se actualiza.”
S5 — “[Probable] Prueba con una cuenta de GitHub secundaria o con otra persona y mira qué le falta para publicar sin tu ayuda.”
S6 — “[Probable] Una fecha mal escrita o un campo obligatorio vacío: ¿el formulario lo impide o el build falla?”
S7 — “[Probable] Subir una imagen de 8 MB: ¿se queda así o hay forma de limitarla?”
S8 — “[Suposición] Dos personas editando el mismo archivo a la vez, que en Git se traduce en conflictos.”

## Tasks

T1 — S1 — inline — Build the minimal Astro site and three-entry `comunicados` collection — done; commit: e51cc6d
T2 — S2, S3, S7 — inline — Add the Pages workflow and Pages CMS content/media configuration — done; commit: e51cc6d
T3 — S4-S8 — inline — Document the hosted editing, collaboration and deliberate-failure experiments — done; commit: e51cc6d
T4 — S1-S3, S6-S7 — parent + independent verifier — Run build, validation and configuration checks — blocked on the user's explicit test handoff; Risk: item 5 (new GitHub Actions deployment and npm dependency/lockfile); commit: pending
T5 — S1-S5 — parent + human — Publish the public repository and perform hosted deployment/CMS/collaborator checks — blocked on enabling GitHub Pages with GitHub Actions as source and rerunning the deployment; commit: pending
T6 — S2, S3 — inline — Align the Astro base, CMS media output and docs with the actual `testCMSGit` repository — build verified; user test pending; Risk: item 5 (deployment base-path correction); commit: pending

## Log

L8 — T6 local build passed after the base-path fix. Generated HTML contains `/testCMSGit/comunicados/primer-comunicado/`, no old base path, and .pages.yml now outputs `/testCMSGit/uploads`. `npm test` was not run because the user retained test execution.

L7 — User pushed `e51cc6d` to the newly observed public repository `itziarZG/testCMSGit` on `main`. The build produced the `github-pages` artifact, but `actions/deploy-pages@v5` failed with `HttpError: Not Found` / `Failed to create deployment (status: 404)` and `Ensure GitHub Pages has been enabled: https://github.com/itziarZG/testCMSGit/settings/pages`. The public site URL also returned 404. The pre-fix local build reproduced detail links targeting `/astro-pagescms-comunicados/`; the actual repository requires `/testCMSGit/`.

L6 — User handoff: “ese repo no existe. ya hago yo lo de los test”. The remote GitHub repository does not exist; no GitHub CLI or credentials are available. The local repository is /home/izg/Desktop/REPOS/astro-pagescms-comunicados. The user takes over tests. Independent verification was not launched and native review/publication remain pending.

L5 — Commit slice e51cc6d contains T1-T3 as one high-risk CI/dependency work unit: 517 authored changed lines excluding package-lock.json. Publishing is direct to main as explicitly requested; no PR slice is needed.

L4 — T3 documentation added: README quick path plus docs/EXPERIMENTS.md for end-to-end editing, second-user access, invalid data, 8MB uploads and simultaneous edits.

L3 — T2 configuration checks passed: .pages.yml exposes titulo/fecha/resumen/body, limits media to 2MB, and the official Action workflow targets main with Node 22.

L2 — T1 observed RED with three missing-site failures, then GREEN with Astro 5.18.2 on Node 22.24.0: all three public-build and frontmatter-validation tests passed.

L1 — “hola. quiero montar este proyectito para hacer unas pruebas: Plan de práctica, de menos a más

[Probable] Crea un repo público de prueba con un Astro mínimo y una content collection comunicados con dos o tres archivos .md y frontmatter (título, fecha, resumen). Es la parte que ya dominas.
[Probable] Despliégalo en GitHub Pages con una Action de GitHub, para ver el ciclo completo de push, build y publicación.
[Certeza] Entra en app.pagescms.org con tu cuenta de GitHub y conecta ese repo. La configuración va en un archivo .pages.yml en el repositorio, que describe qué se puede editar. Define ahí la colección comunicados con sus campos.
pagescms
[Probable] Edita un comunicado desde el CMS y comprueba tres cosas: que aparece un commit en el repo, que se dispara el despliegue y que la web se actualiza.
[Probable] Prueba con una cuenta de GitHub secundaria o con otra persona y mira qué le falta para publicar sin tu ayuda.

Qué intentaría romper a propósito

[Probable] Una fecha mal escrita o un campo obligatorio vacío: ¿el formulario lo impide o el build falla?
[Probable] Subir una imagen de 8 MB: ¿se queda así o hay forma de limitarla?
[Suposición] Dos personas editando el mismo archivo a la vez, que en Git se traduce en conflictos.”
