import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    gsap.defaults({ ease: "power2.inOut" });
}

export * from "gsap";
export { ScrollTrigger, ScrollToPlugin };
