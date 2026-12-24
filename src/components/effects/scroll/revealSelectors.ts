/* which elements take part in the scroll-in text reveal, and how */

export const SELECTORS = [
  /* shared footer + /work page */
  ".contact__title",
  ".contact__mail-wrap",
  ".legal__copy",
  ".legal__link",
  /* /contact */
  ".ct__h1",
  ".ct__lead",
  ".ct-card",
  /* /services + legal pages */
  ".svcp__h1",
  ".svcp__lead",
  ".svcp__label",
  ".svcp__h2",
  ".svcp__p",
  ".svcp__updated",
  ".svcp__h3",
  ".svcp__li",
  ".svcp__line",
  /* case studies */
  ".case-eyebrow",
  ".case-h2",
  ".case-body p",
  ".case-list__intro",
  ".case-list__row h3",
  ".case-list__row p",
  ".case-list__outro",
  ".case-fig__caption",
  /* home: desktop */
  ".dh-hero__title > span",
  ".dh-hero__text",
  ".dh-tag",
  ".dh-trusted__title",
  ".dh-eyebrow",
  ".dh-h2",
  ".dh-lead",
  ".dh-svc",
  ".dh-proj__title",
  ".dh-proj__desc",
  ".dh-step__title",
  ".dh-step__text",
  ".dh-about__copy p",
  ".dh-faq__item",
  ".dh-contact__title",
  ".dh-legal__copy",
  /* home: mobile */
  ".mh-hero__title > span",
  ".mh-hero__text",
  ".mh-tag",
  ".mh-trusted__title",
  ".mh-eyebrow",
  ".mh-h2",
  ".mh-lead",
  ".mh-svc",
  ".mh-proj__title",
  ".mh-proj__desc",
  ".mh-step__title",
  ".mh-step__text",
  ".mh-about__copy p",
  ".mh-faq__item",
  ".mh-contact__title",
  ".mh-legal__copy",
  /* service detail pages */
  ".sd-eyebrow__in",
  ".sd-h1",
  ".sd-hero__lead",
  ".sd-fig",
  ".sd-sec__label",
  ".sd-h2",
  "p.sd-p",
  ".sd-item",
  ".sd-step__title",
  ".sd-step__desc",
  ".sd-bul li",
].join(",");

/* CONTAINERS (cards / boxes): the whole box rises + fades in, one by one */
export const BOX_SELECTORS = [
  ".ct-card",
  ".dh-faq__item",
  ".mh-faq__item",
  ".dh-svc",
  ".mh-svc",
  ".sd-fig",
].join(",");

/* TEXT revealed LINE BY LINE (add selectors here to use it on more text) */
export const LINE_SELECTORS = [".ct__lead", ".dh-hero__text", ".mh-hero__text"].join(
  ",",
);

/* BODY text: the whole paragraph comes up at once (no splitting).
   Headings use the mask effect below, other short labels fade word by word. */
export const BLOCK_SELECTORS = [
  ".svcp__lead",
  ".svcp__p",
  ".svcp__updated",
  ".svcp__h3",
  ".svcp__li",
  ".svcp__line",
  ".case-body p",
  ".case-list__intro",
  ".case-list__row p",
  ".case-list__outro",
  ".dh-proj__desc",
  ".mh-proj__desc",
  ".dh-lead",
  ".mh-lead",
  ".dh-about__copy p",
  ".mh-about__copy p",
  ".dh-step__text",
  ".mh-step__text",
  ".sd-hero__lead",
  "p.sd-p",
  ".sd-item",
  ".sd-step__desc",
  ".sd-bul li",
].join(",");

/* HEADINGS: each word slides up from behind a mask (like a clipped line).
   Add / remove selectors here to choose which text gets this effect. */
export const MASK_SELECTORS = [
  ".contact__title",
  ".ct__h1",
  ".svcp__h1",
  ".svcp__h2",
  ".case-h2",
  ".case-list__row h3",
  ".dh-hero__title > span",
  ".mh-hero__title > span",
  ".dh-h2",
  ".mh-h2",
  ".dh-svc__title",
  ".dh-proj__title",
  ".mh-proj__title",
  ".dh-step__title",
  ".mh-step__title",
  ".dh-trusted__title",
  ".mh-trusted__title",
  ".dh-contact__title",
  ".mh-contact__title",
  ".sd-h1",
  ".sd-h2",
  ".sd-step__title",
].join(",");
