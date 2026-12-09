# THREADX — Wear Hope. Wear Quality.

A responsive, single-page fashion brand experience using HTML, CSS, vanilla JavaScript, GSAP, and ScrollTrigger.

## Run locally

Open `index.html` in a browser. The supplied local media loads without a build step. Google Fonts and GSAP load from CDNs, so those enhancements require an internet connection.

## Media

- `first.mp4` is used as the full-viewport hero film (the supplied file corresponding to the requested front video).
- `second.gif` is the supplied animated second visual. It stays a GIF and preserves its aspect ratio.
- `brand.mp4` is used in the brand film section.

Both MP4s are muted, inline, looping films. The brand film pauses offscreen and resumes as it enters view. The former store, rack, and single-shirt sections are no longer part of the page.

## Motion and accessibility

ScrollTrigger reveals the two media frames and existing story copy without pinning sections. Native smooth anchor scrolling remains available. Reduced-motion preferences disable the GSAP reveals.
