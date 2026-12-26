# CI/CD Setup -- Portfolio Project

This document explains how CI/CD works in this project and how to check
it.

## 1. Project overview

-   **Frontend:** React + Vite
-   **Repository:**
    https://github.com/kevaltakodara/keval-takodara-portfolio
-   **Production branch:** `main`
-   **Development branch:** `test`
-   **Hosting:** Cloudflare Workers
-   **Build output:** `dist/`

The basic workflow is:

1.  Make changes on `test`.
2.  Push your changes to GitHub.
3.  GitHub Actions runs CI checks.
4.  Open a Pull Request from `test` into `main`.
5.  Review the checks, then merge when everything passes.
6.  Cloudflare Workers Builds handles the production deployment from
    `main`.

## 2. Branch strategy

  Branch   Purpose
  -------- -------------------------
  `main`   Stable production code
  `test`   Development and testing

Avoid doing day-to-day development directly on `main`.

## 3. GitHub Actions -- Continuous Integration (CI)

The workflow is stored at:

`.github/workflows/ci.yml`

It runs when: - Code is pushed to `main` or `test` (depending on the
branches listed under `push` in the workflow). - A Pull Request targets
`main`. - It is started manually using `workflow_dispatch`.

### CI steps

The workflow performs these steps:

1.  **Checkout repository** -- gets the source code.
2.  **Setup Node.js** -- prepares the Node.js environment (version 24 in
    the workflow).
3.  **Install dependencies** -- runs `npm ci` using `package-lock.json`.
4.  **Run ESLint** -- runs `npm run lint` to check code quality.
5.  **Build project** -- runs `npm run build` to confirm the Vite
    production build succeeds.

If a step fails, the job fails. For example, if ESLint finds an error,
the build step will not run.

### How to check CI

1.  Push a commit to `test`.
2.  Open the repository on GitHub.
3.  Select **Actions**.
4.  Open the latest **Portfolio CI** run.
5.  Confirm that the lint and build steps passed.

A push to `test` runs CI only if `test` is included under
`on.push.branches` in `ci.yml`. A Pull Request into `main` runs CI when
`main` is included under `on.pull_request.branches`.

## 4. ESLint -- code quality

ESLint checks JavaScript and JSX files for common problems, including
unused variables and React/JSX issues.

Configuration file:

`eslint.config.js`

Run it locally:

``` bash
npm run lint
```

Fix reported errors before pushing your changes.

## 5. Cloudflare -- Continuous Deployment (CD)

The project is connected to Cloudflare Workers Builds through Git
integration.

Current deployment settings:

  Setting                  Value
  ------------------------ -----------------------
  Production branch        `main`
  Build command            `npm run build`
  Deploy command           `npx wrangler deploy`
  Build output directory   `dist/`
  Root directory           `/`

Cloudflare uses the production branch to deploy the live site. Pull
Requests can also receive preview builds.

### Wrangler configuration

The root-level `wrangler.jsonc` contains:

``` jsonc
{
  "name": "keval-takodara-portfolio",
  "compatibility_date": "2026-12-24",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  },
  "previews": {}
}
```

The `assets.directory` setting tells Wrangler to serve the Vite build
output. The `not_found_handling` setting supports client-side routes in
a single-page app. The `previews` block enables the configured Wrangler
preview command for Pull Requests.

## 6. GitHub branch protection / ruleset

A repository ruleset named **Main - CI check mandate** was created for
the default branch.

It is configured to: - Require changes to go through a Pull Request. -
Prevent branch deletion. - Prevent force pushes (non-fast-forward
updates). - Allow merge, squash, and rebase methods.

**Important:** Confirm that the ruleset also includes **Require status
checks to pass** and that the `Install, Lint and Build` (or the current
job name shown by GitHub) check is selected. Without this setting, the
ruleset may require a Pull Request but not necessarily require CI to
pass before merging.

## 7. Everyday development workflow

Use these commands:

``` bash
# Switch to development branch
git switch test

# Get latest changes
git pull origin test

# Make and test your changes locally
npm run lint
npm run build

# Commit and push
git add .
git commit -m "describe your change"
git push origin test
```

Then:

1.  Check the GitHub Actions run.
2.  Open a Pull Request: `test` → `main`.
3.  Check that required status checks pass.
4.  Review the changes.
5.  Merge the Pull Request.
6.  Check the Cloudflare deployment status and live site.

## 8. Testing CI failure handling

To confirm ESLint is enforced, you can temporarily add an unused
variable to a JavaScript/JSX file covered by the ESLint configuration,
then push it to `test`.

Expected result: - The ESLint step fails. - Later steps in that job are
skipped.

Remove the test code, commit, and push again. CI should pass.

Do this only on `test`, not on `main`.

## 9. Current status and next improvement

-   GitHub Actions CI: configured for install, lint, and build.
-   ESLint: configured and run locally; connected to CI.
-   Cloudflare deployment: configured through Workers Builds.
-   Wrangler PR previews: enabled with the `previews` configuration.
-   Vitest / automated component tests: **not added yet**. This is a
    possible next step.

------------------------------------------------------------------------

**Quick reminder:** Develop on `test` → push → check CI → open PR to
`main` → merge → verify Cloudflare deployment.
