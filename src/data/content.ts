import type { CategoryId, Language, LocaleContent } from '../types';

export const PSP_EMAIL = 'info@processstagepraxis.com';

export interface ContactPerson {
  id: string;
  name: Record<Language, string>;
  role?: Record<Language, string>;
  email: string;
  phone: string;
  phoneHref: string;
}

export const PSP_CONTACTS: ContactPerson[] = [
  {
    id: 'petros-theodorou',
    name: {
      en: 'Petros Theodorou',
      el: 'Πέτρος Θεοδώρου',
      ru: 'Петрос Теодору',
    },
    email: 'petrosthu@gmail.com',
    phone: '+30 697 721 0469',
    phoneHref: 'tel:+306977210469',
  },
  {
    id: 'eka-kaznina',
    name: {
      en: 'Eka Kaznina',
      el: 'Eka Kaznina',
      ru: 'Эка Казнина',
    },
    role: {
      en: 'Coordinator for all PSP events in Russia',
      el: 'Συντονίστρια όλων των εκδηλώσεων PSP στη Ρωσία',
      ru: 'Координатор всех мероприятий PSP в России',
    },
    email: 'kazninaeka@gmail.com',
    phone: '+7 921 932-92-15',
    phoneHref: 'tel:+79219329215',
  },
];

export const CATEGORY_ORDER: CategoryId[] = ['nature', 'letters', 'foundations', 'resources', 'embodiment', 'patterns', 'possibilities', 'methodology', 'applications', 'training', 'school'];

export const content: Record<Language, LocaleContent> = {
  en: {
    menuLabel: "menu",
    backFront: "← Front Page",
    backMenu: "← Menu",
    sectionLabel: "Section",
    prevCategory: "Previous",
    nextCategory: "Next",
    contactLabel: "contact",
    libraryLabel: "extras",
    libraryTitle: "Extras",
    libraryComingSoon: "Soon",
    extrasTextsTab: "Texts",
    extrasVideosTab: "Videos",
    extrasPdfsButton: "texts",
    extrasVideosButton: "videos",
    extrasPdfsTitle: "Extras · Texts",
    extrasVideosTitle: "Extras · Videos",
    backToExtras: "Back to Extras",
    openPdfExternal: "Open / Download PDF",
    privacyLabel: "privacy",
    lines: [
      "An approach to experiencing — to interact,",
      "act, and become through movement,",
      "embodied presence, and improvisation."
    ],
    programmes: "Upcoming Programmes & Activities",
    programmesTitle: "Upcoming Programmes & Activities",
    programmesBody: "New experiential workshops, training cycles, and open encounters in Process–Stage–Praxis will be announced here.",
    drawerContact: "Contact",
    toggleProgrammes: "Toggle Upcoming Programmes Slot",
    toggleToolbar: "Screen / Zoom Toolbar",
    arrangeExtras: "Arrange Extras Order",
    contactHeading: "Contact PSP",
    contactText: "For inquiries regarding workshops, seminars, individual sessions, or international collaborations:",
    copyLabel: "Copy",
    copiedLabel: "Copied",
    privacyTitle: "Privacy & Data Protection",
    privacyBody: "PSP respects your privacy. This website does not use invasive tracking cookies or sell personal data. Embedded external videos load in privacy-enhanced mode only when you choose to play them. Any information shared via direct email correspondence is used solely to respond to your inquiry.",
    categories: {
      nature: {
        title: "1. The Nature of PSP",
        progress: "1.1 – 1.6",
        passages: [
          {
            heading: "1.1 What PSP is",
            paragraphs: [
              "PSP (Process–Stage–Praxis) is an evolving approach to embodied presence, interaction, and creative improvisation, developed by Petros Theodorou since 2010. Rooted in experiential practice and a phenomenological understanding of human experiencing, it offers a flexible framework for deepening awareness — sensing and perceiving, at multiple levels, what is happening as experience unfolds."
            ]
          },
          {
            heading: "1.2. From bodily awareness to relational awareness",
            paragraphs: [
              "Through movement, improvisation, and embodied interaction, PSP supports the development of bodily awareness into a richer relational awareness — being present not simply to what happens within ourselves, but to how we participate in the situations we inhabit."
            ]
          },
          {
            heading: "1.3. PSP as a complementary tool — and what it is not",
            paragraphs: [
              "PSP does not substitute for professional training or the practitioner's own repertoire of skills and resources; rather, it offers an additional, flexible framework to support and enhance process work (working with the continuous unfolding of lived experience), both in individual and group settings. Accordingly, PSP is used as a complementary tool and adjunctive skill in a wide range of fields.",
              "PSP is not a standalone therapeutic or artistic system, nor is it a form of drama, dance, or art therapy, Playback Theatre, or theatre training. Instead, it offers additional possibilities for enriching and refining embodied and overall awareness of how things happen in our experience and interactions."
            ]
          },
          {
            heading: "1.4. The Interconnecting Nature of PSP",
            paragraphs: [
              "PSP brings together embodied presence, improvisation, creative imagination, and interaction within an open, existentially oriented experiential framework. Its particular character lies not in these elements themselves, but in the ways they are interconnected, creating conditions in which new possibilities of awareness, expression, and relational experience may emerge."
            ]
          },
          {
            heading: "1.5. PSP and body-Oriented Approaches: A particular orientation",
            paragraphs: [
              "PSP shares with many embodied and experiential approaches an interest in bodily awareness, movement, and the relational dimensions of human experience. Its particular orientation, however, is not primarily towards exploring movement itself or observing ourselves bodily from within, but towards being embodied in a situation — sensing, acting, and interacting within an unfolding experiential process.",
              "Through its flexible practical framework, PSP brings together movement, posture, imagination, bodily awareness, and interaction, deliberately creating conditions in which new experiential possibilities may emerge."
            ]
          },
          {
            heading: "1.6. PSP and Developmental/Relational Approaches to Embodied Movement",
            paragraphs: [
              "A shared interest in bodily awareness, kinaesthetic processes, and the relational dimensions of experience provides common ground between PSP and these approaches. What distinguishes PSP is the particular way it organises these elements within its experiential methodology, not the elements themselves. In this way, PSP offers additional possibilities for embodied and experiential work that complement and enrich existing approaches and professional skills, without replacing them."
            ]
          }
        ]
      },
      letters: {
        title: "2. What the Letters PSP Stand For",
        progress: "Process · Stage · Praxis",
        passages: [
          {
            heading: "Process (P)",
            paragraphs: [
              "Process (P) refers to the continuous unfolding of experience — an ongoing movement of change and reorganisation. Each emerging moment grows out of what precedes it, yet brings something new. In this sense, experiencing is inherently improvisational: it unfolds without following a predetermined script."
            ]
          },
          {
            heading: "Stage (S)",
            paragraphs: [
              "Stage (S) refers to the dynamically co-created intersubjective field of interaction in which we encounter others, act, and participate. It is not simply a physical space or environment, nor does it refer to a theatrical stage."
            ]
          },
          {
            heading: "Praxis (P)",
            paragraphs: [
              "Praxis (P) refers to our embodied, active, and responsive participation in this field through spontaneous action and improvisational interaction. It can also be understood as a dynamic bridge between Process and Stage, through which experiencing takes shape in action and interaction.",
              "In PSP, Praxis also expresses the living integration of its theoretical understanding and practical methodology.",
              "The term carries a philosophical reference to Aristotle's concept of praxis, emphasising action as an essential dimension of human existence and of the ways we participate in shaping our lived reality."
            ]
          },
          {
            heading: "Three Threads, One Unfolding Experience",
            paragraphs: [
              "Process, Stage, and Praxis are not three independent components or successive steps, but three inseparable, interrelated perspectives on the same unfolding experience."
            ]
          }
        ]
      },
      foundations: {
        title: "3. Conceptual and theoretical foundations",
        progress: "3.1 – 3.4",
        passages: [
          {
            heading: "3.1. PSP's Philosophical and Theoretical Orientation",
            paragraphs: [
              "PSP is grounded in existential, phenomenological, relational, and humanistic perspectives, with particular attention to New Phenomenology and the primacy of immediate, embodied experience.",
              "Its theoretical orientation, developed extensively in Book A “Reflections on the Miracle of Human Experiencing”, includes:"
            ],
            bullets: [
              "a layered model of awareness and consciousness,",
              "the interplay of conscious and nonconscious processes, and",
              "the microstructure of experiencing — how experience emerges, unfolds, and continuously reorganises."
            ]
          },
          {
            heading: "3.2. PSP's Influences and Sources of Inspiration",
            paragraphs: [
              "PSP also draws on contemporary neuroscience, including embodied and mirroring processes, and selected foundational ideas from modern physics concerning interaction, self-organisation, and the dynamic nature of reality. Further influences come from the philosophical foundations of Gestalt therapy and from improvisational practices, including Playback Theatre — without making PSP a branch of Gestalt therapy or a form of theatrical or artistic training."
            ]
          },
          {
            heading: "3.3. PSP's Integrative Character",
            paragraphs: [
              "PSP selectively integrates these different sources into its own perspective on embodied experiencing, awareness, and interaction. Its originality lies not necessarily in the individual theoretical ideas upon which it draws, but in the way it brings them together into a distinctive experiential methodology. This is consistent with its identity as a complementary resource rather than a separate psychotherapy system."
            ]
          },
          {
            heading: "3.4. PSP's Original Experiential Architecture",
            paragraphs: [
              "The following concepts and framework were developed specifically for PSP and form the backbone of its experiential methodology:"
            ],
            subgroups: [
              {
                title: "(a) Three forms of experiential organisation — ways in which our ongoing experience takes shape:",
                bullets: [
                  "Personal Film — A symbolic form of mental imagery through which lived experience unfolds as a kind of an inner film.",
                  "Somatic Intention — A bodily impulse or leaning towards action, even before action takes place.",
                  "Body Image — The image or representation we have of our own body as we experience it."
                ]
              },
              {
                title: "(b) An action-based principle:",
                paragraphs: [
                  "The Kinetic Motif — A minimal unit of embodied action (movement or sound) that can be repeated and varied."
                ]
              },
              {
                title: "(c) A flexible compositional framework:",
                paragraphs: [
                  "1000+1 Exercises for Embodied Improvised Interaction — An open framework for creating and adapting experiential exercises rather than following fixed techniques."
                ]
              }
            ],
            closingParagraphs: [
              "These original concepts and their interrelations are developed extensively in Book C “Pathways into the Dynamics of Lived Experience”."
            ]
          }
        ]
      },
      resources: {
        title: "4. PSP Theoretical Resources and Written Materials",
        progress: "Books · Booklets",
        passages: [
          {
            paragraphs: [
              "The theoretical and practical framework of PSP is presented through three books and four accompanying booklets, forming a coherent written foundation.",
              "Books A and C also stand as independent studies, addressed to readers beyond the PSP training framework."
            ]
          },
          {
            heading: "1. The three books:",
            subgroups: [
              {
                title: "Book A — Reflections on the Miracle of Human Experiencing",
                subtitle: "provides the philosophical foundation of PSP.",
                paragraphs: [
                  "This book stands as a stand-alone original study, as an exploration of experience, embodiment, and awareness addressed to readers interested in the microstructure and macrostructure of how experience is composed and unfolds.",
                  "At the same time, it serves as the core theoretical resource for the PSP approach and its Training Programmes.",
                  "However, it is not a manual for PSP application; it offers the broader framework necessary to understand the thinking that underpins it."
                ]
              },
              {
                title: "Book B — The PSP Kinetic Interactive Patterns",
                subtitle: "offers a selected collection of PSP exercises (or experiments).",
                paragraphs: [
                  "A selected core corpus of fifty PSP exercises. It is called a \"book\", despite its present modest size, precisely because it is open and can continue to grow, as practitioners add their own creations."
                ]
              },
              {
                title: "Book C — Pathways into the Dynamics of Lived Experience",
                subtitle: "develops the original experiential architecture of PSP.",
                paragraphs: [
                  "This book also stands as a stand-alone original study, addressed to readers interested in the dynamics of lived experience, embodiment, and awareness. At the same time, it presents and develops in depth original concepts devised within PSP (see 3.4)."
                ]
              }
            ]
          },
          {
            heading: "2. The four accompanying booklets:",
            bullets: [
              "Booklet I introduces the nature, orientation, and aims of PSP.",
              "Booklet II presents the theoretical principles underlying the practice of PSP exercises and experiments.",
              "Booklet III provides practical tips and reflective orientations.",
              "Booklet IV describes the structure of the complete PSP training framework."
            ]
          }
        ]
      },
      embodiment: {
        title: "5. Embodied Interaction and the Body in PSP",
        progress: "5.1 – 5.4",
        passages: [
          {
            heading: "5.1. The Body as Lived Experience",
            paragraphs: [
              "In PSP, the body is not understood merely as a physical object to be explored in isolation, but as the very ground of our presence in the world, our participation in it, and our encounters with others. This emphasis on the body, however, should not obscure PSP's holistic perspective: bodily, sensory, affective, and cognitive processes are inseparable dimensions of our continuously unfolding experience."
            ]
          },
          {
            heading: "5.2. Embodied Presence in the Relational Field",
            paragraphs: [
              "In PSP, embodiment is not primarily about observing ourselves bodily from within, but about being embodied in a situation — sensing, acting, responding, and interacting within a shared, dynamically emerging field. Through such participation, bodily awareness may expand into relational awareness. The body is not a goal in itself, but a pathway outwards, from self-contained observation to genuine participation in the world and in our encounters with others (see 1.5)."
            ]
          },
          {
            heading: "5.3. Implicit Communication, Attunement, and Contact",
            paragraphs: [
              "Gestures, postures, movements, rhythms, and subtle bodily expressions participate in the continuous microstructure of lived experience, often beyond consciousness. These implicit, nonconscious, and intuitive dimensions are central to PSP practice, where embodied interaction allows us to engage with what is emerging before it becomes explicitly recognised or verbalised. They contribute to relational attunement, intersubjective experiencing, and the unfolding contact process — approaching, encountering, differentiating, and withdrawing."
            ]
          },
          {
            heading: "5.4. Movement, Improvisation, and Awareness",
            paragraphs: [
              "Through improvised movement and embodied interaction, PSP invites us beyond habitual patterns of action and expression. New possibilities of sensing, relating, and responding may emerge, enriching our awareness and our participation in the continuously unfolding present."
            ]
          }
        ]
      },
      patterns: {
        title: "6. The PSP Kinetic Interactive Patterns (“Exercises”)",
        progress: "6.1 – 6.4",
        passages: [
          {
            heading: "6.1. On “Exercises” (or “Experiments”) in PSP",
            paragraphs: [
              "PSP exercises are structured, interactive, movement-based patterns designed to stimulate experiential processes and deepen awareness. In PSP, the term exercise is deliberately preferred to experiment. Although the unfolding of each kinetic pattern remains open and unpredictable — as in an experiment — it is not entered into randomly, but with intention, structure, and orientation, as in an exercise. The aim, however, is not a predetermined outcome, but to create conditions in which awareness can emerge and unfold."
            ]
          },
          {
            heading: "6.2. The 1000+1 Framework: An Open Field of Possibilities",
            paragraphs: [
              "The “1000+1 Exercises for Embodied Improvised Interaction” is not a fixed collection of ready-made techniques, but an open and generative compositional framework. Through creative imagination, virtually anything may become the inspiration for a new kinetic interactive pattern. Exercises can continuously emerge, be composed, transformed, or adapted according to the particular situation and intention."
            ]
          },
          {
            heading: "6.3. Flexibility Across Different Contexts",
            paragraphs: [
              "The same PSP exercise may serve very different purposes in psychotherapy, education, organisational contexts, or the arts, and may be adapted for individual or group work. Rather than applying predetermined procedures, practitioners who have experientially internalised PSP can create their own kinetic interactive patterns, according to the people, context, and intentions involved."
            ]
          },
          {
            heading: "6.4. Beyond Exercises: The Broader PSP Perspective",
            paragraphs: [
              "PSP is not a manual of exercises, nor does its application always require a specific exercise. Its principles and experiential orientation can also enrich a practitioner's awareness, responsiveness, and interventions within their existing professional practice. In this sense, PSP offers additional possibilities for working with process and awareness, rather than constituting a separate therapeutic, educational, or artistic system."
            ]
          }
        ]
      },
      possibilities: {
        title: "7. Distinctive Possibilities in PSP Practice",
        lead: "What becomes possible through PSP's distinctive experiential practice?",
        progress: "7.1 – 7.3",
        passages: [
          {
            heading: "7.1. The Interplay of Individual and Group Processes",
            paragraphs: [
              "One of PSP's significant possibilities in group work is the simultaneous unfolding of individual and collective experiential processes. An interaction involving one or two participants may activate meaningful personal experiences throughout the group, allowing individual work to resonate within the broader group field."
            ]
          },
          {
            heading: "7.2. Contact, Experiential Closeness, and Working Beyond Words",
            paragraphs: [
              "Through embodied interaction, PSP may facilitate a relatively rapid emergence of contact, trust, and experiential closeness, always respecting individual boundaries. It also offers possibilities for meaningful experiential work without requiring prior verbal formulation of the issue being explored. Participants may enter an unfolding process through movement, interaction, and intuitive responsiveness, allowing experiences to take shape before they are put into words."
            ]
          },
          {
            heading: "7.3. Cultivating Awareness and New Professional Skills",
            paragraphs: [
              "Within PSP's experiential environment, trainees develop their capacity for embodied presence, relational awareness, intuitive attunement, and improvisational responsiveness. They also cultivate the ability to respond creatively and intuitively, on the spot, to emerging situations in individual and group contexts. PSP enriches their existing professional tools and competencies with additional resources; it does not replace them."
            ]
          }
        ]
      },
      methodology: {
        title: "8. The Distinctive Experiential Methodology of PSP",
        lead: "How does PSP create conditions for new experiential possibilities?",
        progress: "8.1 – 8.2",
        passages: [
          {
            heading: "8.1. PSP's Organisation of Experiential Interaction",
            paragraphs: [
              "PSP brings together movement, posture, creative imagination, bodily awareness, and interaction through its original concepts and flexible practical architecture. However, its particular contribution lies not simply in the elements it uses, but in how it organises and interconnects them within an unfolding experiential process."
            ]
          },
          {
            heading: "8.2. Structure, Openness, and Generativity",
            paragraphs: [
              "Three interconnected qualities characterise PSP's methodology: structure provides intention and orientation without prescribing outcomes; openness allows experience to unfold unpredictably through spontaneous interaction; and generativity refers to PSP's capacity to create conditions in which new experiential possibilities may emerge through interaction itself. Together, these qualities support a continuously evolving practice rather than a fixed set of techniques."
            ]
          }
        ]
      },
      applications: {
        title: "9. Fields of Application and Who PSP Is For",
        progress: "Fields · Audience",
        passages: [
          {
            paragraphs: [
              "PSP is used as a complementary tool and adjunctive skill in a wide range of fields, including psychotherapy and psychology, counselling and personal development, education at all levels, coaching and organisational work, the arts, and social and community interventions.",
              "Within these fields, and beyond professional applications, PSP is addressed to a wide range of people with different backgrounds, interests, and aims, including:"
            ],
            bullets: [
              "Professionals, students, and other individuals interested in exploring embodied experience, awareness, and interaction.",
              "Psychotherapists, psychologists, and students in related fields who wish to deepen awareness, develop their existing skills, and explore complementary resources for their professional practice.",
              "Counsellors, social workers, educators, teachers, coaches, trainers, and other helping professionals working in educational, organisational, and support contexts, including supervision, group facilitation, personal development, rehabilitation, and community interventions with different populations.",
              "Performing artists, particularly those working with improvisational forms such as Playback Theatre, who wish to enrich their embodied presence and creative responsiveness.",
              "Other interested individuals, whether professionals or not, who wish to explore PSP's principles and practices within a safe, structured experiential setting for personal development."
            ]
          },
          {
            heading: "One important distinction remains:",
            paragraphs: [
              "No prior knowledge or experience is required to participate in introductory PSP groups or workshops.",
              "However, the professional application of PSP requires a sound conceptual and experiential understanding of its principles and practices. Practitioners must know what they are doing with PSP, and why, when, and how they are doing it."
            ]
          }
        ]
      },
      training: {
        title: "10. PSP Training",
        progress: "10.1 – 10.2",
        passages: [
          {
            heading: "10.1. PSP Training: Structure and Programmes",
            paragraphs: [
              "PSP training unfolds through three interconnected Cycles, each complete in itself while contributing to a spiral of deepening theoretical and experiential learning. All programmes are overseen by the PSP School (PSP-sc), which supports their faithful transmission according to PSP's foundational principles."
            ],
            subgroups: [
              {
                title: "Basic Programme (BP)",
                subtitle: "Foundation Cycle (approx. 100 hours).",
                paragraphs: [
                  "An introduction to PSP theory and experiential practice, organised into three Levels (L1, L2, L3), each consisting of three training days. Each Level also stands as a complete training cycle. Completion designates participants as PSP Practitioners – L1, L2, L3, according to the Levels completed."
                ]
              },
              {
                title: "Advanced Programme (AP)",
                subtitle: "Deepening Cycle (approx. 50 hours).",
                paragraphs: [
                  "Builds on the BP, broadening the range of PSP tools and refining embodied presence and interactive body work. Completion designates participants as PSP Facilitators."
                ]
              },
              {
                title: "Train-the-Trainers Programme (TP)",
                subtitle: "Trainer Development Cycle (variable duration).",
                paragraphs: [
                  "Prepares participants to teach and transmit PSP through guidance and co-facilitation. Its structure is adapted to the professional background and intended field of application of future trainers. Completion designates participants as PSP Trainers."
                ]
              }
            ],
            closingParagraphs: [
              "A fundamental principle of PSP training is that practitioners must be able to do in practice what they invite others to do. Training therefore goes beyond theoretical understanding and requires the embodied integration of PSP's core principles."
            ]
          },
          {
            heading: "10.2. What Participants Develop Through PSP Training",
            paragraphs: [
              "PSP training brings together professional and personal development through several interconnected learning outcomes:"
            ],
            bullets: [
              "Awareness and skills for professional practice: Refining embodied presence, intuitive perception, and the use of PSP tools within one's professional field.",
              "Personal development: Deepening awareness of one's own experiencing, authenticity, creativity, and vitality.",
              "Facilitating embodied interaction: Developing the ability to invite and support embodied interaction in individual and group work.",
              "Spontaneous interventions: Learning to create movement-based interventions intuitively, in response to what emerges during the actual process of work.",
              "Creative use of exercises: Exploring existing kinetic patterns and composing original exercises through the 1000+1 framework.",
              "Individual and group processes: Learning to work with the simultaneous unfolding of individual and group processes: while one participant works experientially, their experience may activate personal processes in others observing the work, even while they remain observers of the central experiential work.",
              "Creative preparation: Bringing PSP principles and imagination into the planning of workshops, seminars, group sessions, and other professional activities."
            ]
          }
        ]
      },
      school: {
        title: "11. The PSP International School (PSP-sc)",
        progress: "11.1 – 11.2",
        passages: [
          {
            heading: "11.1. Identity and Purpose",
            paragraphs: [
              "The PSP International School (PSP-sc) was established to support the ongoing development, teaching, and dissemination of PSP. It provides the organisational framework for PSP training programmes and activities, helping to preserve their coherence and fidelity to PSP's foundational principles while encouraging their creative evolution."
            ]
          },
          {
            heading: "11.2. People and Collaborations",
            paragraphs: [
              "The PSP International School brings together individuals more broadly, and specifically professionals with backgrounds in psychology, psychotherapy, education, and the arts, who contribute to PSP training, workshops, and other activities in different countries.",
              "Their collaboration supports the ongoing development and application of PSP across professional fields and cultural contexts."
            ],
            subgroups: [
              {
                title: "Petros Theodorou",
                subtitle: "Founder of PSP and in charge of PSP-sc",
                paragraphs: [
                  "Responsible for the overall direction and development of the approach, its training programmes, supervision, activities, and collaborations."
                ]
              },
              {
                title: "Eka Kaznina",
                subtitle: "PSP Training Coordinator",
                paragraphs: [
                  "Coordinates and organises PSP training programmes and educational activities internationally, while representing both PSP and PSP-sc in Russia. She also participates in PSP activities as a trainer and supervisor."
                ]
              },
              {
                title: "Anna Kostina",
                subtitle: "Advisor to the PSP-sc",
                paragraphs: [
                  "Contributes to the ongoing development of PSP by offering consultation and support on organisational and collaborative matters."
                ]
              },
              {
                title: "Elena Petrova",
                subtitle: "Honorary Associate of PSP-sc · Guest trainer and supervisor in body-oriented work",
                additionalHeaders: [
                  {
                    title: "Sergei Condurof",
                    subtitle: "Honorary Associate of PSP-sc · Guest Trainer and Supervisor in Body-Oriented Work"
                  }
                ],
                paragraphs: [
                  "Elena and Sergei offer their professional experience in body-oriented experiential work through selected training and supervisory interventions within PSP training programmes."
                ]
              },
              {
                title: "Irina Ivanova",
                subtitle: "PSP Facilitator · Participant in the Advanced Programme and the Train-the-Trainers Programme",
                paragraphs: [
                  "Irina contributes to PSP training activities through practical involvement and co-facilitation. She has attended the PSP Basic Programme twice."
                ]
              },
              {
                title: "Mikhail Ruchko",
                subtitle: "Organisational Collaborator for PSP Training Programmes",
                paragraphs: [
                  "Mikhail has hosted PSP training programmes in Russia. His collaboration supports the practical organisation and further development of PSP activities."
                ]
              }
            ]
          }
        ]
      }
    },
    gallery: {
      tag: "Gallery",
      title: "PSP — Selected Moments",
      intro: "Snapshots from workshops, training programmes, lectures, artistic activities, and other professional contexts in which PSP principles and tools have been applied.",
      comingSoon: "Gallery material coming soon."
    },
    nav: [
      { title: "Front Page", action: "front" },
      { title: "1. The Nature of PSP", action: "category", categoryId: "nature", note: "1.1–1.6" },
      { title: "2. What the Letters PSP Stand For", action: "category", categoryId: "letters", note: "P · S · P" },
      { title: "3. Conceptual and theoretical foundations", action: "category", categoryId: "foundations", note: "3.1–3.4" },
      { title: "4. PSP Theoretical Resources and Written Materials", action: "category", categoryId: "resources", note: "Books · Booklets" },
      { title: "5. Embodied Interaction and the Body in PSP", action: "category", categoryId: "embodiment", note: "5.1–5.4" },
      { title: "6. The PSP Kinetic Interactive Patterns (“Exercises”)", action: "category", categoryId: "patterns", note: "6.1–6.4" },
      { title: "7. Distinctive Possibilities in PSP Practice", action: "category", categoryId: "possibilities", note: "7.1–7.3" },
      { title: "8. The Distinctive Experiential Methodology of PSP", action: "category", categoryId: "methodology", note: "8.1–8.2" },
      { title: "9. Fields of Application and Who PSP Is For", action: "category", categoryId: "applications", note: "Fields · Audience" },
      { title: "10. PSP Training", action: "category", categoryId: "training", note: "10.1–10.2" },
      { title: "11. The PSP International School (PSP-sc)", action: "category", categoryId: "school", note: "11.1–11.2" },
      { title: "PSP — Selected Moments", action: "gallery", note: "Gallery", separated: true }
    ]
  },
  el: {
    menuLabel: "μενού",
    backFront: "← Αρχική Σελίδα",
    backMenu: "← Μενού",
    sectionLabel: "Ενότητα",
    prevCategory: "Προηγούμενο",
    nextCategory: "Επόμενο",
    contactLabel: "επικοινωνία",
    libraryLabel: "extras",
    libraryTitle: "Extras",
    libraryComingSoon: "Σύντομα",
    extrasTextsTab: "Κείμενα",
    extrasVideosTab: "Βίντεο",
    extrasPdfsButton: "pdfs",
    extrasVideosButton: "videos",
    extrasPdfsTitle: "Extras · PDFs",
    extrasVideosTitle: "Extras · Videos",
    backToExtras: "Πίσω στα Extras",
    openPdfExternal: "Άνοιγμα / Λήψη PDF",
    privacyLabel: "απόρρητο",
    lines: [
      "Προσεγγίζοντας το συνεχές της εμπειρίας — δράση,",
      "αλληλεπίδραση, το αδιάκοπο γίγνεσθαι μέσα από",
      "την κίνηση, την ενσώματη παρουσία, τον αυτοσχεδιασμό."
    ],
    programmes: "Επερχόμενα Προγράμματα & Δραστηριότητες",
    programmesTitle: "Επερχόμενα Προγράμματα & Δραστηριότητες",
    programmesBody: "Νέα βιωματικά εργαστήρια, κύκλοι εκπαίδευσης και ανοιχτές συναντήσεις στην PSP θα ανακοινώνονται εδώ.",
    drawerContact: "Επικοινωνία",
    toggleProgrammes: "Εμφάνιση/Απόκρυψη Προγραμμάτων",
    toggleToolbar: "Γραμμή Οθόνης & Zoom",
    arrangeExtras: "Σειρά Εμφάνισης Extras",
    contactHeading: "Επικοινωνία με την PSP",
    contactText: "Για πληροφορίες σχετικά με εργαστήρια, σεμινάρια, ατομικές συνεδρίες ή συνεργασίες:",
    copyLabel: "Αντιγραφή",
    copiedLabel: "Αντιγράφηκε",
    privacyTitle: "Απόρρητο & Προστασία Δεδομένων",
    privacyBody: "Η PSP σέβεται το απόρρητό σας. Ο ιστότοπος αυτός δεν χρησιμοποιεί παρεμβατικά cookies παρακολούθησης ούτε διαβιβάζει προσωπικά δεδομένα. Τα ενσωματωμένα εξωτερικά βίντεο φορτώνουν σε λειτουργία αυξημένου απορρήτου μόνο όταν επιλέξετε να τα αναπαραγάγετε.",
    categories: {
      nature: {
        title: "1. Η φύση της PSP",
        progress: "1.1 – 1.6",
        passages: [
          {
            heading: "1.1 Τι είναι η PSP",
            paragraphs: [
              "Η PSP (Process–Stage–Praxis) είναι μια διαρκώς αναπτυσσόμενη προσέγγιση στην ενσώματη παρουσία, την αλληλεπίδραση και τον αυτοσχεδιασμό, την οποία θεμελίωσε ο Πέτρος Θεοδώρου το 2010. Με ρίζες στη βιωματική πρακτική και στη φαινομενολογική κατανόηση της ανθρώπινης εμπειρίας, συνιστά ένα ευέλικτο πλαίσιο για τον εμπλουτισμό της επίγνωσης — τη δυνατότητα να αισθανόμαστε και να αντιλαμβανόμαστε, σε πολλαπλά επίπεδα, όσα συμβαίνουν κατά την αδιάκοπη ροή της εμπειρίας μας."
            ]
          },
          {
            heading: "1.2. Από τη σωματική επίγνωση στη σχεσιακή επίγνωση",
            paragraphs: [
              "Μέσα από την κίνηση, τον αυτοσχεδιασμό και την ενσώματη αλληλεπίδραση, η PSP υποστηρίζει την ανάπτυξη της σωματικής επίγνωσης σε μια πλουσιότερη σχεσιακή επίγνωση — το να είμαστε παρόντες όχι απλώς σε όσα συμβαίνουν μέσα μας, αλλά και στον τρόπο με τον οποίο συμμετέχουμε στις καταστάσεις που βιώνουμε."
            ]
          },
          {
            heading: "1.3. Η PSP ως συμπληρωματικό εργαλείο / Τι δεν είναι η PSP",
            paragraphs: [
              "Η PSP δεν υποκαθιστά την επαγγελματική εκπαίδευση, ούτε τις δεξιότητες και τους πόρους που ήδη διαθέτει ένας επαγγελματίας. Συνιστά ένα ευέλικτο πλαίσιο που υποστηρίζει και ενισχύει διαφορετικές μορφές δουλειάς με τη ροή της άμεσης, ζωντανής εμπειρίας (με τη «διαδικασία»), τόσο σε ατομικό όσο και σε ομαδικό επίπεδο. Έτσι, η PSP μπορεί να αξιοποιείται ως συμπληρωματικό εργαλείο και επιπρόσθετη επαγγελματική δεξιότητα σε ένα ευρύ φάσμα πεδίων.",
              "Η PSP δεν αποτελεί αυτόνομο θεραπευτικό ή καλλιτεχνικό σύστημα, ούτε κάποια μορφή δραματοθεραπείας, χοροθεραπείας, εικαστικής θεραπείας, Playback Theatre ή θεατρικής εκπαίδευσης. Αντίθετα, προσφέρει επιπλέον δυνατότητες για τον εμπλουτισμό και την ανάπτυξη της ενσώματης —και συνολικής— επίγνωσης του “πώς” συμβαίνουν τα πράγματα στις αλληλεπιδράσεις και τα βιώματά μας."
            ]
          },
          {
            heading: "1.4. Η συνδετική φύση της PSP",
            paragraphs: [
              "Η PSP φέρνει κοντά την ενσώματη παρουσία, τον αυτοσχεδιασμό, τη δημιουργική φαντασία και την αλληλεπίδραση, μέσα σε ένα ανοιχτό, υπαρξιακά προσανατολισμένο βιωματικό πλαίσιο. Ο ιδιαίτερος χαρακτήρας της δεν έγκειται στα ίδια αυτά τα στοιχεία, αλλά στους τρόπους με τους οποίους διασυνδέονται μεταξύ τους, δημιουργώντας συνθήκες όπου μπορούν να αναδυθούν νέες δυνατότητες επίγνωσης, έκφρασης και σχεσιακής εμπειρίας."
            ]
          },
          {
            heading: "1.5. Η PSP και οι σωματικές προσεγγίσεις: Ένας ιδιαίτερος προσανατολισμός",
            paragraphs: [
              "Η PSP μοιράζεται με πολλές σωματικές και βιωματικές προσεγγίσεις την εστίαση στη σωματική επίγνωση, την κίνηση και τις σχεσιακές διαστάσεις της ανθρώπινης εμπειρίας. Ο ιδιαίτερος προσανατολισμός της, ωστόσο, δεν στρέφεται πρωτίστως στη διερεύνηση της ίδιας της κίνησης ή στην παρατήρηση του σώματος εκ των έσω. Στρέφεται κυρίως στο να είμαστε ενσώματα παρόντες μέσα σε κάποια κατάσταση — δρώντας και αλληλεπιδρώντας, εντός ενός εξελισσόμενου βιώματος.",
              "Μέσα από το ευέλικτο πρακτικό της πλαίσιο, η PSP συσχετίζει την κίνηση, τη στάση του σώματος, τη φαντασία, τη σωματική επίγνωση και την αλληλεπίδραση, δημιουργώντας συνειδητά τις συνθήκες στις οποίες μπορούν να αναδυθούν νέες βιωματικές δυνατότητες."
            ]
          },
          {
            heading: "1.6. Η PSP και οι αναπτυξιακές/σχεσιακές προσεγγίσεις στην ενσώματη κίνηση",
            paragraphs: [
              "Το παράλληλο ενδιαφέρον για τη σωματική επίγνωση, τις κιναισθητικές διεργασίες και τις σχεσιακές διαστάσεις της εμπειρίας αποτελεί κοινό έδαφος ανάμεσα στην PSP και σε αυτές τις προσεγγίσεις. Αυτό που διακρίνει την PSP είναι ο ιδιαίτερος τρόπος με τον οποίο οργανώνει αυτά τα στοιχεία μέσα στη βιωματική της μεθοδολογία, και όχι τα ίδια τα στοιχεία καθαυτά. Με αυτόν τον τρόπο, η PSP προσφέρει επιπλέον δυνατότητες για ενσώματη και βιωματική δουλειά, οι οποίες συμπληρώνουν και εμπλουτίζουν τις υπάρχουσες προσεγγίσεις και επαγγελματικές δεξιότητες, χωρίς να τις υποκαθιστούν."
            ]
          }
        ]
      },
      letters: {
        title: "2. Τι σημαίνουν τα αρχικά PSP",
        progress: "Διαδικασία · Πεδίο · Πράξη",
        passages: [
          {
            heading: "Διαδικασία / Process (P)",
            paragraphs: [
              "Αναφέρεται στο συνεχές ξεδίπλωμα της εμπειρίας — σε μια αδιάκοπη κίνηση αλλαγής και αναδιοργάνωσης. Η κάθε στιγμή που αναδύεται πηγάζει από ό,τι προηγήθηκε — φέρνοντας ωστόσο μαζί της και κάτι νέο. Με αυτή την έννοια, το “βιώνειν” (η διαδικασία της εμπειρίας) είναι εγγενώς αυτοσχεδιαστικό: εκτυλίσσεται χωρίς να ακολουθεί ένα προκαθορισμένο σενάριο και προκύπτει από ό,τι συνέβη αμέσως πριν."
            ]
          },
          {
            heading: "Πεδίο / Stage (S)",
            paragraphs: [
              "Αναφέρεται στο δυναμικά συν-δημιουργούμενο διυποκειμενικό πεδίο των αλληλεπιδράσεων που συμβαίνουν κατά τις συναντήσεις μας. Είναι σ’ αυτό το πεδίο που συναντιόμαστε με τους άλλους, δρούμε και συμμετέχουμε. Δεν αποτελεί απλώς έναν φυσικό χώρο ή περιβάλλον, ούτε αναφέρεται σε μια θεατρική σκηνή."
            ]
          },
          {
            heading: "Πράξη / Praxis (P)",
            paragraphs: [
              "Αναφέρεται στην ενσώματη και ενεργητική συμμετοχή μας σε αυτό το πεδίο καθώς αποκρινόμαστε στα γεγονότα του, μέσα από την αυθόρμητη δράση και την αυτοσχεδιαστική αλληλεπίδραση. Μπορεί επίσης να γίνει κατανοητή ως μια δυναμική γεφύρωση της “Διαδικασίας” (Process) και του “Πεδίου” (Stage), καθώς σχηματίζεται το βίωμα δρώντας και αλληλεπιδρώντας.",
              "Επίσης, η “Πράξη” εκφράζει τη σύνθεση της θεωρίας και της μεθοδολογίας της PSP.",
              "Ο όρος φέρει και μία φιλοσοφική αναφορά στην αριστοτελική έννοια της “πράξης” (praxis), αναδεικνύοντας τη δράση ως θεμελιώδη διάσταση τόσο της ανθρώπινης ύπαρξης όσο και των τρόπων με τους οποίους συμμετέχουμε στη διαμόρφωση της πραγματικότητάς μας."
            ]
          },
          {
            heading: "Τρεις κατευθύνσεις, μία εξελισσόμενη εμπειρία",
            paragraphs: [
              "Η Διαδικασία (Process), το Πεδίο (Stage) και η Πράξη (Praxis) δεν είναι τρία ανεξάρτητα συστατικά στοιχεία ούτε διαδοχικά βήματα, αλλά τρεις αδιαχώριστες, αλληλένδετες οπτικές της ίδιας εξελισσόμενης εμπειρίας."
            ]
          }
        ]
      },
      foundations: {
        title: "3. Εννοιολογικά και θεωρητικά θεμέλια",
        progress: "3.1 – 3.4",
        passages: [
          {
            heading: "3.1. Ο φιλοσοφικός και θεωρητικός προσανατολισμός της PSP",
            paragraphs: [
              "Η PSP εδράζεται σε υπαρξιακές, φαινομενολογικές, σχεσιακές και ανθρωπιστικές προσεγγίσεις, με ιδιαίτερη εστίαση στη Νέα Φαινομενολογία (New Phenomenology) και στην πρωτοκαθεδρία της άμεσης, ενσώματης εμπειρίας.",
              "Ο θεωρητικός της προσανατολισμός, ο οποίος αναπτύσσεται εκτενώς στο Βιβλίο Α “Reflections on the Miracle of Human Experiencing”, περιλαμβάνει:"
            ],
            bullets: [
              "ένα πολυεπίπεδο μοντέλο για τη σχέση επίγνωσης και συνείδησης,",
              "τη διαρκή αλληλεπίδραση συνειδητών και μη συνειδητών διεργασιών,",
              "τη μικροδομή της εμπειρίας — τον τρόπο με τον οποίο η εμπειρία συντίθεται, ξεδιπλώνεται και αναδιοργανώνεται διαρκώς."
            ]
          },
          {
            heading: "3.2. Επιρροές και πηγές έμπνευσης της PSP",
            paragraphs: [
              "Η PSP αντλεί επίσης στοιχεία από τις σύγχρονες νευροεπιστήμες —συμπεριλαμβανομένων των ενσώματων διεργασιών και των κατοπτρικών συστημάτων— καθώς και από επιλεγμένες θεμελιακές ιδέες της σύγχρονης φυσικής γύρω από την αλληλεπίδραση, την έννοια της αυτοοργάνωσης και τη δυναμική φύση της πραγματικότητας. Περαιτέρω επιρροές προέρχονται από τα φιλοσοφικά θεμέλια της θεραπείας Gestalt και από αυτοσχεδιαστικές πρακτικές, συμπεριλαμβανομένου του Playback Theatre — χωρίς ωστόσο να καθιστούν την PSP κλάδο της θεραπείας Gestalt ή μορφή θεατρικής ή καλλιτεχνικής εκπαίδευσης."
            ]
          },
          {
            heading: "3.3. Η συνδυαστική και συνθετική φύση της PSP",
            paragraphs: [
              "Η PSP ενσωματώνει επιλεκτικά αυτές τις διαφορετικές πηγές στη δική της οπτική για την ενσώματη διάσταση της εμπειρίας, την επίγνωση και την αλληλεπίδραση. Η ιδιαιτερότητά της δεν έγκειται απαραίτητα στις επιμέρους θεωρητικές ιδέες από τις οποίες αντλεί το υλικό της, αλλά στον τρόπο με τον οποίο τις συνθέτει σε μια πρωτότυπη βιωματική μεθοδολογία. Αυτό συνάδει απόλυτα με την ταυτότητά της ως συμπληρωματικού εργαλείου, και όχι ως ενός αυτόνομου ψυχοθεραπευτικού συστήματος."
            ]
          },
          {
            heading: "3.4. Η πρωτότυπη βιωματική αρχιτεκτονική της PSP",
            paragraphs: [
              "Οι παρακάτω έννοιες αναπτύχθηκαν ειδικά για την PSP και αποτελούν τον σκελετό της βιωματικής της μεθοδολογίας:"
            ],
            subgroups: [
              {
                title: "(α) Τρεις μορφές βιωματικής οργάνωσης — τρόποι με τους οποίους αποκτά σχήμα η εξελισσόμενη εμπειρία μας:",
                bullets: [
                  "Προσωπικό Φιλμ (Personal Film) — Μια συμβολική μορφή νοερής απεικόνισης, μέσα από την οποία το βίωμα ξεδιπλώνεται σαν ένα είδος εσωτερικής ταινίας.",
                  "Σωματική Πρόθεση (Somatic Intention) — Η σωματική τάση προς δράση, πριν η δράση εκκινήσει.",
                  "Σωματική Εικόνα (Body Image) — Η εικόνα ή η αναπαράσταση που σχηματίζεται στον νου μας για το ίδιο μας το σώμα, καθώς το βιώνουμε."
                ]
              },
              {
                title: "(β) Μια αρχή βασισμένη στη δράση:",
                paragraphs: [
                  "Το Κινητικό Μοτίβο (The Kinetic Motif) — Μια ελάχιστη μονάδα ενσώματης δράσης (κίνησης ή ήχου) που μπορεί να επαναληφθεί και να παραλλαχθεί."
                ]
              },
              {
                title: "(γ) Ένα ευέλικτο συνθετικό πλαίσιο:",
                paragraphs: [
                  "1000+1 Ασκήσεις για Ενσώματη Αυτοσχεδιαστική Αλληλεπίδραση (1000+1 Exercises for Embodied Improvised Interaction — Ένα ανοιχτό πλαίσιο για τη δημιουργία και την επεξεργασία βιωματικών ασκήσεων, πέρα από την τήρηση προκαθορισμένων τεχνικών."
                ]
              }
            ],
            closingParagraphs: [
              "Αυτές οι πρωτότυπες έννοιες και οι μεταξύ τους διασυνδέσεις αναπτύσσονται εκτενώς στο Βιβλίο Γ “Pathways into the Dynamics of Lived Experience”."
            ]
          }
        ]
      },
      resources: {
        title: "4. Θεωρητικές πηγές: βιβλία και κείμενα της PSP",
        progress: "Βιβλία · Τεύχη",
        passages: [
          {
            paragraphs: [
              "Το θεωρητικό και πρακτικό πλαίσιο της PSP παρουσιάζεται μέσα από τρία βιβλία (Α, Β, Γ) και τέσσερα συνοδευτικά τεύχη (Ι, ΙΙ, ΙΙΙ, ΙV), τα οποία συγκροτούν ένα συνεκτικό σώμα κειμένων.",
              "Τα Βιβλία Α και Γ στέκουν επίσης ως αυτόνομες μελέτες, απευθυνόμενες σε αναγνώστες και πέρα από το εκπαιδευτικό πλαίσιο της PSP."
            ]
          },
          {
            heading: "1. Τα τρία βιβλία:",
            subgroups: [
              {
                title: "Βιβλίο Α — Reflections on the Miracle of Human Experiencing",
                subtitle: "παρέχει τη φιλοσοφική θεμελίωση της PSP.",
                paragraphs: [
                  "Το βιβλίο αυτό συνιστά μια αυτόνομη πρωτότυπη μελέτη — μια διερεύνηση της εμπειρίας, της ενσώματης διάστασής της και της επίγνωσης.",
                  "Απευθύνεται σε αναγνώστες οι οποίοι ενδιαφέρονται για τη μικροδομή και τη μακροδομή των θαυμαστών διαδικασιών μέσω των οποίων συντίθεται και ξεδιπλώνεται το συνεχές της εμπειρίας και της αυτοσυναίσθησής μας.",
                  "Ταυτόχρονα, λειτουργεί ως η βασική θεωρητική πηγή για την προσέγγιση PSP και τα Εκπαιδευτικά της Προγράμματα. Ωστόσο, δεν αποτελεί εγχειρίδιο εφαρμογής της PSP. Αυτό που προσφέρει στην προσέγγιση είναι ένα ευρύτερο πλαίσιο, απαραίτητο για την κατανόηση της σκέψης που τη στηρίζει."
                ]
              },
              {
                title: "Βιβλίο Β — The PSP Kinetic Interactive Patterns",
                subtitle: "προσφέρει μια επιλεγμένη συλλογή “ασκήσεων” (ή “πειραμάτων”) της PSP.",
                paragraphs: [
                  "Πρόκειται για έναν επιλεγμένο βασικό κορμό πενήντα ασκήσεων της PSP. Η συλλογή αυτή ονομάζεται «βιβλίο», παρά το παρόν περιορισμένο της μέγεθος, ακριβώς επειδή παραμένει ανοιχτή — μπορεί να συνεχίσει να εμπλουτίζεται, καθώς αυτοί που εφαρμόζουν την PSP προσθέτουν τις δικές τους ασκήσεις."
                ]
              },
              {
                title: "Βιβλίο Γ — Pathways into the Dynamics of Lived Experience",
                subtitle: "αναπτύσσει την πρωτότυπη βιωματική αρχιτεκτονική της PSP.",
                paragraphs: [
                  "Το βιβλίο αυτό στέκει επίσης ως μια αυτόνομη μελέτη, απευθυνόμενη σε αναγνώστες που ενδιαφέρονται για τη δυναμική της εμπειρίας, της σωματικής της διάστασης και της επίγνωσης. Παράλληλα, παρουσιάζει και αναπτύσσει σε βάθος πρωτότυπες έννοιες που επινοήθηκαν στο πλαίσιο της PSP (βλ. ενότητα 3.4)."
                ]
              }
            ]
          },
          {
            heading: "2. Τα τέσσερα συνοδευτικά τεύχη:",
            bullets: [
              "Τεύχος I: παρουσιάζει τη φύση, τον προσανατολισμό και τους στόχους της PSP.",
              "Τεύχος II: παρουσιάζει θεωρητικές αρχές που διέπουν την πρακτική των ασκήσεων και των πειραμάτων της PSP.",
              "Τεύχος III: περιλαμβάνει πρακτικές προτάσεις που μπορούν να φανούν χρήσιμες στην πράξη της PSP.",
              "Τεύχος IV: περιγράφει λεπτομερώς τη δομή ολόκληρου του εκπαιδευτικού πλαισίου της PSP."
            ]
          }
        ]
      },
      embodiment: {
        title: "5. Η ενσώματη αλληλεπίδραση και το σώμα στην PSP",
        progress: "5.1 – 5.4",
        passages: [
          {
            heading: "5.1. Το σώμα ως βίωμα",
            paragraphs: [
              "Στην PSP, το σώμα δεν νοείται απλώς ως ένα απομονωμένο φυσικό αντικείμενο προς διερεύνηση. Αντίθετα, το σώμα νοείται ως το ίδιο το έδαφος στο οποίο συντελείται η παρουσία μας στον κόσμο, η συμμετοχή μας σε αυτόν και η κάθε συνάντησή μας με τους άλλους. Αυτή η έμφαση στο σώμα, ωστόσο, δεν επισκιάζει την ολιστική οπτική της PSP: οι σωματικές, αισθητηριακές, συγκινησιακές και γνωστικές διεργασίες αποτελούν αδιαχώριστες διαστάσεις του όλου της εμπειρίας μας, κατά την ασταμάτητη ροή της."
            ]
          },
          {
            heading: "5.2. Ενσώματη Παρουσία στο Σχεσιακό Πεδίο",
            paragraphs: [
              "Στην PSP, η επίγνωση της σωματικότητάς μας δεν αφορά πρωτίστως την παρατήρηση του σώματος εκ των “έσω”, αλλά το να είμαστε ενσώματα παρόντες μέσα σε μια κατάσταση — να αισθανόμαστε, να δρούμε, να ανταποκρινόμαστε και να αλληλεπιδρούμε εντός ενός, δυναμικά αναδυόμενου πεδίου που αξιωματικά δεν ανήκει μόνο σ’ εμάς. Οπότε, με αυτήν την προσέγγιση, η σωματική επίγνωση μπορεί να διευρυνθεί σε σχεσιακή επίγνωση. Το σώμα δεν αποτελεί αυτοσκοπό, αλλά ένα πέρασμα προς τα έξω και πέρα από την απομονωμένη αυτοπαρατήρηση, προς μια πληρέστερη συμμετοχή στον κόσμο και στις συναντήσεις μας με τους άλλους (βλ. 1.5)."
            ]
          },
          {
            heading: "5.3. Άδηλη Επικοινωνία, Άδηλος Συντονισμός και Επαφή",
            paragraphs: [
              "Οι χειρονομίες, η στάση του σώματος, οι κινήσεις, οι ρυθμοί και οι πιο ανεπαίσθητες σωματικές μας εκφράσεις υφαίνουν αδιάκοπα τη μικροδομή της εμπειρίας μας, ήδη από τα πρωταρχικά της στρώματα, κάτω από το κατώφλι της συνείδησης. Αυτές οι άδηλες, μη συνειδητές και διαισθητικές ποιότητες αποτελούν κεντρικό άξονα της PSP: μέσα από την ενσώματη αλληλεπίδραση, γίνεται αισθητό αυτό που γεννιέται κάθε στιγμή, προτού καν ακόμα γίνει φανερό στη σκέψη ή αρθρωθεί σε λόγο. Είναι ακριβώς αυτές οι ποιότητες που συνιστούν τις βάσεις του μεταξύ μας συντονισμού, του κοινού διυποκειμενικού βιώματός μας και της ζωντανής ροής της επαφής σε όλα της τα στάδια — καθώς πλησιάζουμε, συναντιόμαστε, διαφοροποιούμαστε και αποσυρόμαστε."
            ]
          },
          {
            heading: "5.4. Κίνηση, Αυτοσχεδιασμός και Επίγνωση",
            paragraphs: [
              "Μέσα από τον κινητικό αυτοσχεδιασμό και την ενσώματη αλληλεπίδραση, η PSP μας προσκαλεί να υπερβούμε τους συνηθισμένους, παγιωμένους τρόπους με τους οποίους δρούμε και εκφραζόμαστε. Ανοίγεται έτσι ο χώρος για να γεννηθούν νέες δυνατότητες αίσθησης, σχέσης και αμφίδρομης απόκρισης, που βαθαίνουν την επίγνωσή μας και ζωντανεύουν τη συμμετοχή μας στο ρέον παρόν."
            ]
          }
        ]
      },
      patterns: {
        title: "6. Τα Κινητικά Διαδραστικά Μοτίβα («Ασκήσεις») της PSP",
        progress: "6.1 – 6.4",
        passages: [
          {
            heading: "6.1. «Ασκήσεις» (ή «Πειράματα») στην PSP",
            paragraphs: [
              "Οι ασκήσεις της PSP είναι δομημένα, διαδραστικά μοτίβα βασισμένα στην κίνηση, με σκοπό να κινητοποιήσουν βιωματικές διεργασίες ώστε να εμπλουτιστεί η επίγνωση. Στην PSP χρησιμοποιούμε συνειδητά τον όρο άσκηση αντί του όρου πείραμα. Γιατί, αν και το πώς θα ξεδιπλωθεί κάθε κινητικό μοτίβο παραμένει ανοιχτό και απρόβλεπτο —ακριβώς όπως σε ένα πείραμα—, δεν προσεγγίζουμε τη διαδικασία στην τύχη: μπαίνουμε σε αυτήν με πρόθεση, δομή και σαφή προσανατολισμό, όπως συμβαίνει με μια άσκηση. Το ζητούμενο, ωστόσο, δεν είναι καθόλου να φτάσουμε σε ένα προκαθορισμένο αποτέλεσμα, αλλά να δημιουργήσουμε τις συνθήκες εκείνες όπου η επίγνωση μπορεί να γεννηθεί και να αναπτυχθεί."
            ]
          },
          {
            heading: "6.2. Οι «1000+1 Ασκήσεις»: Ένα Ανοιχτό Πεδίο Δυνατοτήτων",
            paragraphs: [
              "Οι «1000+1 Ασκήσεις για Ενσώματη Αυτοσχεδιαστική Αλληλεπίδραση» δεν αποτελούν μια κλειστή συλλογή από έτοιμες τεχνικές, αλλά ένα ανοιχτό πλαίσιο δημιουργίας ασκήσεων της PSP (κινητικών μοτίβων). Μέσα από τη δημιουργική φαντασία, σχεδόν οτιδήποτε μπορεί να γίνει αφορμή ή έμπνευση για να χτιστεί ένα νέο κινητικό μοτίβο αλληλεπίδρασης. Οι ασκήσεις μπορούν διαρκώς να αναδύονται, να συντίθενται, να μετασχηματίζονται ή να προσαρμόζονται ανάλογα με την εκάστοτε περίσταση και πρόθεση."
            ]
          },
          {
            heading: "6.3. Ευελιξία σε Διαφορετικά Πλαίσια",
            paragraphs: [
              "Η ίδια άσκηση της PSP μπορεί να υπηρετήσει εντελώς διαφορετικούς σκοπούς στην ψυχοθεραπεία, στην εκπαίδευση, σε οργανωσιακά πλαίσια ή στις τέχνες, και να προσαρμοστεί τόσο για ατομική όσο και για ομαδική δουλειά. Αντί να εφαρμόζουν προκαθορισμένες διαδικασίες, όσοι επαγγελματίες έχουν εξοικειωθεί με την PSP μπορούν να δημιουργούν τα δικά τους κινητικά μοτίβα αλληλεπίδρασης, ανάλογα με τους ανθρώπους, την περίσταση και τους σκοπούς που χαρακτηρίζουν το εκάστοτε πλαίσιο."
            ]
          },
          {
            heading: "6.4. Πέρα από τις Ασκήσεις: Η Ευρύτερη Οπτική της PSP",
            paragraphs: [
              "Η PSP δεν είναι ένα εγχειρίδιο ασκήσεων, ούτε η εφαρμογή της προϋποθέτει πάντα κάποια συγκεκριμένη άσκηση. Οι αρχές και ο βιωματικός της προσανατολισμός μπορούν επίσης να εμπλουτίσουν την επίγνωση, την εγρήγορση και τις παρεμβάσεις ενός επαγγελματία μέσα στην ήδη υπάρχουσα επαγγελματική του πρακτική. Υπό αυτή την έννοια, η PSP προσφέρει επιπλέον δυνατότητες σε όσους δουλεύουν με τη διαδικασία (την άμεση ροή της εμπειρίας) και την επίγνωση, και δεν συγκροτεί ένα ξεχωριστό θεραπευτικό ή εκπαιδευτικό σύστημα."
            ]
          }
        ]
      },
      possibilities: {
        title: "7. Ξεχωριστές Δυνατότητες στην Πρακτική της PSP",
        lead: "Τι γίνεται εφικτό μέσα από τη χαρακτηριστική βιωματική πρακτική της PSP;",
        progress: "7.1 – 7.3",
        passages: [
          {
            heading: "7.1. Η Αλληλοτροφοδότηση Ατομικών και Ομαδικών Διεργασιών",
            paragraphs: [
              "Μία από τις πιο ουσιαστικές δυνατότητες της PSP στην ομαδική δουλειά είναι η ταυτόχρονη ενεργοποίηση ατομικών και συλλογικών διεργασιών σε άμεσο βιωματικό χρόνο. Μια αλληλεπίδραση στην οποία συμμετέχουν ένα ή δύο άτομα μπορεί να κινητοποιήσει βαθιά προσωπικά βιώματα στα υπόλοιπα μέλη, επιτρέποντας έτσι στην ατομική δουλειά να αντηχήσει μέσα στο ευρύτερο πεδίο της ομάδας."
            ]
          },
          {
            heading: "7.2. Επαφή, Εγγύτητα και Δουλεύοντας Πέρα από τις Λέξεις",
            paragraphs: [
              "Μέσα από την ενσώματη αλληλεπίδραση, η PSP μπορεί να επιταχύνει την επαφή και την ανάπτυξη εμπιστοσύνης και εγγύτητας – πάντα με σεβασμό στα ατομικά όρια. Ανοίγει επίσης δυνατότητες για ουσιαστική βιωματική δουλειά, χωρίς να χρειάζεται να έχει ειπωθεί ή, ενίοτε, ούτε καν να ονομαστεί εκ των προτέρων το θέμα που πρόκειται να δουλευτεί. Οι συμμετέχοντες μπορούν να κινητοποιηθούν βιωματικά μέσα από την κίνηση, τη διάδραση και τη διαισθητική απόκριση, έτσι ώστε το βίωμα να παίρνει μορφή προτού εκφραστεί με λέξεις."
            ]
          },
          {
            heading: "7.3. Ανάπτυξη της Επίγνωσης και Νέων Επαγγελματικών Δεξιοτήτων",
            paragraphs: [
              "Μέσα στο βιωματικό περιβάλλον της PSP, οι εκπαιδευόμενοι αναπτύσσουν την ικανότητά τους για ενσώματη παρουσία, σχεσιακή επίγνωση, διαισθητικό συντονισμό – πάντα σε αυτοσχεδιαστική βάση. Καλλιεργούν επίσης την ικανότητα να ανταποκρίνονται δημιουργικά και διαισθητικά, επί τόπου, σε καταστάσεις που αναδύονται τόσο σε ατομικά όσο και σε ομαδικά πλαίσια. Η PSP εμπλουτίζει τα ήδη υπάρχοντα επαγγελματικά τους εργαλεία και ικανότητες με επιπλέον εφόδια – χωρίς να τα αντικαθιστά."
            ]
          }
        ]
      },
      methodology: {
        title: "8. Η Ξεχωριστή Βιωματική Μεθοδολογία της PSP",
        lead: "Πώς δημιουργεί η PSP τις συνθήκες για να γεννηθούν νέες δυνατότητες για βιωματική δουλειά;",
        progress: "8.1 – 8.2",
        passages: [
          {
            heading: "8.1. Η Βιωματική Αλληλεπίδραση στην PSP",
            paragraphs: [
              "Η PSP συνυφαίνει την κίνηση, τη στάση του σώματος, τη δημιουργική φαντασία, τη σωματική επίγνωση και την αλληλεπίδραση, μέσα από την πρωτοτυπία των θεωρητικών της εννοιών και την ευέλικτη αρχιτεκτονική της στο επίπεδο της πράξης σε οποιαδήποτε εφαρμογή. Ωστόσο, η ιδιαίτερη συμβολή της δεν έγκειται απλώς στα όποια επιμέρους στοιχεία χρησιμοποιεί, αλλά στον τρόπο με τον οποίο τα οργανώνει και τα διασυνδέει στη βάση μιας βιωματικής διεργασίας που ξεδιπλώνεται ζωντανά."
            ]
          },
          {
            heading: "8.2. Δομή, Διαθεσιμότητα στο Απρόβλεπτο, Δημιουργικό Δυναμικό",
            paragraphs: [
              "Τρεις αλληλένδετες ποιότητες χαρακτηρίζουν τη μεθοδολογία της PSP: η δομή δίνει πρόθεση και προσανατολισμό χωρίς να προκαθορίζει το αποτέλεσμα. Η διαθεσιμότητα στο απρόβλεπτο επιτρέπει στην εμπειρία να ξεδιπλώνεται χωρίς προδιαγεγραμμένη διαδρομή, μέσα από την αυθόρμητη αλληλεπίδραση. Τέλος, το δημιουργικό δυναμικό αφορά την ιδιότητα της PSP να δημιουργεί συνθήκες όπου αναδύονται νέες βιωματικές δυνατότητες μέσα από την ίδια την αλληλεπίδραση. Μαζί, οι τρεις αυτές ποιότητες στηρίζουν μια πρακτική που εξελίσσεται διαρκώς, αντί για ένα παγιωμένο σύνολο τεχνικών."
            ]
          }
        ]
      },
      applications: {
        title: "9. Πεδία Εφαρμογών της PSP: Σε Ποιους Απευθύνεται",
        progress: "Πεδία · Αποδέκτες",
        passages: [
          {
            paragraphs: [
              "Η PSP αξιοποιείται ως συμπληρωματικό εργαλείο και επιπρόσθετη δεξιότητα σε ένα ευρύ φάσμα πεδίων, όπως η ψυχοθεραπεία και η ψυχολογία, η συμβουλευτική και η προσωπική ανάπτυξη, η εκπαίδευση σε όλες τις βαθμίδες, το coaching, οι τέχνες, η δουλειά με Οργανισμούς ή γενικότερα τον εργασιακό χώρο, καθώς και οι κοινωνικές και κοινοτικές παρεμβάσεις.",
              "Μέσα σε αυτά τα πεδία – αλλά και πέρα από αμιγώς επαγγελματικές εφαρμογές – η PSP απευθύνεται σε ένα πολύ ευρύ φάσμα ανθρώπων με διαφορετικό υπόβαθρο, ενδιαφέροντα και στόχους, όπως:"
            ],
            bullets: [
              "Επαγγελματίες, φοιτητές και κάθε ενδιαφερόμενο που θέλει να εξερευνήσει την ενσώματη διάσταση της εμπειρίας, την επίγνωση και την αλληλεπίδραση.",
              "Ψυχοθεραπευτές, ψυχολόγους και φοιτητές συναφών κλάδων που επιθυμούν να εμβαθύνουν στην επίγνωση, να εξελίξουν τις ήδη υπάρχουσες δεξιότητές τους και να διερευνήσουν συμπληρωματικά εφόδια για την επαγγελματική τους πρακτική.",
              "Συμβούλους ψυχικής υγείας, κοινωνικούς λειτουργούς, παιδαγωγούς, εκπαιδευτικούς, coaches, εκπαιδευτές ενηλίκων και άλλους επαγγελματίες που εργάζονται σε εκπαιδευτικά, οργανωσιακά και υποστηρικτικά πλαίσια – συμπεριλαμβανομένων της εποπτείας, του συντονισμού ομάδων, της προσωπικής ανάπτυξης και των κοινοτικών παρεμβάσεων σε διαφορετικούς πληθυσμούς.",
              "Καλλιτέχνες των παραστατικών τεχνών, ιδιαίτερα όσους ασχολούνται με αυτοσχεδιαστικές φόρμες όπως το Θέατρο Playback, που θέλουν να εμπλουτίσουν την ενσώματη παρουσία και τη δημιουργικότητά τους.",
              "Κάθε άλλον ενδιαφερόμενο, ανεξάρτητα από το αν είναι επαγγελματίας ή όχι, που επιθυμεί να γνωρίσει τις αρχές και τις πρακτικές της PSP μέσα σε ένα ασφαλές, δομημένο βιωματικό πλαίσιο, με στόχο την προσωπική ανάπτυξη."
            ]
          },
          {
            heading: "Σημείωση:",
            paragraphs: [
              "Δεν απαιτείται καμία προηγούμενη γνώση ή εμπειρία για τη συμμετοχή σε εισαγωγικά σεμινάρια ή εκπαιδευτικά εργαστήρια της PSP.",
              "Ωστόσο, η επαγγελματική εφαρμογή της PSP προϋποθέτει μια στέρεη εννοιολογική και βιωματική εξοικείωση με τις αρχές και πρακτικές της. Όσοι τη χρησιμοποιούν με οποιονδήποτε τρόπο οφείλουν να γνωρίζουν τι κάνουν με την PSP, καθώς και γιατί, πότε και πώς το κάνουν."
            ]
          }
        ]
      },
      training: {
        title: "10. Το Εκπαιδευτικό Πλαίσιο της PSP",
        progress: "10.1 – 10.2",
        passages: [
          {
            heading: "10.1. Η Εκπαίδευση στην PSP: Δομή και Προγράμματα",
            paragraphs: [
              "Η εκπαίδευση στην PSP ξεδιπλώνεται μέσα από τρεις αλληλένδετους Κύκλους – ο καθένας ολοκληρωμένος από μόνος του, ενώ ταυτόχρονα είναι μέρος ενός συνολικού πλαισίου θεωρητικής και βιωματικής μάθησης. Όλα τα προγράμματα τελούν υπό την εποπτεία της Σχολής της PSP (PSP-sc), η οποία φροντίζει για την οργάνωση και μετάδοσή τους σύμφωνα με το ευρύτερο πνεύμα της προσέγγισης."
            ],
            subgroups: [
              {
                title: "Βασικό Πρόγραμμα (BP)",
                subtitle: "Θεμελιώδης Κύκλος (περίπου 100 ώρες).",
                paragraphs: [
                  "Εισαγωγή στη θεωρία και τη βιωματική πρακτική της PSP, οργανωμένη σε τρία Επίπεδα (L1, L2, L3), καθένα από τα οποία αποτελείται από τρεις ημέρες εκπαίδευσης. Κάθε Επίπεδο στέκει επίσης ως ένας ολοκληρωμένος εκπαιδευτικός κύκλος. Η ολοκλήρωσή του απονέμει στους συμμετέχοντες τον τίτλο του PSP Practitioner – L1, L2, L3, ανάλογα με τα Επίπεδα που έχουν ολοκληρώσει."
                ]
              },
              {
                title: "Προχωρημένο Πρόγραμμα (AP)",
                subtitle: "Κύκλος Εμβάθυνσης (περίπου 50 ώρες).",
                paragraphs: [
                  "Βασίζεται στο BP, διευρύνοντας το φάσμα των εργαλείων της PSP και καλλιεργώντας περαιτέρω την ενσώματη παρουσία και τη διαδραστική σωματική δουλειά. Η ολοκλήρωσή του απονέμει στους συμμετέχοντες τον τίτλο του PSP Facilitator."
                ]
              },
              {
                title: "Πρόγραμμα Εκπαίδευσης Εκπαιδευτών (TP)",
                subtitle: "Κύκλος Ανάπτυξης Εκπαιδευτών (μεταβλητής διάρκειας).",
                paragraphs: [
                  "Προετοιμάζει τους συμμετέχοντες να διδάξουν και να μεταδώσουν την PSP μέσα από καθοδήγηση και συν-συντονισμό. Η δομή του προσαρμόζεται στο επαγγελματικό υπόβαθρο και το επιδιωκόμενο πεδίο εφαρμογής των μελλοντικών εκπαιδευτών. Η ολοκλήρωσή του απονέμει στους συμμετέχοντες τον τίτλο του PSP Trainer."
                ]
              }
            ],
            closingParagraphs: [
              "Μια θεμελιώδης αρχή της εκπαίδευσης στην PSP είναι ότι όσοι εφαρμόζουν την PSP οφείλουν να είναι σε θέση να κάνουν στην πράξη όσα καλούν τους άλλους να κάνουν. Συνεπώς, η εκπαίδευση υπερβαίνει τη θεωρητική κατανόηση και προϋποθέτει την αφομοίωση των βασικών αρχών της PSP σε επίπεδο τόσο βιώματος όσο και σωματικότητας."
            ]
          },
          {
            heading: "10.2. Τι Καλλιεργούν οι Συμμετέχοντες μέσα από την Εκπαίδευση στην PSP",
            paragraphs: [
              "Η εκπαίδευση στην PSP συνυφαίνει την επαγγελματική και την προσωπική ανάπτυξη μέσα από τις αλληλένδετες εκπαιδευτικές φάσεις των προγραμμάτων της:"
            ],
            bullets: [
              "Επίγνωση και δεξιότητες στην επαγγελματική πρακτική: Εμβάθυνση στην ενσώματη παρουσία, τη διαισθητική αντίληψη και την αξιοποίηση των εργαλείων της PSP μέσα στο επαγγελματικό πεδίο του καθενός.",
              "Προσωπική ανάπτυξη: Βαθύτερη επίγνωση της προσωπικής εμπειρίας, της αυθεντικότητας, της δημιουργικότητας και της ζωτικότητας.",
              "Καλλιέργεια της ενσώματης αλληλεπίδρασης στον συντονισμό: Ανάπτυξη της ικανότητας πρόσκλησης και στήριξης της ενσώματης αλληλεπίδρασης τόσο στην ατομική όσο και στην ομαδική δουλειά.",
              "Αυθόρμητες παρεμβάσεις: Ανάπτυξη της διαισθητικής δημιουργίας κινητικών παρεμβάσεων, ως απόκριση προς ό,τι αναδύεται ζωντανά κατά τη διάρκεια της δουλειάς.",
              "Δημιουργική αξιοποίηση ασκήσεων: κατάλληλη χρήση υπαρχόντων κινητικών μοτίβων και σύνθεση πρωτότυπων ασκήσεων μέσα από το πλαίσιο 1000+1.",
              "Συνδυασμός ατομικής και ομαδικής διεργασίας: Εξοικείωση στη δουλειά με παράλληλη ανάπτυξη ατομικών και ομαδικών διεργασιών: καθώς ένας συμμετέχων δουλεύει βιωματικά στο κέντρο της ομάδας, η εμπειρία του μπορεί να ενεργοποιήσει προσωπικές διεργασίες και στους υπόλοιπους που παρακολουθούν, ακόμα κι ενόσω παραμένουν παρατηρητές της βιωματικής δουλειάς που εκτυλίσσεται στο κέντρο.",
              "Δημιουργική προετοιμασία: Αξιοποίηση των ιδεών της PSP και της φαντασίας κατά τον σχεδιασμό εργαστηρίων, σεμιναρίων, ομαδικών συναντήσεων και άλλων επαγγελματικών δραστηριοτήτων."
            ]
          }
        ]
      },
      school: {
        title: "11. Η Σχολή της PSP (PSP-sc)",
        progress: "11.1 – 11.2",
        passages: [
          {
            heading: "11.1. Ταυτότητα και Σκοπός",
            paragraphs: [
              "Η Σχολή της PSP (PSP-sc) ιδρύθηκε για να στηρίζει τη συνεχή ανάπτυξη, τα εκπαιδευτικά προγράμματα και τη διάδοση της PSP σε διεθνές επίπεδο. Παρέχει το οργανωτικό πλαίσιο για όλους τους εκπαιδευτικούς κύκλους και τις δραστηριότητες της PSP, συμβάλλοντας στη διατήρηση της συνοχής και της συνέπειας προς τις θεμελιώδεις ιδέες της προσέγγισης, ενώ ταυτόχρονα ενθαρρύνει τη δημιουργική της εξέλιξη."
            ]
          },
          {
            heading: "11.2. Πρόσωπα και Συνεργασίες",
            paragraphs: [
              "Η Σχολή της PSP συγκεντρώνει ευρύτερα ανθρώπους και ειδικότερα επαγγελματίες με υπόβαθρο στην ψυχολογία, την ψυχοθεραπεία, τον χώρο της εκπαίδευσης και τις τέχνες, οι οποίοι συμβάλλουν στα εργαστήρια, τις εκπαιδεύσεις και τις λοιπές δραστηριότητες της PSP σε διάφορες χώρες. Η συνεργασία τους στηρίζει τη συνεχή ανάπτυξη και εφαρμογή της PSP σε ποικίλα επαγγελματικά πεδία και πολιτισμικά πλαίσια."
            ],
            subgroups: [
              {
                title: "Πέτρος Θεοδώρου",
                subtitle: "Εμπνευστής της PSP και υπεύθυνος της PSP-sc",
                paragraphs: [
                  "Έχει τη συνολική ευθύνη για την κατεύθυνση και ανάπτυξη της προσέγγισης, των εκπαιδευτικών προγραμμάτων, της εποπτείας, των δραστηριοτήτων και των συνεργασιών της."
                ]
              },
              {
                title: "Eka Kaznina",
                subtitle: "Συντονίστρια εκπαιδεύσεων της PSP",
                paragraphs: [
                  "Συντονίζει και οργανώνει τα εκπαιδευτικά προγράμματα και τις εκπαιδευτικές δραστηριότητες της PSP σε διεθνές επίπεδο, ενώ την εκπροσωπεί – όπως και την PSP-sc – στη Ρωσία. Συμμετέχει επίσης στις δραστηριότητες της PSP ως εκπαιδεύτρια και επόπτρια."
                ]
              },
              {
                title: "Anna Kostina",
                subtitle: "Σύμβουλος της PSP-sc",
                paragraphs: [
                  "Συμβάλλει στη συνεχή ανάπτυξη της PSP προσφέροντας συμβουλευτική και υποστήριξη σε οργανωτικά θέματα και ζητήματα συνεργασιών."
                ]
              },
              {
                title: "Elena Petrova",
                subtitle: "Επίτιμη συνεργάτιδα της PSP-sc · Προσκεκλημένη εκπαιδεύτρια και επόπτρια σε θέματα σωματικής δουλειάς",
                additionalHeaders: [
                  {
                    title: "Sergei Condurof",
                    subtitle: "Επίτιμος συνεργάτης της PSP-sc · Προσκεκλημένος εκπαιδευτής και επόπτης σε θέματα σωματικής δουλειάς"
                  }
                ],
                paragraphs: [
                  "Η Elena και ο Sergei προσφέρουν την επαγγελματική τους εμπειρία στη σωματικά προσανατολισμένη βιωματική δουλειά μέσα από επιλεγμένες εκπαιδευτικές και εποπτικές παρεμβάσεις στα εκπαιδευτικά προγράμματα της PSP."
                ]
              },
              {
                title: "Irina Ivanova",
                subtitle: "PSP Facilitator · Συμμετέχουσα στο Προχωρημένο Πρόγραμμα και στο Πρόγραμμα Εκπαίδευσης Εκπαιδευτών",
                paragraphs: [
                  "Η Irina συμβάλλει στις εκπαιδευτικές δραστηριότητες της PSP μέσα από την πρακτική της συμμετοχή και τον συν-συντονισμό. Έχει παρακολουθήσει δύο φορές το Βασικό Πρόγραμμα της PSP."
                ]
              },
              {
                title: "Mikhail Ruchko",
                subtitle: "Συνεργάτης οργάνωσης εκπαιδευτικών προγραμμάτων της PSP",
                paragraphs: [
                  "Ο Mikhail έχει φιλοξενήσει εκπαιδευτικά προγράμματα της PSP στη Ρωσία. Η συνεργασία του στηρίζει την πρακτική διοργάνωση και την περαιτέρω ανάπτυξη των δραστηριοτήτων της PSP."
                ]
              }
            ]
          }
        ]
      }
    },
    gallery: {
      tag: "Φωτογραφίες",
      title: "PSP — Επιλογές στιγμών",
      intro: "Στιγμιότυπα από εργαστήρια, εκπαιδευτικά προγράμματα, παρουσιάσεις, καλλιτεχνικές δράσεις και άλλα επαγγελματικά πλαίσια στα οποία εφαρμόστηκαν περισσότερο ή λιγότερο ιδέες και εργαλεία της PSP.",
      comingSoon: "Το υλικό αυτής της σελίδας θα ανέβει σύντομα."
    },
    nav: [
      { title: "Αρχική Σελίδα", action: "front" },
      { title: "1. Η φύση της PSP", action: "category", categoryId: "nature", note: "1.1–1.6" },
      { title: "2. Τι σημαίνουν τα αρχικά PSP", action: "category", categoryId: "letters", note: "P · S · P" },
      { title: "3. Εννοιολογικά και θεωρητικά θεμέλια", action: "category", categoryId: "foundations", note: "3.1–3.4" },
      { title: "4. Θεωρητικές πηγές: βιβλία και κείμενα της PSP", action: "category", categoryId: "resources", note: "Βιβλία · Τεύχη" },
      { title: "5. Η ενσώματη αλληλεπίδραση και το σώμα στην PSP", action: "category", categoryId: "embodiment", note: "5.1–5.4" },
      { title: "6. Τα Κινητικά Διαδραστικά Μοτίβα («Ασκήσεις») της PSP", action: "category", categoryId: "patterns", note: "6.1–6.4" },
      { title: "7. Ξεχωριστές Δυνατότητες στην Πρακτική της PSP", action: "category", categoryId: "possibilities", note: "7.1–7.3" },
      { title: "8. Η Ξεχωριστή Βιωματική Μεθοδολογία της PSP", action: "category", categoryId: "methodology", note: "8.1–8.2" },
      { title: "9. Πεδία Εφαρμογών της PSP: Σε Ποιους Απευθύνεται", action: "category", categoryId: "applications", note: "Πεδία · Αποδέκτες" },
      { title: "10. Το Εκπαιδευτικό Πλαίσιο της PSP", action: "category", categoryId: "training", note: "10.1–10.2" },
      { title: "11. Η Σχολή της PSP (PSP-sc)", action: "category", categoryId: "school", note: "11.1–11.2" },
      { title: "PSP — Επιλογές στιγμών", action: "gallery", note: "Φωτογραφίες", separated: true }
    ]
  },
  ru: {
    menuLabel: "меню",
    backFront: "← Главная страница",
    backMenu: "← Меню",
    sectionLabel: "Раздел",
    prevCategory: "Предыдущий",
    nextCategory: "Следующий",
    contactLabel: "контакт",
    libraryLabel: "extras",
    libraryTitle: "Extras",
    libraryComingSoon: "Скоро",
    extrasTextsTab: "Тексты",
    extrasVideosTab: "Видео",
    extrasPdfsButton: "pdfs",
    extrasVideosButton: "videos",
    extrasPdfsTitle: "Extras · PDFs",
    extrasVideosTitle: "Extras · Videos",
    backToExtras: "Назад к Extras",
    openPdfExternal: "Открыть / Скачать PDF",
    privacyLabel: "конфиденциальность",
    lines: [
      "Подход к проживанию опыта — действовать,",
      "взаимодействовать и становиться через движение,",
      "телесное присутствие и импровизацию."
    ],
    programmes: "Предстоящие программы и мероприятия",
    programmesTitle: "Предстоящие программы и мероприятия",
    programmesBody: "Новые практические семинары, обучающие циклы и открытые встречи по методу Process–Stage–Praxis будут публиковаться здесь.",
    drawerContact: "Контакт",
    toggleProgrammes: "Показать/скрыть блок программ",
    toggleToolbar: "Панель экрана и масштаба",
    arrangeExtras: "Порядок материалов Extras",
    contactHeading: "Связаться с PSP",
    contactText: "По вопросам семинаров, обучающих программ, индивидуальной работы или международного сотрудничества:",
    copyLabel: "Копировать",
    copiedLabel: "Скопировано",
    privacyTitle: "Конфиденциальность и защита данных",
    privacyBody: "PSP уважает вашу конфиденциальность. Этот сайт не использует навязчивые отслеживающие файлы cookie и не передаёт персональные данные третьим лицам. Встроенные внешние видео загружаются в режиме повышенной конфиденциальности только после того, как вы сами нажмёте «воспроизвести».",
    categories: {
      nature: {
        title: "1. Природа PSP",
        progress: "1.1 – 1.6",
        passages: [
          {
            heading: "1.1. Что такое PSP",
            paragraphs: [
              "PSP (Process–Stage–Praxis) — развивающийся подход к телесному присутствию, взаимодействию и творческой импровизации, который Петрос Теодору разрабатывает с 2010 года. Опираясь на практику непосредственного переживания и феноменологическое понимание человеческого опыта, PSP предлагает гибкую основу для углубления осознавания — способности на разных уровнях чувствовать и воспринимать то, что происходит по мере развёртывания опыта."
            ]
          },
          {
            heading: "1.2. От телесного осознавания к осознаванию отношений",
            paragraphs: [
              "Через движение, импровизацию и телесное взаимодействие PSP способствует развитию телесного осознавания в более глубокое осознавание отношений — присутствию не только к тому, что происходит внутри нас, но и к тому, как мы участвуем в ситуациях, в которых находимся."
            ]
          },
          {
            heading: "1.3. PSP как дополнительный инструмент — и чем PSP не является",
            paragraphs: [
              "PSP не заменяет профессиональную подготовку или уже имеющийся у специалиста набор навыков и ресурсов. Напротив, он предлагает дополнительную гибкую основу для поддержки и углубления работы с процессом (то есть с непрерывным развёртыванием проживаемого опыта) как в индивидуальном, так и в групповом формате. В этом качестве PSP используется в самых разных областях как дополнительный инструмент и вспомогательный профессиональный навык.",
              "PSP не является самостоятельной терапевтической или художественной системой, а также не представляет собой разновидность драматерапии, танцевальной или арт-терапии, Playback-театра или театрального обучения. Вместо этого PSP открывает дополнительные возможности для углубления и уточнения телесного осознавания и осознавания опыта в целом — того, как происходящее складывается в нашем переживании и взаимодействии с другими."
            ]
          },
          {
            heading: "1.4. Взаимосвязывающая природа PSP",
            paragraphs: [
              "PSP объединяет телесное присутствие, импровизацию, творческое воображение и взаимодействие в рамках открытой, экзистенциально ориентированной практики переживания. Особенность PSP заключается не в самих этих элементах, а в способах их взаимосвязи, создающих условия для возникновения новых возможностей осознавания, выражения и опыта отношений."
            ]
          },
          {
            heading: "1.5. PSP и телесно-ориентированные подходы: особенности направленности",
            paragraphs: [
              "PSP разделяет с многими телесно-ориентированными и основанными на непосредственном переживании подходами интерес к телесному осознаванию, движению и отношениям между людьми. Однако особенность его направленности состоит не столько в исследовании движения как такового или наблюдении за собственными телесными ощущениями изнутри, сколько в присутствии человека телесно в конкретной ситуации — в том, как он чувствует, действует и взаимодействует в непрерывно разворачивающемся процессе переживания.",
              "Благодаря своей гибкой практической основе PSP связывает воедино движение, позу, воображение, телесное осознавание и взаимодействие, целенаправленно создавая условия, в которых могут возникать новые возможности переживания."
            ]
          },
          {
            heading: "1.6. PSP и развивающие и реляционные подходы к телесному движению",
            paragraphs: [
              "Общий интерес к телесному осознаванию, кинестетическим процессам и отношениям между людьми сближает PSP с этими подходами. Отличительная особенность PSP заключается не в самих этих элементах, а в том, как именно он организует и объединяет их в своей методологии работы с переживанием. Тем самым PSP открывает дополнительные возможности для телесной и опытно-ориентированной работы, которые дополняют и обогащают существующие подходы и профессиональные навыки, не заменяя их."
            ]
          }
        ]
      },
      letters: {
        title: "2. Что означают буквы PSP",
        progress: "Process · Stage · Praxis",
        passages: [
          {
            heading: "Process (P) — Процесс",
            paragraphs: [
              "Process (P) — Процесс означает непрерывное развёртывание опыта — постоянное движение, изменение и реорганизацию. Каждый возникающий момент вырастает из предыдущего, но при этом привносит нечто новое. В этом смысле само переживание по своей природе импровизационно: оно разворачивается без заранее заданного сценария, рождаясь из того, что происходило непосредственно перед этим."
            ]
          },
          {
            heading: "Stage (S) — Поле взаимодействия",
            paragraphs: [
              "Stage (S) — Поле взаимодействия означает динамически совместно создаваемое интерсубъективное поле, в котором мы встречаемся с другими людьми, действуем и участвуем в происходящем. Речь идёт не просто о физическом пространстве или окружающей обстановке, и тем более не о театральной сцене."
            ]
          },
          {
            heading: "Praxis (P) — Практическое действие",
            paragraphs: [
              "Praxis (P) — Практическое действие означает наше активное, телесно воплощённое и отзывчивое участие в этом поле через спонтанное действие и импровизационное взаимодействие. Praxis можно также понимать как динамический мост между Process и Stage, благодаря которому переживание обретает форму в действии и взаимодействии.",
              "В PSP понятие Praxis выражает также живое единство теоретического понимания и практической методологии.",
              "Этот термин отсылает к аристотелевскому понятию praxis, подчёркивая действие как неотъемлемое измерение человеческого существования и нашего участия в формировании проживаемой реальности."
            ]
          },
          {
            heading: "Три взаимосвязанные линии — единый разворачивающийся опыт",
            paragraphs: [
              "Process, Stage и Praxis — не три независимых компонента и не последовательные этапы, а три неразделимые, взаимосвязанные перспективы рассмотрения одного и того же разворачивающегося опыта."
            ]
          }
        ]
      },
      foundations: {
        title: "3. Концептуальные и теоретические основания",
        progress: "3.1 – 3.4",
        passages: [
          {
            heading: "3.1. Философская и теоретическая направленность PSP",
            paragraphs: [
              "PSP опирается на экзистенциальные, феноменологические, реляционные и гуманистические представления, уделяя особое внимание Новой феноменологии и первичности непосредственного телесно проживаемого опыта.",
              "Теоретические основания PSP, подробно представленные в Книге A «Размышления о чуде человеческого переживания», включают:"
            ],
            bullets: [
              "многоуровневую модель осознавания и сознания,",
              "взаимодействие сознательных и неосознаваемых процессов,",
              "микроструктуру переживания — то, как опыт возникает, разворачивается и непрерывно реорганизуется."
            ]
          },
          {
            heading: "3.2. Влияния и источники вдохновения PSP",
            paragraphs: [
              "PSP также обращается к современной нейронауке, включая исследования телесно воплощённых процессов и систем зеркального отражения действий, а также к отдельным фундаментальным идеям современной физики, касающимся взаимодействия, самоорганизации и динамической природы реальности. Другими источниками влияния стали философские основания гештальт-терапии и импровизационные практики, включая Playback-театр. При этом PSP не является ни ответвлением гештальт-терапии, ни формой театрального или художественного обучения."
            ]
          },
          {
            heading: "3.3. Интегративный характер PSP",
            paragraphs: [
              "PSP избирательно объединяет влияния из разных областей, формируя собственное понимание телесно проживаемого опыта, осознавания и взаимодействия. Его оригинальность заключается не обязательно в отдельных теоретических идеях, на которые он опирается, а в том, как они соединяются в особую методологию работы с переживанием. Это соответствует пониманию PSP как дополнительного ресурса, а не самостоятельной системы психотерапии."
            ]
          },
          {
            heading: "3.4. Оригинальная структура работы с переживанием в PSP",
            paragraphs: [
              "Следующие понятия и практическая модель были разработаны специально для PSP и составляют основу его методологии работы с переживанием:"
            ],
            subgroups: [
              {
                title: "(a) Три формы организации переживания — способы, которыми наш непрерывно разворачивающийся опыт обретает форму:",
                bullets: [
                  "Personal Film (Личный фильм) — символическая форма мысленных образов, через которую проживаемый опыт разворачивается как своего рода внутренний фильм.",
                  "Somatic Intention (Соматическое намерение) — телесный импульс или устремлённость к действию, возникающие ещё до самого действия.",
                  "Body Image (Образ тела) — образ или представление о собственном теле, каким мы переживаем его изнутри."
                ]
              },
              {
                title: "(b) Принцип, основанный на действии:",
                paragraphs: [
                  "The Kinetic Motif (Кинетический мотив) — минимальная единица телесно воплощённого действия (движения или звука), которую можно повторять и варьировать."
                ]
              },
              {
                title: "(c) Гибкая композиционная модель:",
                paragraphs: [
                  "1000+1 упражнение для импровизированного телесного взаимодействия — открытая модель создания и адаптации упражнений, ориентированных на переживание, вместо следования фиксированным техникам."
                ]
              }
            ],
            closingParagraphs: [
              "Эти оригинальные понятия и их взаимосвязи подробно раскрываются в Книге C «Пути к пониманию динамики проживаемого опыта»."
            ]
          }
        ]
      },
      resources: {
        title: "4. Теоретические ресурсы и письменные материалы PSP",
        progress: "Книги · Брошюры",
        passages: [
          {
            paragraphs: [
              "Теоретическая и практическая основа PSP представлена в трёх книгах и четырёх сопровождающих их брошюрах, образующих целостный корпус письменных материалов.",
              "Книги A и C при этом являются самостоятельными исследованиями, адресованными также читателям за пределами системы обучения PSP."
            ]
          },
          {
            heading: "1. Три книги:",
            subgroups: [
              {
                title: "Книга A — Размышления о чуде человеческого переживания",
                subtitle: "представляет философские основания PSP.",
                paragraphs: [
                  "Эта книга является самостоятельным оригинальным исследованием, посвящённым опыту, телесному существованию и осознаванию. Она адресована читателям, интересующимся микро- и макроструктурой того, как складывается и разворачивается человеческий опыт.",
                  "В то же время она служит основным теоретическим источником для подхода PSP и его обучающих программ.",
                  "Однако это не руководство по применению PSP: книга предлагает более широкую концептуальную основу, необходимую для понимания лежащего в его основе мышления."
                ]
              },
              {
                title: "Книга B — Кинетические интерактивные паттерны PSP",
                subtitle: "содержит избранную коллекцию упражнений (или экспериментов) PSP.",
                paragraphs: [
                  "В неё входит основной корпус из пятидесяти отобранных упражнений PSP. Несмотря на свой пока сравнительно небольшой объём, издание называется «книгой» именно потому, что остаётся открытым для дальнейшего пополнения: практикующие специалисты могут добавлять в него собственные разработки."
                ]
              },
              {
                title: "Книга C — Пути к пониманию динамики проживаемого опыта",
                subtitle: "раскрывает оригинальную структуру работы с переживанием в PSP.",
                paragraphs: [
                  "Эта книга также представляет собой самостоятельное оригинальное исследование, адресованное читателям, интересующимся динамикой проживаемого опыта, телесным существованием и осознаванием. Одновременно в ней подробно представлены и разработаны оригинальные понятия, созданные в рамках PSP (см. 3.4)."
                ]
              }
            ]
          },
          {
            heading: "2. Четыре сопровождающие брошюры:",
            bullets: [
              "Брошюра I знакомит с природой, направленностью и целями PSP.",
              "Брошюра II представляет теоретические принципы, лежащие в основе практики упражнений и экспериментов PSP.",
              "Брошюра III содержит практические рекомендации и ориентиры для рефлексии.",
              "Брошюра IV описывает структуру полной системы обучения PSP."
            ]
          }
        ]
      },
      embodiment: {
        title: "5. Телесное взаимодействие и тело в PSP",
        progress: "5.1 – 5.4",
        passages: [
          {
            heading: "5.1. Тело как проживаемый опыт",
            paragraphs: [
              "В PSP тело рассматривается не просто как физический объект, который можно исследовать изолированно, а как сама основа нашего присутствия в мире, нашего участия в происходящем и наших встреч с другими людьми. Однако этот акцент на теле не должен заслонять целостную перспективу PSP: телесные, сенсорные, аффективные и когнитивные процессы представляют собой неразделимые измерения нашего непрерывно разворачивающегося опыта."
            ]
          },
          {
            heading: "5.2. Телесное присутствие в поле отношений",
            paragraphs: [
              "В PSP телесное присутствие связано прежде всего не с наблюдением за собственными телесными ощущениями изнутри, а с нашим присутствием в конкретной ситуации — с тем, как мы чувствуем, действуем, откликаемся и взаимодействуем в общем, динамически возникающем поле. Благодаря такому участию телесное осознавание может расширяться до осознавания отношений. Тело здесь не является самоцелью: оно становится путём вовне, к более полному участию в жизни мира и во встречах с другими людьми (см. 1.5)."
            ]
          },
          {
            heading: "5.3. Имплицитная коммуникация, сонастройка и контакт",
            paragraphs: [
              "Жесты, позы, движения, ритмы и едва заметные телесные проявления участвуют в непрерывном формировании микроструктуры проживаемого опыта, часто за пределами сознания. Эти имплицитные, неосознаваемые и интуитивные измерения занимают центральное место в практике PSP: телесное взаимодействие позволяет соприкасаться с тем, что только возникает, ещё до того, как это будет явно осознано или выражено словами. Они участвуют в сонастройке между людьми, интерсубъективном переживании и развёртывании процесса контакта — приближении, встрече, различении и отходе."
            ]
          },
          {
            heading: "5.4. Движение, импровизация и осознавание",
            paragraphs: [
              "Через импровизированное движение и телесное взаимодействие PSP приглашает выходить за пределы привычных способов действия и выражения. При этом могут возникать новые возможности чувствовать, вступать в отношения и откликаться на происходящее, обогащая наше осознавание и участие в непрерывно разворачивающемся настоящем."
            ]
          }
        ]
      },
      patterns: {
        title: "6. Кинетические интерактивные паттерны PSP («упражнения»)",
        progress: "6.1 – 6.4",
        passages: [
          {
            heading: "6.1. Об «упражнениях» (или «экспериментах») в PSP",
            paragraphs: [
              "Упражнения PSP — это структурированные интерактивные паттерны, основанные на движении и предназначенные для активизации процессов переживания и углубления осознавания. В PSP термин упражнение сознательно предпочитается термину эксперимент. Хотя развёртывание каждого кинетического паттерна остаётся открытым и непредсказуемым — как в эксперименте, — в него вступают не случайным образом, а с определённым намерением, структурой и направленностью, как в упражнении. При этом цель заключается не в достижении заранее заданного результата, а в создании условий, в которых осознавание может возникать и разворачиваться."
            ]
          },
          {
            heading: "6.2. Модель 1000+1: открытое поле возможностей",
            paragraphs: [
              "«1000+1 упражнение для импровизированного телесного взаимодействия» — не фиксированный набор готовых техник, а открытая, порождающая новые возможности композиционная модель. Благодаря творческому воображению практически что угодно может послужить источником вдохновения для создания нового кинетического интерактивного паттерна. Упражнения могут постоянно возникать, создаваться, преобразовываться и адаптироваться в соответствии с конкретной ситуацией и намерением."
            ]
          },
          {
            heading: "6.3. Гибкость применения в различных контекстах",
            paragraphs: [
              "Одно и то же упражнение PSP может служить самым разным целям в психотерапии, образовании, организационной работе или искусстве, а также адаптироваться для индивидуальной и групповой практики. Вместо применения заранее определённых процедур специалисты, освоившие PSP через собственный опыт, могут создавать свои кинетические интерактивные паттерны в зависимости от участников, контекста и поставленных задач."
            ]
          },
          {
            heading: "6.4. За пределами упражнений: более широкая перспектива PSP",
            paragraphs: [
              "PSP — не руководство по выполнению упражнений, и его применение не всегда требует использования какого-либо конкретного упражнения. Принципы PSP и его направленность на непосредственное переживание могут также обогащать осознавание специалиста, его способность откликаться на происходящее и способы вмешательства в рамках уже существующей профессиональной практики. В этом смысле PSP открывает дополнительные возможности для работы с процессом и осознаванием, не становясь при этом отдельной терапевтической, образовательной или художественной системой."
            ]
          }
        ]
      },
      possibilities: {
        title: "7. Особые возможности практики PSP",
        lead: "Какие возможности открывает своеобразие практики PSP?",
        progress: "7.1 – 7.3",
        passages: [
          {
            heading: "7.1. Взаимосвязь индивидуальных и групповых процессов",
            paragraphs: [
              "Одна из значимых возможностей PSP в групповой работе — одновременное развёртывание индивидуальных и общегрупповых процессов переживания. Взаимодействие одного или двух участников может пробуждать значимые личные переживания у других членов группы, позволяя индивидуальной работе находить отклик во всём групповом поле."
            ]
          },
          {
            heading: "7.2. Контакт, близость в переживании и работа за пределами слов",
            paragraphs: [
              "Через телесное взаимодействие PSP может способствовать относительно быстрому возникновению контакта, доверия и близости в переживании, при неизменном уважении индивидуальных границ. PSP также открывает возможности для содержательной работы с переживанием без необходимости заранее формулировать словами то, что предстоит исследовать. Участники могут входить в разворачивающийся процесс через движение, взаимодействие и интуитивную отзывчивость, позволяя переживаниям обретать форму ещё до того, как они будут выражены словами."
            ]
          },
          {
            heading: "7.3. Развитие осознавания и новых профессиональных навыков",
            paragraphs: [
              "В практическом пространстве PSP участники обучения развивают способность к телесному присутствию, осознаванию отношений, интуитивной сонастройке и импровизационной отзывчивости. Они также учатся творчески и интуитивно откликаться непосредственно в момент возникновения новых ситуаций в индивидуальной и групповой работе. PSP обогащает уже имеющиеся профессиональные инструменты и компетенции дополнительными возможностями, не заменяя их."
            ]
          }
        ]
      },
      methodology: {
        title: "8. Особая методология работы с переживанием в PSP",
        lead: "Как PSP создаёт условия для возникновения новых возможностей переживания?",
        progress: "8.1 – 8.2",
        passages: [
          {
            heading: "8.1. Организация взаимодействия в PSP",
            paragraphs: [
              "PSP объединяет движение, позу, творческое воображение, телесное осознавание и взаимодействие посредством собственных оригинальных понятий и гибкой практической структуры. Его особый вклад заключается не столько в самих используемых элементах, сколько в том, как они организуются и соединяются между собой в разворачивающемся процессе переживания. Вместо того чтобы сосредоточиваться преимущественно на исследовании движения как такового, PSP использует телесное взаимодействие как путь к более широкому пониманию динамики проживаемого опыта."
            ]
          },
          {
            heading: "8.2. Структура, открытость и способность порождать новое",
            paragraphs: [
              "Методологию PSP характеризуют три взаимосвязанных качества: структура задаёт намерение и направленность, не предписывая результата; открытость позволяет опыту непредсказуемо разворачиваться через спонтанное взаимодействие; а способность порождать новое означает возможность PSP создавать условия, в которых благодаря самому взаимодействию могут возникать новые переживания и возможности. Вместе эти качества поддерживают непрерывно развивающуюся практику, а не фиксированный набор техник."
            ]
          }
        ]
      },
      applications: {
        title: "9. Области применения PSP и кому он адресован",
        progress: "Области · Аудитория",
        passages: [
          {
            paragraphs: [
              "PSP используется как дополнительный инструмент и вспомогательный профессиональный навык в самых разных областях, включая психотерапию и психологию, консультирование и личностное развитие, образование на всех уровнях, коучинг и организационную работу, искусство, а также социальную и общественную деятельность.",
              "В этих областях, а также за пределами профессионального применения, PSP адресован широкому кругу людей с различным опытом, интересами и целями, в том числе:"
            ],
            bullets: [
              "Специалистам, студентам и другим людям, заинтересованным в исследовании телесно проживаемого опыта, осознавания и взаимодействия.",
              "Психотерапевтам, психологам и студентам смежных специальностей, которые хотят углубить своё осознавание, развить уже имеющиеся навыки и освоить дополнительные ресурсы для профессиональной практики.",
              "Консультантам, социальным работникам, педагогам, преподавателям, коучам, тренерам и другим специалистам помогающих профессий, работающим в образовательной, организационной и поддерживающей среде, в том числе в области супервизии, ведения групп, личностного развития, реабилитации и социальной работы с различными группами населения.",
              "Представителям исполнительских искусств, особенно работающим с импровизационными формами, такими как Playback-театр, которые стремятся обогатить своё телесное присутствие и творческую отзывчивость.",
              "Всем другим заинтересованным людям, независимо от их профессии, желающим познакомиться с принципами и практиками PSP в безопасной и структурированной среде для личностного развития."
            ]
          },
          {
            heading: "При этом важно провести одно различие:",
            paragraphs: [
              "Для участия во вводных группах или семинарах PSP не требуется предварительных знаний или опыта.",
              "Однако профессиональное применение PSP требует основательного концептуального понимания и непосредственного освоения его принципов и практик через собственный опыт. Специалист должен ясно понимать, что именно он делает с помощью PSP, а также почему, когда и каким образом он это делает."
            ]
          }
        ]
      },
      training: {
        title: "10. Обучение PSP",
        progress: "10.1 – 10.2",
        passages: [
          {
            heading: "10.1. Обучение PSP: структура и программы",
            paragraphs: [
              "Обучение PSP проходит в рамках трёх взаимосвязанных циклов, каждый из которых является самостоятельным и в то же время включён в спираль постепенного углубления теоретического понимания и непосредственного опыта. Все программы осуществляются под руководством Школы PSP (PSP-sc), которая обеспечивает их соответствие основополагающим принципам PSP, одновременно поддерживая их творческое развитие."
            ],
            subgroups: [
              {
                title: "Базовая программа (BP)",
                subtitle: "Основополагающий цикл (около 100 часов).",
                paragraphs: [
                  "Знакомит с теорией PSP и практикой непосредственного переживания. Программа состоит из трёх уровней (L1, L2, L3), каждый из которых включает три учебных дня. При этом каждый уровень представляет собой самостоятельный цикл обучения. По завершении соответствующих уровней участники получают обозначение PSP Practitioner с указанием пройденного уровня — L1, L2 или L3."
                ]
              },
              {
                title: "Продвинутая программа (AP)",
                subtitle: "Цикл углубления (около 50 часов).",
                paragraphs: [
                  "Продолжает базовую программу, расширяя набор инструментов PSP и совершенствуя телесное присутствие и навыки интерактивной телесной работы. По завершении программы участники получают обозначение PSP Facilitator."
                ]
              },
              {
                title: "Программа подготовки тренеров (TP)",
                subtitle: "Цикл развития тренерских навыков (продолжительность варьируется).",
                paragraphs: [
                  "Готовит участников к преподаванию и передаче PSP через обучение, сопровождение и совместное ведение занятий. Структура программы адаптируется к профессиональной подготовке будущих тренеров и областям, в которых они предполагают применять PSP. По завершении программы участники получают обозначение PSP Trainer."
                ]
              }
            ],
            closingParagraphs: [
              "Основополагающий принцип обучения PSP заключается в том, что практикующий специалист должен сам уметь делать то, что он предлагает делать другим. Поэтому обучение выходит за пределы теоретического понимания и требует телесно прожитого освоения основных принципов PSP."
            ]
          },
          {
            heading: "10.2. Что развивают участники в процессе обучения PSP",
            paragraphs: [
              "Обучение PSP объединяет профессиональное и личностное развитие через ряд взаимосвязанных результатов:"
            ],
            bullets: [
              "Профессиональное осознавание и навыки: Совершенствование телесного присутствия, интуитивного восприятия и умения использовать инструменты PSP в своей профессиональной области.",
              "Личностное развитие: Углубление осознавания собственного переживания, аутентичности, творческих способностей и жизненной энергии.",
              "Фасилитация телесного взаимодействия: Развитие способности приглашать других к телесному взаимодействию и поддерживать его в индивидуальной и групповой работе.",
              "Спонтанные интервенции: Освоение способности интуитивно создавать интервенции, основанные на движении, откликаясь на то, что возникает непосредственно в процессе работы.",
              "Творческое использование упражнений: Исследование существующих кинетических паттернов и создание собственных упражнений на основе модели 1000+1.",
              "Индивидуальные и групповые процессы: Освоение работы с одновременным развёртыванием индивидуальных и групповых процессов: когда один участник непосредственно работает со своим переживанием, его работа может пробуждать личные процессы у других членов группы, даже если они остаются наблюдателями центральной работы.",
              "Творческая подготовка: Использование принципов PSP и воображения при планировании мастер-классов, семинаров, групповых встреч и других профессиональных мероприятий."
            ]
          }
        ]
      },
      school: {
        title: "11. Международная школа PSP (PSP-sc)",
        progress: "11.1 – 11.2",
        passages: [
          {
            heading: "11.1. Назначение и задачи",
            paragraphs: [
              "Международная школа PSP (PSP-sc) была создана для поддержки дальнейшего развития, преподавания и распространения PSP. Она обеспечивает организационную основу обучающих программ и других мероприятий PSP, помогая сохранять их целостность и соответствие основополагающим принципам PSP и одновременно способствуя их творческому развитию."
            ]
          },
          {
            heading: "11.2. Люди и сотрудничество",
            paragraphs: [
              "Международная школа PSP объединяет специалистов с опытом работы в психологии, психотерапии, образовании и искусстве, которые участвуют в проведении обучающих программ, семинаров и других мероприятий PSP в разных странах. Их сотрудничество способствует дальнейшему развитию и применению PSP в различных профессиональных областях и культурных контекстах."
            ],
            subgroups: [
              {
                title: "Петрос Теодору",
                subtitle: "Основатель PSP и директор PSP-sc",
                paragraphs: [
                  "Осуществляет общее руководство PSP и отвечает за его развитие, обучающие программы, мероприятия и сотрудничество с коллегами."
                ]
              },
              {
                title: "Эка Казнина",
                subtitle: "Координатор обучающих программ PSP",
                paragraphs: [
                  "Координирует и организует обучающие программы PSP и образовательные мероприятия на международном уровне, а также представляет PSP и PSP-sc в России. Кроме того, участвует в обучении и других мероприятиях PSP в качестве тренера и супервизора."
                ]
              },
              {
                title: "Анна Костина",
                subtitle: "Советник PSP-sc",
                paragraphs: [
                  "Участвует в дальнейшем развитии PSP, оказывая консультационную, организационную и консультативную поддержку по вопросам сотрудничества."
                ]
              },
              {
                title: "Елена Петрова",
                subtitle: "Почётный участник PSP-sc · Приглашённый тренер и супервизор по телесно-ориентированной работе",
                additionalHeaders: [
                  {
                    title: "Сергей Кондуров",
                    subtitle: "Почётный участник PSP-sc · Приглашённый тренер и супервизор по телесно-ориентированной работе"
                  }
                ],
                paragraphs: [
                  "Елена Петрова и Сергей Кондуров привносят свой профессиональный опыт телесно-ориентированной работы, участвуя в отдельных обучающих и супервизорских мероприятиях в рамках программ PSP."
                ]
              },
              {
                title: "Ирина Иванова",
                subtitle: "PSP Facilitator · Продвинутая программа и программа подготовки тренеров",
                paragraphs: [
                  "Ирина участвует в обучающих мероприятиях PSP, внося практический вклад и выступая в качестве соведущей. Она дважды прошла Базовую программу PSP, а также участвует в Продвинутой программе и программе подготовки тренеров."
                ]
              },
              {
                title: "Михаил Ручко",
                subtitle: "Организационный сотрудник по обучающим программам PSP",
                paragraphs: [
                  "Михаил участвовал в организации обучающих программ PSP в России и предоставлял площадку для их проведения. Его сотрудничество способствует практической организации мероприятий PSP и их дальнейшему развитию."
                ]
              }
            ]
          }
        ]
      }
    },
    gallery: {
      tag: "Фотографии",
      title: "PSP — Избранные моменты",
      intro: "Фотографические зарисовки с мастер-классов, обучающих программ, лекций, художественных мероприятий и других профессиональных ситуаций, в которых применялись принципы и инструменты PSP.",
      comingSoon: "Материалы галереи скоро появятся."
    },
    nav: [
      { title: "Главная страница", action: "front" },
      { title: "1. Природа PSP", action: "category", categoryId: "nature", note: "1.1–1.6" },
      { title: "2. Что означают буквы PSP", action: "category", categoryId: "letters", note: "P · S · P" },
      { title: "3. Концептуальные и теоретические основания", action: "category", categoryId: "foundations", note: "3.1–3.4" },
      { title: "4. Теоретические ресурсы и письменные материалы PSP", action: "category", categoryId: "resources", note: "Книги · Брошюры" },
      { title: "5. Телесное взаимодействие и тело в PSP", action: "category", categoryId: "embodiment", note: "5.1–5.4" },
      { title: "6. Кинетические интерактивные паттерны PSP («упражнения»)", action: "category", categoryId: "patterns", note: "6.1–6.4" },
      { title: "7. Особые возможности практики PSP", action: "category", categoryId: "possibilities", note: "7.1–7.3" },
      { title: "8. Особая методология работы с переживанием в PSP", action: "category", categoryId: "methodology", note: "8.1–8.2" },
      { title: "9. Области применения PSP и кому он адресован", action: "category", categoryId: "applications", note: "Области · Аудитория" },
      { title: "10. Обучение PSP", action: "category", categoryId: "training", note: "10.1–10.2" },
      { title: "11. Международная школа PSP (PSP-sc)", action: "category", categoryId: "school", note: "11.1–11.2" },
      { title: "PSP — Избранные моменты", action: "gallery", note: "Фотографии", separated: true }
    ]
  }
};
