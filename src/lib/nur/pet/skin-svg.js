// The companion's drawing is the platform's own pet: drawing.js is built from
// packages/ui/src/speech/components/live/pet/petDrawing.ts, so the memo and
// Nur draw the same Nur. A skin only draws; the controller in pet.js, and
// the figures that show the pet, decide where it looks and how it feels and
// pass that in through render(state).

import { bindPetArt, petMarkup, PET_EYE_CENTER } from './drawing.js';

let instances = 0;

export function createSvgSkin(look) {
  // Every instance gets its own ids: the page can hold more than one pet, and
  // a hidden one must not own the others' gradients.
  const holder = document.createElement('div');
  holder.innerHTML = petMarkup({ uid: `m${instances++}`, className: 'pet-art', look });
  const el = holder.firstElementChild;
  const art = bindPetArt(el);
  return {
    el,
    // Where, in the skin's own box (0..1), its eyes sit: the controller
    // aims gaze from here.
    eyeCenter: PET_EYE_CENTER,
    render(st) {
      art.draw({ lid: 0, ...st });
    },
  };
}
