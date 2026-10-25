# Background references

These explain general component roles or the browser APIs used. They do not
certify this model's layout, equipment ratings or access routes. Introductions
were written for the actual component names in the supplied GLB; unspecified
purposes, such as the water basin, are not invented.

- Three.js Raycaster: https://threejs.org/docs/pages/Raycaster.html
  Nearest-intersection picking and recursive mesh selection.
- Three.js PointerLockControls: https://threejs.org/docs/pages/PointerLockControls.html
  Background for pointer-lock walking interfaces; this project uses its own
  small controller to preserve the original walkthrough design.
- MDN HTMLMediaElement.play: https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play
  Playback promises, user activation and failure handling.
- Eaton, medium-voltage switchgear fundamentals:
  https://www.eaton.com/us/en-us/products/medium-voltage-power-distribution-control-systems/switchgear/fundamentals-of-medium-voltage-switchgear.html
- Siemens Energy, surge arresters:
  https://www.siemens-energy.com/global/en/home/products-services/product-offerings/surge-arresters.html

Original package equipment-selection references, retained for context:
- USDA Substation Design Guide:
  https://www.rd.usda.gov/files/UEP_Bulletin_1724E-300.pdf
- OSHA electrical-installation guidance:
  https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.303

The original references were not used to assert current legal compliance in
this update. Real installation design and operating authorization require
qualified site-specific review.
