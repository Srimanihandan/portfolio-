# Srimanihandan M · Interactive portfolio

[Visit the portfolio](https://portfolio-ruddy-alpha-43yl45vjmm.vercel.app) or open [index.html](index.html) from a local copy. This static site uses HTML, CSS, inline SVG and JavaScript. All project links work without JavaScript.

## Explore a simulated lap

Move the slider to match the track marker with a target speed and sector. The diagram uses the track points and speed rules from [the Formula Bharat simulator](https://github.com/Srimanihandan/Formula-Bharat/blob/main/src/utils/telemetrySimulator.ts). The readings illustrate the simulator's model.

## Check the site

[GitHub Actions](https://github.com/Srimanihandan/portfolio-/actions/workflows/verify.yml) serves the site locally and runs [browser tests](tests/browser.cjs). The tests cover keyboard and mobile navigation, internal links, project references, horizontal overflow and simulated lap boundaries. The page respects reduced motion preferences.

To suggest a change, [open an issue](https://github.com/Srimanihandan/portfolio-/issues). Issues are public, so please leave out personal details.
