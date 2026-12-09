# The Cost of Waiting

Independent GTM portfolio concept by Elliot Cao, unaffiliated with ClarityCare. The campaign explores whether an operational assessment could generate qualified pipeline among regional plans, Medicare Advantage plans and third-party administrators.

## Run locally

Use Node 22.18+ or Node 24 and npm.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

## Deploy on GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the publishing source. Push to `main` or run **Deploy to GitHub Pages** from the Actions tab to test, build and deploy the site.

The Pages build uses `/claritycare-gtm-demo/` as its base path. The local Vite server and preview use that path too.

## Deploy on Vercel

Import the repository or upload the project, select the Vite preset, and use `npm run build -- --base=/` with `dist` as the output directory. No credentials, environment variables, runtime API, or rewrite rules are required. Workspace navigation uses URL fragments.

## Model and assumptions

The public calculator uses five entirely hypothetical defaults: 100,000 annual requests, 25 average manual review minutes, $65 per loaded labor hour, 40% modeled workload reduction and $250,000 in annualized software, implementation and oversight costs. Annual hours equal requests times minutes divided by 60. Hours released equal hours times workload reduction. Gross capacity value equals hours released times loaded labor cost. Net capacity value subtracts annualized costs. Outputs display rounded values and retain calculation precision internally. Capacity may be redeployed and realized cash savings depend on implementation. The model assumes a uniform labor cost and review effort within the selected scenario and excludes clinical outcomes.

## Research provenance

The project brief and user-supplied role context informed the campaign hypothesis. Local account records in [src/accounts.json](src/accounts.json) cite issuer or administrator materials reviewed December 7, 2026. Sources establish segment context. Each account’s workflow, ownership, decision-maker, volume and fit remain research pending. The account view links to the [CMS final rule resource](https://www.cms.gov/initiatives/burden-reduction/overview/interoperability/policies-regulations/cms-interoperability-prior-authorization-final-rule-cms-0057-f) for future applicability checks.

## Scope and limitations

The workflow assessment opens a local preview. It collects no patient information or contact details. Outreach, content and events are proposed samples. The executive brief uses two HTML sections with copy controls. Pipeline counts are synthetic, editable for the workspace session and exportable to CSV. They reset on reload or when leaving the workspace. Each stage uses deduplicated account counts and assumes a sequential path. Workspace routes are publicly viewable demo pages with no authentication. There is no external submission, prospect contact or measurement of actual performance.
