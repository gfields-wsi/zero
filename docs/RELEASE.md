# Zero v0.1.0 release

Source: the independent extraction recorded in provenance.json. Distribution: the public gfields-wsi/zero repository, main branch and v0.1.0 tag. There is no npm registry publication or hosted website deployment.

Release verification requires a fresh checkout, frozen-lockfile dependency installation, ESM/declaration build, full test suite, example type check/build, and independent packed-package consumption. CI repeats these checks on push and pull requests. Test outputs live in ignored artifacts/.

Install a tagged Git dependency with preparation enabled, or generate a compiled tarball with pnpm pack. A host remains responsible for actual tool execution and accurate run/report state. WSI Plus is not modified or redeployed by this release.

Clean-checkout release gates passed on December 12, 2026. The isolated package-consumer check installs outside the source workspace; the release lockfile contains only the source project. Git CLI authentication is not configured on the development Mac, so initial GitHub publication uses the authenticated browser.
