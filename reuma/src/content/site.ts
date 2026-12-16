/**
 * THE content file. Every string, number, image path and link on the page
 * lives here; components only read from it.
 *
 * Anything not yet supplied is `pending(...)`. A production build fails while
 * any required pending value remains (see src/lib/pending.ts).
 *
 * Voice rules (Part One of the brief) apply to every string in this file:
 * the unit is always `מפגש`, never "אימון"/"סשן".
 */
import { pending, type Maybe } from '../lib/pending';

/* ------------------------------------------------------------------ types */

export interface Photo {
  /** Filename inside src/assets/photos/, or pending until the shoot. */
  src: Maybe<string>;
  /** Hebrew, in the brand voice, describing the photo — not keywords. */
  alt: string;
  /** Target ratio [w, h]. The placeholder is drawn at exactly this ratio. */
  ratio: [number, number];
  /** Slot name shown on the draft placeholder. */
  slot: string;
}

export interface Testimonial {
  quote: string;
  /** Age and duration only, e.g. `בת 38, שנה וחצי`. Never a name. */
  attribution: string;
}

export interface FaqItem {
  q: string;
  a: Maybe<string>;
}

/* ------------------------------------------------------- testimonials */

/**
 * Real testimonials go here: three maximum, anonymous, each with one concrete
 * detail that could not be invented (a fear, a hesitation, something that did
 * not work at first). Attribution = age + duration only.
 */
const testimonialItems: Testimonial[] = [];

/**
 * OPEN DECISION — what production does while the list above is empty.
 *   'fail-build'   → the build fails (current default, the stricter option)
 *   'hide-section' → the build passes and S6 is simply not rendered
 * Draft mode shows the illustrative samples either way.
 */
const TESTIMONIALS_IF_EMPTY: 'fail-build' | 'hide-section' = 'fail-build';

/**
 * Draft-only samples. Deliberately written as obvious stand-ins, not as
 * plausible client quotes, so they can never be mistaken for real words.
 */
const testimonialSamples: Testimonial[] = [
  {
    quote: '[דוגמה להמחשה בלבד] כאן יופיע ציטוט אמיתי ואנונימי, עם פרט אחד שאי אפשר להמציא — פחד, היסוס, משהו שלא עבד בהתחלה.',
    attribution: 'בת __, משך הליווי __',
  },
  {
    quote: '[דוגמה להמחשה בלבד] ציטוט שני. קצר, במילים שלה, לא מנוסח מחדש.',
    attribution: 'בת __, משך הליווי __',
  },
  {
    quote: '[דוגמה להמחשה בלבד] ציטוט שלישי, והאחרון. שלושה לכל היותר.',
    attribution: 'בת __, משך הליווי __',
  },
];

/* ------------------------------------------------------------ the site */

export const site = {
  meta: {
    lang: 'he',
    title: 'ראומה — אפשר תמיד לחזור',
    description:
      'ליווי אישי, אחת על אחת, דרך הגוף והתנועה — לנשים שאיבדו אמון בעצמן. מפגשים פנים אל פנים.',
    domain: pending('Domain, e.g. https://example.co.il — used for canonical and share links'),
  },

  brand: {
    /** Wordmark set in the heading serif until the logo is final. */
    wordmark: 'ראומה',
    logo: pending('Final logo file (SVG) — the serif wordmark stands in until then', {
      required: false,
    }),
  },

  /** What a single session is called. Decided — see the brief, brand voice. */
  serviceName: 'מפגש',

  whatsapp: {
    number: '972506867176',
    prefill: 'היי ראומה, הגעתי מהאתר. אשמח לשמוע עוד.',
    label: 'בואי נדבר',
    devAlert: 'טיוטה: מספר הוואטסאפ עוד לא הוזן, לכן הקישור לא פעיל.',
  },

  location: pending('Area description — area only, never a full address (open decision)', {
    draft: 'אזור — ימולא',
  }),

  images: {
    hero: {
      src: 'hero-touch.jpg',
      alt: 'הידיים של ראומה על פניה של אישה ששוכבת בעיניים עצומות, באור חם',
      ratio: [4, 5],
      slot: 'מגע · 4:5',
    },
    texture: {
      src: 'orange-ash.jpg',
      alt: 'תפוז אחד על אדמה אפורה',
      ratio: [4, 5],
      slot: 'מרקם של חיים · 4:5',
    },
    touch: {
      src: 'talk-bench.jpg',
      alt: 'ראומה צוחקת על ספסל בגינה, באמצע שיחה',
      ratio: [4, 5],
      slot: 'שיחה · 4:5',
    },
    handsOn: {
      src: 'hands-on.jpg',
      alt: 'ראומה מכוונת תנועה, יד אחת על הגב של מי שמולה',
      ratio: [4, 5],
      slot: 'ליווי בתנועה · 4:5',
    },
    movementA: {
      src: 'stretch-together.jpg',
      alt: 'ראומה מותחת רגל של מי ששוכב על הדשא',
      ratio: [4, 5],
      slot: 'גוף בתנועה · 4:5',
    },
    movementB: {
      src: 'trx.jpg',
      alt: 'ראומה אוחזת ברצועות ומסתכלת למעלה, מרוכזת',
      ratio: [1, 1],
      slot: 'גוף בתנועה · 1:1',
    },
    about: {
      src: 'portrait.jpg',
      alt: 'ראומה עומדת מול קיר בהיר, ידיים מאחורי הגב, מחייכת',
      ratio: [4, 5],
      slot: 'ראומה · 4:5',
    },
    laugh: {
      src: 'laugh-bench.jpg',
      alt: 'ראומה צוחקת בשיחה על ספסל בגינה',
      ratio: [3, 2],
      slot: 'שיחה · 3:2',
    },
    space: {
      src: 'anemones.jpg',
      alt: 'שדה כלניות אדומות',
      ratio: [3, 2],
      slot: 'חיים · 3:2',
    },
    pillarMovement: {
      src: 'reach.jpg',
      alt: 'ראומה על ברך אחת בדשא, יד אחת מושטת למעלה',
      ratio: [4, 5],
      slot: 'תנועה · 4:5',
    },
    pillarTouch: {
      src: 'touch-floor.jpg',
      alt: 'ראומה יושבת ליד אישה ששוכבת על מזרן, הידיים שלה על הלסת שלה',
      ratio: [4, 5],
      slot: 'מגע · 4:5',
    },
    pillarFood: {
      src: 'zucchini.jpg',
      alt: 'קישואים צלויים על צלחת כחולה',
      ratio: [4, 5],
      slot: 'תזונה · 4:5',
    },
    pillarLife: {
      src: 'paddle.jpg',
      alt: 'ראומה משחקת מטקות על החוף',
      ratio: [4, 5],
      slot: 'חיים · 4:5',
    },
  } satisfies Record<string, Photo>,

  /* S1 */
  hero: {
    heading: ['לא איבדת כושר.', 'איבדת אמון.'],
    sub: 'ואפשר תמיד לחזור.',
    cta: 'בואי נדבר',
  },

  /* S2 */
  recognition: {
    lead: 'אם אחד מהמשפטים האלה נשמע לך מוכר —',
    sentences: [
      '"אני לא בנאדם של ספורט."',
      '"אני אף פעם לא מצליחה להתמיד."',
      '"ניסיתי כבר הכול."',
      '"אני מפחדת להיכנס לשם."',
    ],
    close: ['רובן מגיעות אליי עם אחד מהם.', 'אף אחד מהם לא אומר עלייך מה שאת חושבת שהוא אומר.'],
  },

  /* S3 */
  category: {
    heading: 'זה לא אימון, וזה לא טיפול.',
    body: 'אני מלווה נשים לחזור לעצמן. העבודה מתחילה בגוף, כי שם הכי קל להרגיש שוב — והיא לא נגמרת בו.',
    distinctions: [
      'מאמנת תיתן לך תוכנית. אני לא עובדת בתבניות — הדרך נבנית עלייך.',
      'מטפלת תישאר בשיחה. אני עובדת גם עם הגוף, כי הוא זוכר דברים שהראש כבר שכח.',
      'ואני לא דוחפת. גם לא מוותרת עלייך.',
    ],
  },

  /* Pillars — the four doors from the brand book */
  pillars: {
    heading: 'הגוף והתנועה הם שער הכניסה, לא היעד.',
    sub: 'היעד הוא נוכחות, שמחה, בחירה, חופש.',
    items: [
      {
        title: 'תנועה',
        image: 'pillarMovement',
        body: pending('Pillar line — תנועה (one sentence, her voice)', {
          draft: 'מתחילות לזוז בקצב שלך, עד שהגוף מרגיש שוב כמו בית.',
        }),
      },
      {
        title: 'מגע',
        image: 'pillarTouch',
        body: pending('Pillar line — מגע (one sentence, her voice)', {
          draft: 'יד על הכתף, על הגב. לפעמים זה מה שמזכיר לגוף שהוא כאן.',
        }),
      },
      {
        title: 'תזונה',
        image: 'pillarFood',
        body: pending('Pillar line — תזונה (one sentence, her voice)', {
          draft: 'בלי דיאטות ובלי ספירה. אוכל שמחזיק אותך, לא שופט אותך.',
        }),
      },
      {
        title: 'חיים',
        image: 'pillarLife',
        body: pending('Pillar line — חיים (one sentence, her voice)', {
          draft: 'כל זה לא קורה רק בחדר. זה קורה בשבוע שלך, בשמחה, בבחירה.',
        }),
      },
    ] as const,
  },

  /** Decorative band of brand taglines (aria-hidden). */
  marquee: ['לחזור לגוף.', 'לחזור לעצמך.', 'לחזור.'],

  /* S4 */
  process: {
    eyebrow: 'הדרך חזרה',
    /** Screen-reader heading only; the brief gives S4 no visible heading. */
    srHeading: 'איך זה עובד',
    steps: [
      { n: '01', title: 'שיחה', body: 'בלי התחייבות ובלי מחויבות. מדברות, ואם זה לא מתאים — אגיד לך.' },
      {
        n: '02',
        title: 'היכרות',
        body: 'המפגש הראשון ארוך מהרגיל, ורובו לא תנועה. מה עובר עלייך, מה כבר ניסית, מה שבר אותך, איפה הגוף כואב ואיפה הוא שקט. בלי זה אי אפשר לבנות שום דבר אמיתי.',
      },
      { n: '03', title: 'דרך', body: 'מכאן בונות משהו שמתאים לך ולחיים שלך — לא תוכנית מהמדף, ולא קצב של מישהי אחרת.' },
      { n: '04', title: 'ליווי', body: 'אני לא נעלמת בין המפגשים. אפשר לכתוב לי כשקשה, וגם כשטוב.' },
    ],
  },

  /* S5 */
  about: {
    srHeading: 'קצת עליי',
    /** The manifesto from the verbal identity doc — approved brand text, in her voice. */
    manifesto: [
      'יש רגע שבו מפסיקים לסמוך על הגוף.',
      'הוא כמעט אף פעם לא מגיע בבת אחת. הוא מצטבר — מפציעה, מלידה, מתקופה שלא נגמרה, ממשהו שניסינו ולא החזיק. ואז נשאר משפט אחד:',
      'אני כבר לא כזאת.',
      'אני לא חושבת שאיבדת כושר. אני חושבת שאיבדת אמון.',
      'העבודה שלי מתחילה בגוף כי שם הכי קל להרגיש שוב — והיא לא נגמרת בו. היא לא על להשתנות. היא על לחזור. לא לגרסה טובה יותר שלך; לזו שתמיד הייתה שם.',
      'הדרך הזאת לא ישרה. יש בה שבועות שקטים, נסיגות, ותקופות שנעלמות. זה לא כישלון בדרך — זו הדרך.',
      'ואפשר תמיד לחזור.',
    ],
    /** One quiet line at the end — not a certifications list. */
    background: pending('One quiet line on training and experience (not a list)', {
      draft: 'רקע בהדרכת כושר אישית, בתנועה ובפסיכותרפיה אקזיסטנציאלית.',
    }),
  },

  /* S6 */
  testimonials: {
    srHeading: 'במילים שלהן',
    items: (testimonialItems.length > 0
      ? testimonialItems
      : pending<Testimonial[]>('Testimonials — up to 3 real, anonymous quotes (age + duration)', {
          draft: testimonialSamples,
          required: TESTIMONIALS_IF_EMPTY === 'fail-build',
        })) as Maybe<Testimonial[]>,
  },

  /* S7 */
  faq: {
    srHeading: 'מה קורה בפועל',
    items: [
      {
        q: 'איפה זה קורה, ומה יש שם',
        a: pending('Location answer — area and access, factual and brief. Never "the studio" / "my space"', {
          draft: 'המפגשים מתקיימים ב[אזור — ימולא]. חדר שקט ומואר, עם מה שצריך כדי לזוז בנוחות. [חניה / תחבורה ציבורית — ימולא].',
        }),
      },
      {
        q: 'כמה זמן נמשך מפגש',
        a: pending('Session length', {
          draft: '[משך מפגש — ימולא]. המפגש הראשון ארוך יותר, כי רובו היכרות.',
        }),
      },
      {
        q: 'מה ללבוש',
        a: pending('What to wear — confirm or edit', {
          draft: 'מה שנוח לך לזוז בו. אין צורך בציוד מיוחד, ואין קוד לבוש.',
        }),
      },
      {
        q: 'אני ממש לא בכושר — זה בסדר?',
        a: pending('“Not in shape” answer — confirm or edit', {
          draft: 'כן. רוב מי שמגיעה אליי מרגישה ככה. מתחילות מאיפה שאת נמצאת היום, בקצב שלך — לא מאיפה שחשבת שאת צריכה להיות.',
        }),
      },
      {
        q: 'מה אם אעלם לחודש?',
        a: pending('“Disappear for a month” answer — confirm or edit', {
          draft: 'אז תחזרי. זה קורה, ולא צריך להסביר. ממשיכות מאיפה שאת נמצאת, לא מאיפה שעצרנו.',
        }),
      },
      {
        q: 'צריך להתחייב מראש?',
        a: pending('Commitment answer — depends on how the ongoing work is structured (open decision)', {
          draft: 'השיחה הראשונה היא בלי התחייבות. [איך בנוי ההמשך — ימולא].',
        }),
      },
    ] satisfies FaqItem[],
  },

  /* S8 */
  close: {
    heading: 'אפשר תמיד לחזור.',
    body: 'שיחה ראשונה היא בדיוק זה — שיחה. בלי התחייבות, ובלי שתצטרכי להיות מוכנה.',
  },

  form: {
    /** Formspree (https://formspree.io/f/…) or Web3Forms (https://api.web3forms.com/submit). */
    endpoint: pending('Form endpoint URL (Formspree or Web3Forms)'),
    /** Extra hidden fields the provider needs, e.g. { access_key: '…' } for Web3Forms. */
    hiddenFields: {} as Record<string, string>,
    srHeading: 'או להשאיר פרטים',
    fields: {
      name: { label: 'שם', autocomplete: 'given-name' },
      phone: { label: 'טלפון', autocomplete: 'tel' },
      message: { label: 'מה מביא אותך?', hint: 'משפט אחד מספיק. ואפשר גם להשאיר ריק.' },
    },
    submit: 'שליחה',
    sending: 'רגע…',
    reassurance: 'אני חוזרת תוך יום־יומיים. בלי דיוור ובלי הודעות אוטומטיות.',
    errors: {
      nameMissing: 'אשמח לדעת איך לקרוא לך.',
      phoneMissing: 'חסר כאן מספר — ככה אוכל לחזור אלייך.',
      phoneInvalid: 'משהו במספר לא נראה שלם. אפשר לבדוק שוב?',
      network: 'משהו לא עבר בדרך. אפשר לנסות שוב, או פשוט לכתוב לי בוואטסאפ.',
    },
    success: {
      heading: 'קיבלתי.',
      body: 'אחזור אלייך תוך יום־יומיים. בינתיים לא צריך לעשות כלום.',
    },
    devAlert: 'טיוטה: כתובת השליחה של הטופס עוד לא הוגדרה. ההודעה לא נשלחה — מוצג מצב ההצלחה לבדיקה בלבד.',
  },

  stickyBar: {
    label: 'בואי נדבר',
  },

  footer: {
    year: 2026,
  },

  draftUi: {
    badgeTitle: 'Draft — still pending',
    dismiss: 'סגירה',
    marker: 'טיוטה',
  },
};

export type Site = typeof site;
