import { ScrollTrigger } from '@/plugins';

/**
 * Holds a full-screen stage in place while a scrubbed timeline plays.
 *
 * With a mouse, ScrollSmoother moves the page, so ScrollTrigger has to do the pinning.
 * On touch screens the browser scrolls natively on its own thread and a scripted pin
 * always lands a moment late, which shows up as shaking. There the stage is
 * `position: sticky` (see [data-native] in the stylesheets) and the browser holds it.
 */
export const isNativeScroll = () => ScrollTrigger.isTouch === 1;

export function pinStage(track: HTMLElement, stage: HTMLElement, screens: number) {
  if (!isNativeScroll()) {
    return {
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: () => `+=${window.innerHeight * screens}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
      } satisfies ScrollTrigger.Vars,
      release: () => {},
    };
  }
  track.style.setProperty('--screens', String(screens));
  track.dataset.native = '';
  return {
    scrollTrigger: {
      trigger: track,
      start: 'top top',
      // Measured from the elements, so a sliding address bar cannot move the end.
      end: () => `+=${track.offsetHeight - stage.offsetHeight}`,
      scrub: 0.45,
      invalidateOnRefresh: true,
    } satisfies ScrollTrigger.Vars,
    release: () => { delete track.dataset.native; },
  };
}
