import type { Language } from '../types';

export type LibraryItemKind = 'pdf' | 'video';

export interface LibraryItem {
  id: string;
  kind: LibraryItemKind;
  /** External URL (e.g. YouTube link) or local file in /public/pdfs/ (e.g. "/pdfs/book-a.pdf"). Leave empty until ready. */
  url: string;
  /** Optional custom thumbnail image path (e.g. "/photos/thumb-1.jpg"). YouTube URLs automatically get a 16:9 thumbnail if omitted. */
  thumbnail?: string;
  /** Optional CSS object-position for custom thumbnail framing (e.g. "center 25%"). */
  thumbnailPosition?: string;
  /** Optional list of languages where this item is displayed (if omitted, shown in all languages). */
  languages?: Language[];
  /** Optional video duration (e.g. "2:15", "18:40") shown discreetly in the bottom-left corner of video boxes. */
  duration?: string;
  /** Compact editorial tag shown right above the title (e.g. "Book A · PDF"). */
  tag?: Record<Language, string>;
  title: Record<Language, string>;
  /** Short readable legend shown directly under the title inside Extras and in the PDF reader header. */
  subtitle: Record<Language, string>;
}

/**
 * Extras items split cleanly into Texts (kind: 'pdf') and Videos (kind: 'video').
 * Upload your PDFs to /public/pdfs/ and set url to "/pdfs/filename.pdf".
 * Add more PDFs or videos anytime by appending entries to this array.
 */
export const LIBRARY_ITEMS: LibraryItem[] = [
  {
    id: 'book-a',
    kind: 'pdf',
    url: '/pdfs/PSPsc-BOOK%20A-Reflections%20on%20the%20miracle%20of%20human%20experiencing-EXTRAS.pdf',
    tag: {
      en: 'Book A · PDF',
      el: 'Book A · PDF',
      ru: 'Book A · PDF',
    },
    title: {
      en: 'Reflections on the Miracle of Human Experiencing',
      el: 'Reflections on the Miracle of Human Experiencing (μόνο αγγλικά)',
      ru: 'Reflections on the Miracle of Human Experiencing (только на английском)',
    },
    subtitle: {
      en: 'Contents. A conceptual map of the book. Preface.',
      el: 'Contents. A conceptual map of the book. Preface.',
      ru: 'Contents. A conceptual map of the book. Preface.',
    },
  },
  {
    id: 'book-c',
    kind: 'pdf',
    url: '/pdfs/PSPsc-BOOK%20C-Pathways%20into%20the%20Dynamics%20of%20Lived%20Experience-EXTRAS.pdf',
    tag: {
      en: 'Book C · PDF',
      el: 'Book C · PDF',
      ru: 'Book C · PDF',
    },
    title: {
      en: 'Pathways into the Dynamics of Lived Experience',
      el: 'Pathways into the Dynamics of Lived Experience (μόνο αγγλικά)',
      ru: 'Pathways into the Dynamics of Lived Experience (только на английском)',
    },
    subtitle: {
      en: 'Contents. Preface. Excerpts.',
      el: 'Contents. Preface. Excerpts.',
      ru: 'Contents. Preface. Excerpts.',
    },
  },
  {
    id: 'booklet-iv-structure',
    kind: 'pdf',
    url: '/pdfs/PSPsc-bkl%20IV-Structure%20of%20the%20FULL%20PSP%20training%20framework-EXTRAS.pdf',
    tag: {
      en: 'Booklet IV · PDF',
      el: 'Booklet IV · PDF',
      ru: 'Booklet IV · PDF',
    },
    title: {
      en: 'Structure of the Full PSP Training Framework',
      el: 'Structure of the Full PSP Training Framework (μόνο αγγλικά)',
      ru: 'Structure of the Full PSP Training Framework (только на английском)',
    },
    subtitle: {
      en: 'Introductions to all training levels. Compact schedules of the Basic Programme.',
      el: 'Introductions to all training levels. Compact schedules of the Basic Programme.',
      ru: 'Introductions to all training levels. Compact schedules of the Basic Programme.',
    },
  },
  {
    id: 'booklet-iv-navigation',
    kind: 'pdf',
    url: '/pdfs/PSPsc-bkl%20IV-A%20Navigation%20and%20Quick%20Reference%20Guide-BASIC%20PROGRAMME-EXTRAS.pdf',
    tag: {
      en: 'Booklet IV · PDF',
      el: 'Booklet IV · PDF',
      ru: 'Booklet IV · PDF',
    },
    title: {
      en: 'A Navigation & Quick Reference Guide to the Basic Programme',
      el: 'A Navigation & Quick Reference Guide to the Basic Programme (μόνο αγγλικά)',
      ru: 'A Navigation & Quick Reference Guide to the Basic Programme (только на английском)',
    },
    subtitle: {
      en: 'Lists of time slots for all nine days — per day and per category.',
      el: 'Lists of time slots for all nine days — per day and per category.',
      ru: 'Lists of time slots for all nine days — per day and per category.',
    },
  },
  {
    id: 'psp-short-video',
    kind: 'video',
    url: '/videos/1%20psp-small%20intro%20NEW%20480x272.mp4',
    title: {
      en: 'A First Sense of PSP [no words]',
      el: 'Μια πρώτη αίσθηση της PSP [χωρίς λόγια]',
      ru: 'Первое ощущение ПСП [без слов]',
    },
    subtitle: {
      en: 'A brief slide show – with my music',
      el: 'Ένα σύντομο slide show – με μουσική μου',
      ru: 'Короткое слайд-шоу – с моей музыкой',
    },
  },
  {
    id: 'music-am-i-listening-intro',
    kind: 'video',
    url: 'https://youtu.be/9ymwbDb7ToY',
    title: {
      en: 'I am listening to music. Am I? [intro]',
      el: 'Ακούω μουσική. Ακούω; Πώς ακούω; [intro]',
      ru: 'Слушаю музыку. Слышу ли? Как? [вступление]',
    },
    subtitle: {
      en: 'An introductory video on active listening for lectures and PSP workshops.',
      el: 'Εισαγωγικό βίντεο με θέμα την ενεργητική ακρόαση – για διαλέξεις και εργαστήρια PSP',
      ru: 'Вводное видео об активном слушании для лекций и семинаров PSP.',
    },
  },
  {
    id: 'my-approach-psp-interview',
    kind: 'video',
    url: 'https://youtu.be/n0PN_4pRGgc',
    title: {
      en: 'My approach: PSP [interview-English/Russian]',
      el: 'My approach: PSP [interview-English/Russian]',
      ru: 'Мой подход: PSP [интервью — английский/русский]',
    },
    subtitle: {
      en: 'An interview with Elena Petrova (“Integrative Gestalt Training Institute” — St Petersburg, Russia) on my approach PSP.',
      el: 'Συνέντευξη (στα αγγλικά) με την Έλενα Πετρόβα («Integrative Gestalt Training Institute» — Αγία Πετρούπολη, Ρωσία) για την PSP.',
      ru: 'Интервью с Еленой Петровой («Интегративный институт гештальт-тренинга», Санкт-Петербург, Россия) о моём подходе PSP.',
    },
  },
  {
    id: 'my-book-shadow-video',
    kind: 'video',
    url: 'https://youtu.be/i3pHg119tZw',
    title: {
      en: 'My book “SHADOW”: a no-words video',
      el: 'Το βιβλίο μου “ΣΚΙΑ”: εισαγωγικό video/no-words',
      ru: 'Моя книга «ТЕНЬ»: сопроводительное видео без слов',
    },
    subtitle: {
      en: 'Opening video for presentations of the book (translated in english) and for relevant seminars based on my approach PSP (Process-Stage-Praxis).',
      el: 'Video για την εισαγωγή παρουσιάσεων του βιβλίου καθώς και για σχετικά σεμινάρια βασισμένα στην προσέγγισή μου PSP.',
      ru: 'Вступительное видео к презентациям книги (переведённой на русский язык) и к тематическим семинарам, основанным на моём подходе ПСП/PSP.',
    },
  },
  {
    id: 'the-shadow-intro',
    kind: 'video',
    url: 'https://youtu.be/jsNaD9OVR9w',
    title: {
      en: 'The Shadow [no words]',
      el: 'Η Σκιά',
      ru: 'Тень [без слов]',
    },
    subtitle: {
      en: 'An introductory video on the topics of the Shadow and the inner child. For lectures & PSP seminars.',
      el: 'Ένα εισαγωγικό βίντεο για τη “Σκιά” και το “εσωτερικό παιδί” (ομιλίες & σεμινάρια PSP).',
      ru: 'Вводное видео о «Тени» и «внутреннем ребёнке» (лекции и семинары PSP).',
    },
  },
  {
    id: 'existential-intrapersonal-loneliness',
    kind: 'video',
    url: 'https://youtu.be/OUG8VUZMZAE',
    languages: ['en', 'ru'],
    title: {
      en: 'Existential & Intrapersonal Loneliness',
      el: 'Existential & Intrapersonal Loneliness',
      ru: 'Экзистенциальное и внутриличностное одиночество',
    },
    subtitle: {
      en: 'Opening reflection from a seminar on loneliness through PSP.',
      el: 'Opening reflection from a seminar on loneliness through PSP.',
      ru: 'Вступление к семинару об одиночестве через PSP (на английском языке).',
    },
  },
  {
    id: 'greek-loneliness-uniqueness-intro',
    kind: 'video',
    url: 'https://youtu.be/mMCejXW1gck',
    languages: ['el'],
    title: {
      en: 'Περί μοναξιάς και μοναδικότητας [intro]',
      el: 'Περί μοναξιάς και μοναδικότητας [intro]',
      ru: 'Περί μοναξιάς και μοναδικότητας [intro]',
    },
    subtitle: {
      en: 'Βίντεο – εισαγωγή για ομιλία και βιωματικό σεμινάριο με βάση την PSP.',
      el: 'Βίντεο – εισαγωγή για ομιλία και βιωματικό σεμινάριο με βάση την PSP.',
      ru: 'Βίντεο – εισαγωγή για ομιλία και βιωματικό σεμινάριο με βάση την PSP.',
    },
  },
  {
    id: 'what-is-psp-ru-intro',
    kind: 'video',
    url: 'https://youtube.com/shorts/3CZwsVF9M7U',
    languages: ['ru'],
    title: {
      en: 'что такое ПСП? [введение–несколько слов]',
      el: 'что такое ПСП? [введение–несколько слов]',
      ru: 'что такое ПСП? [введение–несколько слов]',
    },
    subtitle: {
      en: 'Краткое введение на английском языке в основополагающие идеи ПСП (автор — Петрос Теодору).',
      el: 'Краткое введение на английском языке в основополагающие идеи ПСП (автор — Петрос Теодору).',
      ru: 'Краткое введение на английском языке в основополагающие идеи ПСП (автор — Петрос Теодору).',
    },
  },
  {
    id: 'a-few-words-on-psp-intro',
    kind: 'video',
    url: 'https://youtube.com/shorts/RsuQiu4o-bM',
    languages: ['en', 'el'],
    title: {
      en: 'A few words on Process-Stage-Praxis–PSP [intro]',
      el: 'A few words on Process-Stage-Praxis–PSP [intro]',
      ru: 'A few words on Process-Stage-Praxis–PSP [intro]',
    },
    subtitle: {
      en: 'A brief introduction in English to the foundational ideas of PSP (by Petros Theodorou).',
      el: 'Μια σύντομη εισαγωγή στα αγγλικά στις θεμελιώδεις ιδέες της PSP (από τον Πέτρο Θεοδώρου).',
      ru: 'A brief introduction in English to the foundational ideas of PSP (by Petros Theodorou).',
    },
  },
  {
    id: 'psp-in-art-exercise-5',
    kind: 'video',
    url: 'https://youtu.be/b4mWDA_NPCE',
    title: {
      en: 'PSP in art/ex.#5: Kinetic dialogue',
      el: 'PSP in art/άσκ.#5: Κινητικός διάλογος',
      ru: 'PSP в искусстве/упр.№5: Кинетический диалог',
    },
    subtitle: {
      en: 'A PSP exercise at the workshop POLYTECHNO: proposing kinetic motifs & the group responds.',
      el: 'Μία άσκηση PSP (εργαστήρι ΠΟΛΥΤΕΧΝΟ): Ένας “σολίστ” προτείνει κινητικά μοτίβα – η ομάδα απαντά.',
      ru: 'Упражнение PSP (мастерская POLYTECHNO): «солист» предлагает двигательные мотивы — группа отвечает.',
    },
  },
  {
    id: 'psp-in-art-exercise-3',
    kind: 'video',
    url: 'https://youtu.be/FXqY1fzxbuE',
    title: {
      en: 'PSP in art/ex.#3: Farewell to old me',
      el: 'PSP in art/άσκ.#3: Αντίο στο παλιό εμένα',
      ru: 'PSP в искусстве/упр.№3: Прощание с прежним «я»',
    },
    subtitle: {
      en: 'A PSP exercise at the workshop POLYTECHNO: Projecting the aspect of self I leave behind.',
      el: 'Μία άσκηση PSP (εργαστήρι ΠΟΛΥΤΕΧΝΟ): Προβάλλοντας την όψη μου που αφήνω πίσω.',
      ru: 'Упражнение PSP (мастерская POLYTECHNO): проецируя того себя, которого оставляю позади.',
    },
  },
  {
    id: 'share-dots-project-interview',
    kind: 'video',
    url: 'https://youtu.be/KsGVIyN5djc',
    title: {
      en: 'The "Share-Dots-project" model [English/Russian]',
      el: 'Το μοντέλο "Share-Dots-project"',
      ru: 'Модель «Share-Dots-project» [английский/русский]',
    },
    subtitle: {
      en: 'An interview with Elena Petrova (“Integrative Gestalt Training Institute” — St Petersburg, Russia) on my SDP model – based on PSP.',
      el: 'Συνέντευξη (στα αγγλικά) με την Έλενα Πετρόβα («Integrative Gestalt Training Institute» — Αγία Πετρούπολη, Ρωσία) για το μοντέλο SDP (PSP).',
      ru: 'Интервью с Еленой Петровой («Интегративный институт гештальт-тренинга», Санкт-Петербург, Россия) о моей модели SDP — на основе PSP.',
    },
  },
  {
    id: 'motif-exercise-in-psp',
    kind: 'video',
    url: 'https://youtu.be/tuRggkbvN5M',
    title: {
      en: 'The "Motif exercise" in PSP',
      el: 'Η άσκηση του «Μοτίβου» στην PSP',
      ru: 'Упражнение «Мотив» в PSP',
    },
    subtitle: {
      en: 'The basic form and theory of a fundamental in PSP kinetic pattern.',
      el: 'Φόρμα και θεωρία μιας κεντρικής έννοιας στην PSP (αγγλικά με υπότιτλους).',
      ru: 'Форма и теория одного из ключевых понятий PSP (на английском, с субтитрами).',
    },
  },
  {
    id: 'sexual-self-power-of-wolf-intro',
    kind: 'video',
    url: 'https://youtu.be/611eBacjGOI',
    languages: ['en', 'ru'],
    title: {
      en: 'Sexual self and the power of the wolf [intro]',
      el: 'Sexual self and the power of the wolf [intro]',
      ru: 'Сексуальное «я» и сила волка [вступление]',
    },
    subtitle: {
      en: 'Introductory video (with my music) for presentations & experiential seminars on the basis of PSP.',
      el: 'Introductory video (with my music) for presentations & experiential seminars on the basis of PSP.',
      ru: 'Вводное видео (с моей музыкой) к презентациям и семинарам PSP — тексты на английском.',
    },
  },
  {
    id: 'greek-sexual-self-wolf-intro',
    kind: 'video',
    url: 'https://youtu.be/H6Hp6U0hMWY',
    languages: ['el'],
    title: {
      en: 'Σεξουαλικός εαυτός & η δύναμη του λύκου [intro]',
      el: 'Σεξουαλικός εαυτός & η δύναμη του λύκου [intro]',
      ru: 'Σεξουαλικός εαυτός & η δύναμη του λύκου [intro]',
    },
    subtitle: {
      en: 'Εισαγωγικό βίντεο (με μουσική μου) για ομιλία που ακολουθείται από βιωματικό σεμινάριο με βάση την PSP.',
      el: 'Εισαγωγικό βίντεο (με μουσική μου) για ομιλία που ακολουθείται από βιωματικό σεμινάριο με βάση την PSP.',
      ru: 'Εισαγωγικό βίντεο (με μουσική μου) για ομιλία που ακολουθείται από βιωματικό σεμινάριο με βάση την PSP.',
    },
  },
  {
    id: 'frog-forgotten-kiss-en-ru',
    kind: 'video',
    url: 'https://youtu.be/vFNeJeaqqyE',
    languages: ['en', 'ru'],
    title: {
      en: 'The frog and the forgotten kiss [Slideshow-music]',
      el: 'The frog and the forgotten kiss [Slideshow-music]',
      ru: 'Лягушка и забытый поцелуй [слайд-шоу, музыка]',
    },
    subtitle: {
      en: 'Video (with my music) on the central idea of my talk and related seminar based on PSP.',
      el: 'Video (with my music) on the central idea of my talk and related seminar based on PSP.',
      ru: 'Видео (с моей музыкой) о центральной идее моего выступления и тематического семинара на основе ПСП (PSP).',
    },
  },
  {
    id: 'frog-forgotten-kiss-el',
    kind: 'video',
    url: 'https://youtu.be/kLXVz6ZmS2E',
    languages: ['el'],
    title: {
      en: 'Ο βάτραχος & το ξεχασμένο φιλί [Slideshow-music]',
      el: 'Ο βάτραχος & το ξεχασμένο φιλί [Slideshow-music]',
      ru: 'Ο βάτραχος & το ξεχασμένο φιλί [Slideshow-music]',
    },
    subtitle: {
      en: 'Βίντεο (με μουσική μου) για την κεντρική ιδέα ομιλίας μου και σχετικού σεμιναρίου με βάση την PSP.',
      el: 'Βίντεο (με μουσική μου) για την κεντρική ιδέα ομιλίας μου και σχετικού σεμιναρίου με βάση την PSP.',
      ru: 'Βίντεο (με μουσική μου) για την κεντρική ιδέα ομιλίας μου και σχετικού σεμιναρίου με βάση την PSP.',
    },
  },
  {
    id: 'psp-in-art-exercise-8',
    kind: 'video',
    url: 'https://youtu.be/Uh3KMZdiiGg',
    title: {
      en: 'PSP in art/ex.#8: Farewell to old me',
      el: 'PSP in art/άσκ.#8: Αντίο στο παλιό εμένα',
      ru: 'PSP в искусстве/упр.№8: Прощание с прежним «я»',
    },
    subtitle: {
      en: 'A PSP exercise at the workshop POLYTECHNO: Projecting the aspect of self I leave behind.',
      el: 'Μία άσκηση PSP (εργαστήρι ΠΟΛΥΤΕΧΝΟ): Προβάλλοντας την όψη μου που αφήνω πίσω.',
      ru: 'Упражнение PSP (мастерская POLYTECHNO): проецируя того себя, которого оставляю позади.',
    },
  },
];
