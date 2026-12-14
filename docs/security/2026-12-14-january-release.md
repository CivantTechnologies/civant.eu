# Civant security and January Head Start release

The release combines the form, signing and browser safeguards from PR #40,
updated dependencies and the January campaign. Only the time-limited
announcement and offer links belong on the existing site. The proposed
homepage redesign stays local.

## Reassessment of the October hold

Use a fresh production build. [Vercel's bulletin](https://vercel.com/kb/bulletin/node-js-security-advisory)
covers new deployments since 28 October for CVE-2026-111497. It does not
certify every older instance, failover pool, build host or image service.
Use [Node 24.24.0](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases)
or later on the 24.x line. Check actual versions for the build and serving
process. Disable runtime image transforms and serve local assets directly.
The lockfile includes Next.js 15.5.29 and sharp 0.35.5 for the
[image security fix](https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw)
and the [November Next.js update](https://github.com/vercel/next.js/security/advisories/GHSA-7qx7-33qx-rqx2).

## Before moving traffic

1. Confirm GitHub quality and identity checks, the tested tree and final main SHA.
2. Stage that exact version for production without assigning domains. Verify the
   previous production alias stays in place. Check build output for the Node
   version and production preflight. Redis uses a random prefix and a 30-second
   expiry. No message is sent or subscriber created by the check.
3. Check the home page, offer, terms, pricing, sitemap, image paths and security
   headers. Exercise invalid form input and origin rejection. Check private logs
   for the serving Node version and a valid Vercel ingress address flag.
4. Verify the production quality check for this deployment. Never force promotion
   or disable the check. Confirm the public domains, routes and headers after
   promotion. Prefer a forward fix or a separately verified patched release
   over restoring the older deployment. No database migration is involved.
