
import { gsap } from "gsap";
import { SplitText } from "@/plugins";

const animationTitleChar = () => {
  const splitType = typeof document !== 'undefined' && document.documentElement.dir === 'rtl' ? 'words' : 'chars, words';
  const char = document.querySelector('.tp-char-animation');
  if (typeof window !== "undefined") {
    if (char) {
      let char_come = gsap.utils.toArray(".tp-char-animation");
      char_come.forEach(splitTextLine => {
        const tl = gsap.timeline({
        scrollTrigger: {
          trigger: splitTextLine,
          start: 'top 90%',
          end: 'bottom 60%',
          scrub: false,
          markers: false,
          toggleActions: 'play none none none'
        }
        });
  
        const itemSplitted = new SplitText(splitTextLine, { type: splitType });
        gsap.set(splitTextLine, { perspective: 300});
        itemSplitted.split({ type: splitType})
        // Arabic letters are joined, so its words stay whole.
        const rtl = document.documentElement.dir === 'rtl';
        tl.from(rtl ? itemSplitted.words : itemSplitted.chars, 
          {
            duration: 1,
            delay: 0.5,
            x: rtl ? -100 : 100,
            autoAlpha: 0,
            stagger: rtl ? 0.15 : 0.05 
          });
      });	
    }
  }


};

export default animationTitleChar;