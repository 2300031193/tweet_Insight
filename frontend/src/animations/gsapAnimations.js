import gsap from 'gsap';

export const introAnimation = (onComplete) => {
    const tl = gsap.timeline({ onComplete });

    tl.fromTo('.intro-logo', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.5, ease: 'power3.out' })
        .to('.intro-logo', { textShadow: '0px 0px 20px #1DA1F2', yoyo: true, repeat: 1, duration: 0.8 }, "-=0.5")
        .fromTo('.intro-sub', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }, "-=1")
        .fromTo('.intro-btn', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' }, "-=0.5");
};

export const fadeOutIntro = (onComplete) => {
    gsap.to('.intro-screen', { opacity: 0, scale: 0.95, duration: 0.8, ease: 'power2.inOut', onComplete });
};

export const slideUpCard = (ref) => {
    gsap.fromTo(ref, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
};
