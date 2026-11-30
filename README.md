# VocabEz

Master all **810 GregMAT GRE Words** across 27 Sets in **30 Days** through Duolingo-style gamification, cognitive spaced repetition, and tactical GRE strategy drills.

**Live Application:** [https://vocabez.vercel.app](https://vocabez.vercel.app)

Test the live application directly in your browser at [vocabez.vercel.app](https://vocabez.vercel.app) to explore the 27-set learning roadmap, strategy practice hub, and audio pronunciation without local setup.

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_%26_Postgres-3ECF8E?logo=supabase)](https://supabase.com/)
[![Vercel](https://img.shields.io/badge/Deploy-vocabez.vercel.app-black?logo=vercel)](https://vocabez.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## Live Demo

Experience the platform live on Vercel:
- **Production URL:** [https://vocabez.vercel.app](https://vocabez.vercel.app)
- **Guest Access:** Immediate play without login (persists locally).
- **Cloud Sync:** Optional Supabase sign-up to sync streaks, hearts, and mastery across devices.

---

## Overview

Conquering 810 high-frequency GRE words in one month is difficult with static flashcards. **VocabEz** bridges pedagogical memory science and gamified engagement:

1. **Duolingo-Inspired Learning Path:** Progressive stepping-stone roadmap spanning 27 Sets (30 words per set) with tactile 3D buttons, dynamic combo counters, level progression, XP, streaks, and a 5-heart mechanic.
2. **GregMAT Math & Polarity Strategy:** Classify words into **Positive (+)**, **Negative (-)**, or **Neutral (0)** charges to crack GRE Text Completion questions algebraically.
3. **Practice Anything Anytime Strategy Hub:** Train specialized GRE exam skills on demand without being restricted to linear sets.
4. **Weak Words Hospital:** Automatic triage clinic where incorrectly answered words are quarantined for targeted rehabilitation with zero heart penalty.
5. **Guest-First & Cloud-Synced:** Start practicing immediately without signing up (persisted in browser storage with data-loss warnings), and seamlessly sync all progress to Supabase Cloud once an account is created.

---

## Methodology

The design and development of VocabEz followed a five-stage engineering and cognitive science pipeline:

```
+---------------------------------------------------------------------------------------+
|                                  METHODOLOGY PIPELINE                                 |
+---------------------------------------------------------------------------------------+
|  1. DATA INGESTION & NORMALIZATION                                                    |
|     - Raw 810 GregMAT Vocabulary Dataset (27 Sets x 30 Words)                          |
|     - OCR Error Cleansing & Structural Validation                                     |
|     - Connotation Classification (+ / - / 0) & Synonym Twin Mapping                   |
|                                         |                                             |
|                                         v                                             |
|  2. COGNITIVE STRATEGY & QUESTION GENERATION                                          |
|     - SM-2-30 Spaced Repetition Scheduling (Capped to 30-Day Exam Horizon)            |
|     - Dynamic Question Synthesizer (Sentence Equivalence, Polarity, Context Cloze)    |
|     - Morphological Root Association (-loqu-, -path-, -bell-, -plac-)                 |
|                                         |                                             |
|                                         v                                             |
|  3. GAMIFICATION & HABIT MECHANICS                                                    |
|     - Duolingo-Style 3D Tactile Interactive Stepping-Stone Roadmap                    |
|     - 5-Heart Health Economy & Streak Multipliers                                     |
|     - Automatic Weak Words Hospital Triage for High-Yield Remediation                 |
|                                         |                                             |
|                                         v                                             |
|  4. RESILIENT STATE & HYBRID STORAGE                                                  |
|     - Zero-Friction Guest Mode with LocalStorage Engine & Loss Warning Guards         |
|     - Seamless Database Migration to Supabase Auth & PostgreSQL on Registration       |
|     - Row-Level Security (RLS) for Secure Cross-Device Continuity                     |
|                                         |                                             |
|                                         v                                             |
|  5. DEPLOYMENT & EDGE OPTIMIZATION                                                    |
|     - Next.js 16 App Router + React 19 SSR Architecture                               |
|     - Mobile-First Touch Targets (>= 46px) with Glassmorphism Navigation              |
|     - Production Build Deployed to Vercel Global Edge CDN (vocabez.vercel.app)        |
+---------------------------------------------------------------------------------------+
```

### Architectural Flowchart

```mermaid
flowchart TD
    subgraph DataEngineering["1. Data Engineering & Normalization"]
        A["810 GregMAT Raw Words\n(27 Sets x 30 Words)"] --> B["OCR Cleansing & Normalization"]
        B --> C["Semantic Tagging:\n(+ / - / 0) Connotations & Synonym Pairs"]
        C --> D["enrichedVocab.json\nClean Word Bank"]
    end

    subgraph StrategyEngine["2. Cognitive Strategy Engine"]
        D --> E["SM-2-30 Spaced Repetition Queue"]
        D --> F["GRE Math Strategy Engine:\nConnotation Algebra & Twins"]
        D --> G["Dynamic Question Synthesizer:\nEquivalence, Cloze, Blitz"]
    end

    subgraph Gamification["3. Gamification & Retention Loop"]
        E & F & G --> H["3D Stepping-Stone Roadmap"]
        H --> I["Daily Streak & XP Multipliers"]
        H --> J["5-Heart Life Engine"]
        J -- "Mistake Triaged" --> K["Weak Words Hospital\n(Zero-Heart Rehabilitation)"]
        K -- "Re-tested to 100%" --> H
    end

    subgraph StateStorage["4. State & Cloud Sync"]
        H --> L{"Auth State"}
        L -- "Guest Player" --> M["Browser LocalStorage Engine\nwith Data-Loss Warning Guard"]
        L -- "Authenticated" --> N["Supabase PostgreSQL\nRow-Level Security (RLS)"]
        M -- "Upon Sign Up" --> N
    end

    subgraph ProductionDeployment["5. Production Delivery"]
        N & M --> O["Next.js 16 (App Router) + Tailwind CSS"]
        O --> P["Vercel Edge Global CDN\nvocabez.vercel.app"]
    end
```

---

## Practice Modes (Available Anytime)

| Mode | Strategy Focus | GRE Application |
| :--- | :--- | :--- |
| **Historical Story Drills** | Narrative contextual immersion (Sets 1-7) | Reading comprehension & GRE vocabulary in context |
| **Polarity Math** | Classify connotations into `+`, `-`, or `0` | Algebraic elimination in Text Completion |
| **Synonym Clusters** | Pair cross-set twins (*laconic* <-> *taciturn*) | Sentence Equivalence (finding twin pairs) |
| **Antonym Traps** | Dissect extreme opposites and contrasting meanings | Identifying contrast transitions (`although`, `despite`) |
| **Dual-Blank Context** | Fill-in-the-blank contextual drills | Real GRE Sentence Equivalence & Text Completion |
| **Weak Words Hospital** | Intensive rehabilitation of missed words | Eliminates blind spots (0 hearts lost) |
| **Speed Blitz** | 60-second rapid-fire active recall sprints | Fluency under GRE 30-minute section time pressure |

---

## Historical Story Drills (Sets 1-7 Available)

VocabEz introduces an immersive story-based learning experience specifically designed for Sets 1 through 7. Instead of isolated flashcards, learners read gripping, historically authentic narratives that weave in all 30 target words, followed by interactive quizzes testing both historical comprehension and vocabulary mastery:

### Set 1: The Twilight of the Republic (Rome, 44 BCE)
- **Narrative Focus:** Follows the final months of the Roman Republic, Julius Caesar's perpetual dictatorship, the philosophical anguish of Marcus Tullius Cicero, and the conspiracy led by Marcus Junius Brutus on the Ides of March.
- **Vocabulary Coverage:** All 30 words of Set 1 (*austere*, *abound*, *homogeneous*, *amorphous*, *conspicuous*, *belie*, *daunting*, *humdrum*, *obsequious*, *deify*, *capricious*, *wary*, *loquacious*, *didactic*, *taciturn*, *cerebral*, *congenial*, *proclivity*, *spendthrift*, *puerile*, *misanthropic*, *negligent*, *feasible*, *quixotic*, *misnomer*, *cursory*, *flout*, *disseminate*, *insipid*, *placate*).
- **Interactive Quizzes (20 Questions):** 10 questions on historical events (Cicero's silence, Artemidorus's warning scroll, Antony's funeral oration) and 10 questions testing contextual vocabulary.
- **Route:** [vocabez.vercel.app/story/1](https://vocabez.vercel.app/story/1)

### Set 2: The Trial of Galileo Galilei (Florence & Rome, 1610-1633)
- **Narrative Focus:** Chronicles the dawn of the Scientific Revolution: Galileo's 1610 telescope in Padua, discovering Jupiter's moons, the patron friendship of Pope Urban VIII, and the dramatic 1633 trial by the Roman Inquisition culminating in his forced abjuration (*"Eppur si muove"*).
- **Vocabulary Coverage:** All 30 words of Set 2 (*deft*, *derivative*, *alacrity*, *advocate*, *anachronistic*, *ameliorate*, *audacious*, *aggrandize*, *banal*, *diatribe*, *adulterate*, *candid*, *construe*, *incredulous*, *ambivalent*, *amenable*, *demur*, *decorum*, *benign*, *ingenuous*, *brazen*, *caustic*, *avaricious*, *covet*, *calumny*, *desiccate*, *craven*, *convoluted*, *castigate*, *contrite*).
- **Interactive Quizzes (20 Questions):** 10 questions on historical discoveries (Sidereus Nuncius, the Medicean Stars, the Letter to Christina, Urban VIII's Simplicio reaction) and 10 questions testing contextual vocabulary.
- **Route:** [vocabez.vercel.app/story/2](https://vocabez.vercel.app/story/2)

### Set 3: Crowned Isles: Civil War, the Boyne, & the Union of Three Kingdoms (Britain & Ireland, 1642-1801)
- **Narrative Focus:** Chronicles the struggle across England, Scotland, and Ireland: the English Civil War and execution of Charles I, Oliver Cromwell's campaign in Ireland, the Battle of the Boyne, the Darien disaster, the Highland tragedy at Culloden, Edmund Burke's parliamentary eloquence, and Wolfe Tone's 1798 rebellion leading to the Acts of Union.
- **Vocabulary Coverage:** All 30 words of Set 3 (*abate*, *abjure*, *anomalous*, *antipathy*, *arcane*, *arduous*, *artless*, *ascetic*, *assuage*, *betray*, *bucolic*, *burgeon*, *cacophonous*, *canonize*, *censure*, *chicanery*, *coalesce*, *cogent*, *compelling*, *contend*, *copious*, *cosmopolitan*, *deference*, *desultory*, *diffident*, *dilatory*, *equivocate*, *polarize*, *prodigal*, *verbose*).
- **Interactive Quizzes (20 Questions):** 10 questions on British and Irish history (Wars of the Three Kingdoms, Drogheda, the Glorious Revolution, Battle of the Boyne, Acts of Union 1707, Darien Scheme, Culloden, Edmund Burke, Wolfe Tone, Act of Union 1800) and 10 questions testing contextual vocabulary.
- **Route:** [vocabez.vercel.app/story/3](https://vocabez.vercel.app/story/3)

### Set 4: The Forge of the Republic (United States, 1787-1791)
- **Narrative Focus:** Captures the Constitutional Convention and fierce ratification struggle through merged perspectives: Alexander Hamilton's defense of executive energy, James Madison's meticulous compromises, Thomas Jefferson's transatlantic demands for a Bill of Rights, and Patrick Henry's thundering Anti-Federalist warnings.
- **Vocabulary Coverage:** All 30 words of Set 4 (*abstain*, *approbation*, *cherish*, *corroborate*, *disparate*, *emulate*, *enervate*, *ephemeral*, *fervid*, *garrulous*, *incendiary*, *inimical*, *intimate*, *invigorate*, *mitigate*, *obsolete*, *opaque*, *paradigmatic*, *pedantic*, *placid*, *polemical*, *precipitate*, *profundity*, *prophetic*, *prudent*, *punctilious*, *recondite*, *scrupulous*, *tranquil*, *vacillate*).
- **Interactive Quizzes (20 Questions):** 10 questions on historical governance (Articles of Confederation failures, Connecticut Compromise, Publius essays, Federalist No. 51, Bill of Rights ratification) and 10 questions testing contextual vocabulary.
- **Route:** [vocabez.vercel.app/story/4](https://vocabez.vercel.app/story/4)

### Set 5: The Divided Sky: Cold War & Fall of the Berlin Wall (Germany, 1961-1990)
- **Narrative Focus:** Spans the erection of the Berlin Wall to the peaceful revolution (Die Wende) and reunification. Weaves together the perspectives of an East Berlin dissident, a Kreuzberg observer, border commander Harald Jäger at the Bornholmer Straße crossing, and Chancellor Helmut Kohl negotiating the Two-Plus-Four Treaty.
- **Vocabulary Coverage:** All 30 words of Set 5 (*aloof*, *clangor*, *conventional*, *debunk*, *diminutive*, *discernible*, *enigmatic*, *estranged*, *extravagant*, *fanciful*, *frivolous*, *heterogeneous*, *imperious*, *impertinent*, *invasive*, *irresolute*, *laudable*, *lax*, *marginalize*, *panache*, *plodding*, *prosaic*, *remedial*, *restive*, *sporadic*, *stigmatize*, *undermine*, *utterly*, *weary*, *zealous*).
- **Interactive Quizzes (20 Questions):** 10 questions on modern German history (Operation Rose, Stasi domestic surveillance, Leipzig Monday Demonstrations, Schabowski's press conference, Bornholmer Straße breach, German Unity Day) and 10 questions testing contextual vocabulary.
- **Route:** [vocabez.vercel.app/story/5](https://vocabez.vercel.app/story/5)

### Set 6: Two Paths from the Factory Floor: Socialism vs. Communism (1848-1989)
- **Narrative Focus:** Examines the ideological evolution, structural differences, and historic schisms between reformist social democracy and revolutionary communism: early utopian socialism, Marx and Engels's scientific materialism, Eduard Bernstein's evolutionary revisionism, Rosa Luxemburg's revolutionary counter-critique, the 1914 collapse of the Second International, the 1917 Bolshevik Revolution, Comintern's Twenty-One Conditions, post-war British NHS and Nordic welfare models, and the fall of Soviet central command in 1989.
- **Vocabulary Coverage:** All 30 words of Set 6 (*admonish*, *aesthetic*, *affectation*, *alleviate*, *analogous*, *bolster*, *chauvinistic*, *connoisseur*, *dissemble*, *dogged*, *dupe*, *empirical*, *engender*, *entitled*, *pertinacious*, *presumptuous*, *probity*, *proliferate*, *specious*, *spurious*, *subjectivebased*, *subvert*, *timorous*, *tortuous*, *tractable*, *transient*, *ubiquitous*, *underscore*, *venal*, *venerate*).
- **Interactive Quizzes (20 Questions):** 10 questions on political philosophy and history (The Communist Manifesto, Eduard Bernstein, Marx's distribution principle, The State and Revolution, economic structures of mixed vs. command economies, Rosa Luxemburg, 1914 war credits, the Comintern's 21 Conditions, Clement Attlee, and the Nordic Model) and 10 questions testing contextual vocabulary.
- **Route:** [vocabez.vercel.app/story/6](https://vocabez.vercel.app/story/6)

### Set 7: The Gathering Storm: Appeasement, the Munich Betrayal, and the Battle of Britain (1935-1940)
- **Narrative Focus:** Merges diplomatic and frontline perspectives across the countdown to World War II: the re-militarization of the Rhineland, Neville Chamberlain's policy of appeasement, Jan Masaryk's despair at the betrayal of Czechoslovakia in the 1938 Munich Agreement, Edouard Daladier's private foreboding, Winston Churchill's defiance, and Air Chief Marshal Hugh Dowding's radar-integrated defense during the Battle of Britain.
- **Vocabulary Coverage:** All 30 words of Set 7 (*appease*, *arbitrary*, *archaic*, *clamorous*, *dearth*, *explicable*, *hyperbole*, *immutable*, *indefatigable*, *indolent*, *insular*, *intransigent*, *intrepid*, *irreverent*, *loathe*, *malign*, *malleable*, *neophyte*, *plastic*, *platitude*, *prescient*, *pristine*, *reproach*, *robust*, *salubrious*, *sanction*, *sedulous*, *soporific*, *stern*, *tendentious*).
- **Interactive Quizzes (20 Questions):** 10 questions on interwar diplomacy and the Battle of Britain (Stresa Front collapse, the Rhineland crisis, the Munich Agreement, the Maginot Line delusion, the Dowding System, Radar Chain Home, Churchill's "The Few" address) and 10 questions testing contextual vocabulary.
- **Route:** [vocabez.vercel.app/story/7](https://vocabez.vercel.app/story/7)

---

## The 30-Day Mastery Blueprint

The curriculum is structured across 4 progressive milestones:

```
[Day 1-7]   Unit 1: Foundations & Core Roots      (Sets 1-7   | 210 Words)  -> Milestone Mock 1
[Day 8-14]  Unit 2: Intermediate Nuance & Twins   (Sets 8-14  | 420 Words)  -> Midpoint Mock 2
[Day 15-21] Unit 3: Advanced Contrast & Traps     (Sets 15-21 | 630 Words)  -> Milestone Mock 3
[Day 22-27] Unit 4: Extreme Pejoratives & Nuance  (Sets 22-27 | 810 Words)  -> Ingestion Complete
[Day 28-30] Grand Gauntlet: Diagnostics & Top 50 Traps                      -> GRE Exam Ready
```

### Day-by-Day Schedule Summary

- **Days 1-27:** Ingest 1 Set (30 words) daily + dynamic spaced repetition review of previous sets.
- **Day 28:** Diagnostic Exam 1 (Sets 1-14 Mock - 100 Questions) + Weak Words Hospital purge.
- **Day 29:** Diagnostic Exam 2 (Sets 15-27 Mock - 100 Questions) + Secondary meanings review (*qualify*, *wax*, *check*).
- **Day 30:** 810-Word Gauntlet Marathon (rapid active recall) + Test-Day Strategy Checklist.

---

## Mobile-First Responsive Design

- **Touch Ergonomics:** All buttons engineered with >= 46px touch targets and 3D tactile push feedback.
- **Floating Bottom Nav:** Glassmorphism blurred dock for smooth thumb navigation between Learning Path, Practice Hub, Weak Words Hospital, Word Bank, and Profile.
- **Pronunciation Audio:** Real-time Web Speech API audio playback for all 810 target words and example sentences.
- **Data-Loss Protection:** Proactive warning banners alert guest users before clearing cache or closing incognito tabs.

---

## Architecture & Project Structure

```
VocabEz/
|-- src/
|   |-- app/
|   |   |-- dashboard/page.tsx       # 27-Set Stepping Stone Roadmap
|   |   |-- practice/page.tsx        # "Practice Anything Anytime" Strategy Hub
|   |   |-- hospital/page.tsx        # Weak Words Hospital Triage & Discharge Ward
|   |   |-- session/[mode]/page.tsx  # Gamified Interactive Quiz Engine
|   |   |-- words/page.tsx           # Searchable 810-Word Bank + Audio
|   |   |-- story/[set]/page.tsx     # Historical Narrative & Story Quiz Engine
|   |   |-- profile/page.tsx         # User Stats, XP, Streaks & Accuracy
|   |   |-- login/page.tsx           # Supabase Auth Login
|   |   |-- signup/page.tsx          # Supabase Auth Registration
|   |   |-- layout.tsx               # Root Layout with Mobile/Desktop Nav
|   |   `-- globals.css              # Custom Duolingo 3D Tactile Styling
|   |-- components/
|   |   |-- navigation/              # Sidebar, TopNav, MobileNav
|   |   `-- ui/                      # Button3D, GuestWarningBanner
|   |-- data/
|   |   |-- enrichedVocab.json       # 810 Normalized GregMAT Words (Sets 1-27)
|   |   `-- historicalStories.ts     # Authentic Narratives & 140 Story Quizzes (Sets 1-7)
|   |-- lib/
|   |   |-- guestStorage.ts          # LocalStorage Engine + Supabase Cloud Sync
|   |   |-- questionEngine.ts        # Dynamic GRE Question Generator
|   |   `-- soundEffects.ts          # Web Audio Synthesizer (Correct/Wrong/XP)
|   |-- types/
|   |   |-- database.ts              # Supabase Database TypeScript Definitions
|   |   `-- vocab.ts                 # Vocabulary & Strategy Interfaces
|   `-- utils/
|       `-- supabase/                # SSR, Client, and Middleware Supabase Clients
|-- supabase/
|   `-- schema.sql                   # PostgreSQL Schema with Row-Level Security
|-- tailwind.config.ts               # Custom Duo Color Palette & Tactile Shadows
`-- package.json
```

---

## Database Setup (Supabase)

The database schema is defined in `supabase/schema.sql`.

### Tables

1. **`profiles`**: Tracks user `xp`, `streak`, `hearts`, `last_active_date`, and `daily_goal`.
2. **`user_word_progress`**: Tracks mastery per word (Box 1-5 in Leitner system, accuracy count, weakness flags).
3. **`user_sessions`**: Records completed practice sessions, score, accuracy, and timestamp.

### Setup Instructions

1. Open your project in the [Supabase Dashboard](https://supabase.com/dashboard).
2. Go to the **SQL Editor**.
3. Copy and run the contents of `supabase/schema.sql`.
4. Row-Level Security (RLS) is automatically enabled to ensure each user can only read/write their own records.

---

## Getting Started

### Prerequisites

- Node.js 18.17+ or Node.js 20+
- npm or pnpm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/nnfuad/VocabEz.git
   cd VocabEz
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   ```
   *(Safe fallback defaults are configured in the code so you can run locally right away).*

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```

5. **Open the App:**
   Visit [http://localhost:3000](http://localhost:3000) or [http://localhost:3001](http://localhost:3001) in your browser.

---

## Deploy to Vercel

VocabEz is deployed live at [https://vocabez.vercel.app](https://vocabez.vercel.app).

To deploy your own fork to Vercel:

1. Push your changes to GitHub (`git push origin main`).
2. Go to [Vercel Dashboard](https://vercel.com/new).
3. Select **Import Git Repository** and choose `nnfuad/VocabEz`.
4. Add the two environment variables (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`).
5. Click **Deploy**.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
