/* Every question and answer on the site, in one plain file so that the accordions (components/home/faq.tsx) and the
   structured data (lib/structured-data.ts) read the same words. Placeholder answers in the brand voice until the studio
   confirms its policies. The package descriptions and prices follow the client's price table. */

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const homeFaqs: FaqItem[] = [
  {
    id: "01",
    number: "01",
    question: "What should I wear or bring to my first class?",
    answer:
      "Comfortable, fitted clothing that lets you move freely, so your instructor can see your alignment. Grip socks are required on the reformer and the mat. Filtered water, towels and lockers are provided.",
  },
  {
    id: "02",
    number: "02",
    question: "How does pricing work?",
    answer:
      "A drop-in is $28 for a mat class and $42 for a reformer class. Class packs, monthly reformer packages and unlimited access bring the price of each class down. Everything is on the Membership page.",
  },
  {
    id: "03",
    number: "03",
    question: "I'm a beginner. Which class should I start with?",
    answer:
      "EVOA Form on the reformer is built around the essentials: alignment, precision and control. On the mat, begin with EVOA Flow or Restore. Every class is capped at eight, so your instructor can guide you individually.",
  },
  {
    id: "04",
    number: "04",
    question: "What is your cancellation policy?",
    answer:
      "You can cancel free up to 12 hours before class. After that the class is counted, because the room only holds eight and someone else may have wanted your place.",
  },
  {
    id: "05",
    number: "05",
    question: "Can I attend with an injury?",
    answer:
      "Usually, yes. Tell your instructor about injuries before class so modifications can be prepared. For anything more involved, speak to us before you book and we will suggest the right class.",
  },
  {
    id: "06",
    number: "06",
    question: "How do I reserve a class?",
    answer:
      "Choose a class on the schedule and reserve your place online. You will need a drop-in, a class pack or a monthly package, all of which you can request on the Membership page.",
  },
  {
    id: "07",
    number: "07",
    question: "Where is EVOA Pilates?",
    answer:
      "EVOA Pilates is at 4743 Banning, Houston, Texas 77027. It is a mat and reformer Pilates studio where every class is capped at eight people and led by one instructor. Directions and studio hours are on the Contact page, or write to studio@evoapilates.com.",
  },
  {
    id: "08",
    number: "08",
    question: "What Pilates classes does EVOA offer?",
    answer:
      "EVOA offers eight classes of 50 minutes each. On the mat: Sculpt, Flow, Ignite and Restore. On the reformer: Form, Define, Power and Lengthen. Most suit all levels, while Ignite and Power are for intermediate to advanced students.",
  },
];

export const classFaqs: FaqItem[] = [
  {
    id: "01",
    number: "01",
    question: "What should I wear?",
    answer:
      "Fitted, comfortable layers you can move in, so we can see your alignment. Grip socks are required on the reformer and the mat (we sell them at the front desk). Please leave watches and bracelets in your locker.",
  },
  {
    id: "02",
    number: "02",
    question: "I have never done Pilates. Where do I start?",
    answer:
      "Begin with EVOA Form on the reformer, or EVOA Flow or Restore on the mat. Either way you will be shown everything slowly, and nobody is expected to know the machine.",
  },
  {
    id: "03",
    number: "03",
    question: "Can I take classes with an injury?",
    answer:
      "Usually, yes. Tell us about injuries, surgery or anything recurring when you book and your instructor will adapt the class. For anything more involved, speak to us before you book and we will suggest the right class.",
  },
  {
    id: "04",
    number: "04",
    question: "What is the difference between mat and reformer?",
    answer:
      "Mat classes use your own body and breath on the floor. Reformer classes add the machine, whose springs give resistance and support. Both follow the same philosophy, and many members take both.",
  },
  {
    id: "05",
    number: "05",
    question: "What if I am late?",
    answer:
      "Come anyway, but we close the door five minutes after the start so the room stays calm and your warm-up is not skipped. If you arrive after that, we will help you rebook.",
  },
  {
    id: "06",
    number: "06",
    question: "How do I cancel or change a booking?",
    answer:
      "Free up to 12 hours before class, from your booking confirmation. After that the class is counted, because the room only holds eight and someone else may have wanted your place.",
  },
  {
    id: "07",
    number: "07",
    question: "Do I need to bring anything?",
    answer: "Only grip socks and water. Reformers, mats, props and towels are all here, and there is a tonic at the bar afterwards.",
  },
];

export const membershipFaqs: FaqItem[] = [
  {
    id: "01",
    number: "01",
    question: "What happens after I buy a package?",
    answer:
      "It is added to your account straight away. Then you book your first class on the schedule, mat or reformer.",
  },
  {
    id: "02",
    number: "02",
    question: "What is the difference between a drop-in, a pack and a monthly package?",
    answer:
      "A drop-in is a single class. A pack is five or ten classes that you use as your week allows. A monthly package gives you a set number of reformer classes each month, or unlimited classes.",
  },
  {
    id: "03",
    number: "03",
    question: "Can I use a mat pack for reformer classes?",
    answer:
      "Mat packs are for mat classes and reformer packs are for reformer classes. Unlimited Mat + Reformer covers both, and Unlimited Mat covers every mat class.",
  },
  {
    id: "04",
    number: "04",
    question: "What does unlimited mean?",
    answer:
      "Book as many classes as you like, within the studio's booking rules. Because the price is monthly, each class costs less the more you come.",
  },
  {
    id: "05",
    number: "05",
    question: "How do I change my package or cancel a class?",
    answer:
      "Write to us and we will help you change your package. A class can be cancelled free up to 12 hours before it begins, because the room only holds eight.",
  },
  {
    id: "06",
    number: "06",
    question: "Are there student, teacher or corporate rates?",
    answer: "We offer them case by case. Tell us a little in your request and we will come back with what is possible.",
  },
];

export const scheduleFaqs: FaqItem[] = [
  {
    id: "01",
    number: "01",
    question: "How do I book a class?",
    answer:
      "Choose a day and a class on the timetable and reserve your place. You will need a drop-in, a class pack or a monthly package, all of which are on the Membership page.",
  },
  {
    id: "02",
    number: "02",
    question: "Which package should I choose?",
    answer:
      "A mat drop-in is $28 and a reformer drop-in $42. If you come once a week, four reformer classes a month is $149; twice a week, eight is $219; three times, twelve is $289. Packs of five or ten suit a week that changes, and unlimited suits a daily practice.",
  },
  {
    id: "03",
    number: "03",
    question: "What if a class is full?",
    answer:
      "Join the waitlist. If a place opens we let you know by email, and the place is yours if you take it before the class begins.",
  },
  {
    id: "04",
    number: "04",
    question: "How do I cancel or change a booking?",
    answer:
      "Free up to 12 hours before class, from your booking confirmation. After that the class is counted, because the room only holds eight and someone else may have wanted your place.",
  },
  {
    id: "05",
    number: "05",
    question: "What if I am late?",
    answer:
      "Come anyway, but we close the door five minutes after the start so the room stays calm and your warm-up is not skipped. If you arrive after that, we will help you rebook.",
  },
  {
    id: "06",
    number: "06",
    question: "Is the timetable the same every week?",
    answer:
      "It repeats weekly, and we update it with the seasons. Any change is sent by email well before it begins.",
  },
];
