'use client';

import React from 'react';
import Link from 'next/link';
import {
  Zap,
  Scale,
  Sparkles,
  Timer,
  ShieldAlert,
  Layers,
  BookOpen,
  ArrowRight,
  Filter,
  Lock,
} from 'lucide-react';
import { Button3D } from '@/components/ui/Button3D';
import { guestStorage, UserStats } from '@/lib/guestStorage';

const STORY_CARDS = [
  {
    setNum: 1,
    tag: 'Set 1 • Rome (44 BCE)',
    title: 'Twilight of the Republic: Cicero & Caesar',
    desc: 'The betrayal, philosophy, and collapse of Roman democracy with all 30 Set 1 words.',
    tagColor: 'text-emerald-200',
    footerColor: 'text-emerald-100',
  },
  {
    setNum: 2,
    tag: 'Set 2 • Italy (1610)',
    title: 'Trial of Galileo: Astronomy & Inquisition',
    desc: "Jupiter's moons, papal intrigue, and the Inquisition trial with all 30 Set 2 words.",
    tagColor: 'text-sky-200',
    footerColor: 'text-sky-100',
  },
  {
    setNum: 3,
    tag: 'Set 3 • Britain & Ireland (1642–1801)',
    title: 'Crowned Isles: Civil War, Boyne, & Union',
    desc: 'Cromwell, Boyne, Culloden, and Wolfe Tone across three kingdoms with all 30 Set 3 words.',
    tagColor: 'text-rose-200',
    footerColor: 'text-rose-100',
  },
  {
    setNum: 4,
    tag: 'Set 4 • USA (1787–1791)',
    title: 'Forge of the Republic: Federalists & Bill of Rights',
    desc: 'Hamilton, Madison, Jefferson, & Henry debate sovereignty with all 30 Set 4 words.',
    tagColor: 'text-amber-200',
    footerColor: 'text-amber-100',
  },
  {
    setNum: 5,
    tag: 'Set 5 • Germany (1961–1990)',
    title: 'The Divided Sky: Berlin Wall & Reunification',
    desc: 'Stasi secrets, Leipzig candles, and Bornholmer Straße breach with all 30 Set 5 words.',
    tagColor: 'text-purple-200',
    footerColor: 'text-purple-100',
  },
  {
    setNum: 6,
    tag: 'Set 6 • Ideology (1848–1989)',
    title: 'Two Paths: Socialism vs Communism',
    desc: 'Marx, Bernstein, Lenin, and Attlee trace reform versus revolution with all 30 Set 6 words.',
    tagColor: 'text-red-200',
    footerColor: 'text-red-100',
  },
  {
    setNum: 7,
    tag: 'Set 7 • Interwar & WWII (1935–1940)',
    title: 'The Gathering Storm: Appeasement & Blitz',
    desc: 'Chamberlain, Churchill, Munich betrayal, and the Battle of Britain with all 30 Set 7 words.',
    tagColor: 'text-teal-200',
    footerColor: 'text-teal-100',
  },
] as const;

export default function PracticeHubPage() {
  const [stats, setStats] = React.useState<UserStats | null>(null);
  const [selectedSet, setSelectedSet] = React.useState<number | 'all'>('all');

  React.useEffect(() => {
    setStats(guestStorage.getStats());
  }, []);

  const weakCount = stats?.weakWordIds?.length || 0;
  const completedSets = stats?.completedSets || [];
  const nextSet = Array.from({ length: 27 }, (_, i) => i + 1).find((s) => !completedSets.includes(s)) ?? 28;
  const unlockedStoriesCount = STORY_CARDS.filter((c) => completedSets.includes(c.setNum)).length;

  const strategies = [
    {
      id: 'connotation_math',
      title: 'GregMAT Math Strategy',
      subtitle: 'Master +/-/0 Polarity Algebra for GRE Text Completion',
      icon: Scale,
      color: 'bg-emerald-500 border-emerald-600',
      badge: 'High Yield',
      desc: 'Classify words into Positive (+), Negative (-), or Neutral (0) charges. The foundational skill for solving hard GRE sentences algebraically.',
    },
    {
      id: 'synonym_pairing',
      title: 'Sentence Equivalence Pairing',
      subtitle: 'Hunt GRE Synonym Twins across sets',
      icon: Sparkles,
      color: 'bg-purple-500 border-purple-600',
      badge: 'SE Strategy',
      desc: 'Train rapid identification of cross-set synonym pairs (e.g., laconic & taciturn, specious & spurious, castigate & lambaste).',
    },
    {
      id: 'sentence_completion',
      title: 'GRE Sentence Completion',
      subtitle: 'Text Completion with Context Clues & Pivot Markers',
      icon: BookOpen,
      color: 'bg-blue-500 border-blue-600',
      badge: 'Context Drills',
      desc: 'Fill in the blanks using pivot indicators like although, despite, furthermore, and semicolon connectors.',
    },
    {
      id: 'speed_sprint',
      title: 'Speed Sprint Blitz',
      subtitle: '60 Seconds Rapid Active Recall',
      icon: Timer,
      color: 'bg-amber-500 border-amber-600',
      badge: 'Fluency',
      desc: 'Quick-fire rapid recognition to sharpen retrieval latency before test day.',
    },
    {
      id: 'hospital_weak',
      title: 'Weakest Words Hospital',
      subtitle: `${weakCount} words currently in triage clinic`,
      icon: ShieldAlert,
      color: 'bg-rose-500 border-rose-600',
      badge: weakCount > 0 ? `${weakCount} Critical` : 'All Healthy',
      desc: 'Zero heart penalty! Aggressively drill words with low accuracy or repeated mistakes until mastered.',
    },
    {
      id: 'spaced_repetition',
      title: 'SM-2 Spaced Repetition Due',
      subtitle: 'Cognitive retention intervals',
      icon: Layers,
      color: 'bg-cyan-500 border-cyan-600',
      badge: 'Memory Decay Prevention',
      desc: 'Adaptive review queue based on the SuperMemo-2 algorithm adapted for a 30-day timeline.',
    },
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/40 text-[#1CB0F6] text-xs font-black uppercase tracking-wider mb-2">
          <Zap className="w-3.5 h-3.5" /> Practice Anything Anytime
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white">
          Strategy-Based Practice Hub
        </h1>
        <p className="text-sm font-semibold text-gray-500 mt-1">
          Master the words from multiple cognitive angles: Math Polarity, Synonym Twins, Context Blanks, or Targeted Error Hospital.
        </p>
      </div>

      {/* Historical Story Drills Banner (Sets 1-7 Unlocked per Level Completion) */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-5 md:p-6 text-white shadow-sm border-b-4 border-amber-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-black uppercase tracking-wider mb-1.5 backdrop-blur-sm">
              <BookOpen className="w-3.5 h-3.5" /> Story-Based Learning
            </div>
            <h2 className="text-xl md:text-2xl font-black">
              Historical Narrative Drills & Quizzes
            </h2>
            <p className="text-xs md:text-sm font-semibold opacity-90 max-w-xl mt-1">
              Complete a level on your roadmap (score 8/10+) to unlock its historical narrative embedding all 30 words, plus 20 interactive story quizzes!
            </p>
          </div>
          <span className="text-xs font-extrabold px-3 py-1.5 rounded-full bg-white/20 shrink-0 self-start md:self-auto">
            {unlockedStoriesCount} / {STORY_CARDS.length} Stories Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 pt-2">
          {STORY_CARDS.map((card) => {
            const isUnlocked = completedSets.includes(card.setNum);
            const canPlaySetNow = card.setNum <= nextSet;

            if (isUnlocked) {
              return (
                <Link
                  key={card.setNum}
                  href={`/story/${card.setNum}`}
                  className="group p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition flex flex-col justify-between backdrop-blur-sm"
                >
                  <div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${card.tagColor}`}>
                      {card.tag}
                    </span>
                    <h3 className="text-sm font-black text-white group-hover:underline mt-0.5 line-clamp-2">
                      {card.title}
                    </h3>
                    <p className="text-xs text-white/80 line-clamp-2 mt-1">
                      {card.desc}
                    </p>
                  </div>
                  <div className={`flex items-center justify-between text-xs font-black ${card.footerColor} pt-3 mt-2 border-t border-white/10`}>
                    <span>Read + 20 Qs</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                  </div>
                </Link>
              );
            }

            return (
              <div
                key={card.setNum}
                className="p-4 rounded-2xl bg-black/20 border border-white/15 transition flex flex-col justify-between backdrop-blur-sm opacity-85"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/60">
                      {card.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/30 text-[10px] font-black uppercase tracking-wider text-white/80 shrink-0">
                      <Lock className="w-2.5 h-2.5" /> Locked
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-white/80 mt-0.5 line-clamp-2">
                    {card.title}
                  </h3>
                  <p className="text-xs text-white/60 line-clamp-2 mt-1">
                    Complete Set {card.setNum} (8/10+) to unlock this story and 20 quizzes.
                  </p>
                </div>
                <div className="pt-3 mt-2 border-t border-white/10">
                  {canPlaySetNow ? (
                    <Link
                      href={`/session/set_quiz?set=${card.setNum}`}
                      className="flex items-center justify-between text-xs font-black text-amber-200 hover:text-white transition"
                    >
                      <span>Play Set {card.setNum} to Unlock</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <div className="flex items-center justify-between text-xs font-bold text-white/60">
                      <span>Finish Sets 1–{card.setNum}</span>
                      <Lock className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Set Filter Bar */}
      <div className="bg-white dark:bg-[#202F36] border-2 border-gray-200 dark:border-gray-700/60 rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase text-gray-700 dark:text-gray-300">
            <Filter className="w-4 h-4 text-[#1CB0F6]" /> Set Scope:
          </div>
          <span className="text-xs font-bold text-gray-400">
            {selectedSet === 'all' ? 'All 27 Sets (810 Words)' : `Set ${selectedSet} (30 Words)`}
          </span>
        </div>

        {/* Scrollable Set Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar scroll-touch">
          <button
            onClick={() => setSelectedSet('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all border-b-2 ${
              selectedSet === 'all'
                ? 'bg-[#1CB0F6] text-white border-[#1482BA]'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-200'
            }`}
          >
            All Sets (810)
          </button>
          {Array.from({ length: 27 }, (_, i) => i + 1).map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSet(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all border-b-2 ${
                selectedSet === s
                  ? 'bg-[#58CC02] text-white border-[#46A302]'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-200'
              }`}
            >
              Set {s}
            </button>
          ))}
        </div>
      </div>

      {/* Strategy Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {strategies.map((strat) => {
          const Icon = strat.icon;
          const queryParam = selectedSet === 'all' ? `strategy=${strat.id}` : `strategy=${strat.id}&set=${selectedSet}`;

          return (
            <div
              key={strat.id}
              className="bg-white dark:bg-[#202F36] border-2 border-gray-200 dark:border-gray-700/60 rounded-3xl p-5 shadow-sm hover:border-[#1CB0F6] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white border-b-4 ${strat.color}`}>
                    <Icon className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {strat.badge}
                  </span>
                </div>

                <h3 className="text-lg font-black text-gray-900 dark:text-white">
                  {strat.title}
                </h3>
                <p className="text-xs font-bold text-[#1CB0F6] mt-0.5">
                  {strat.subtitle}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 leading-relaxed font-medium">
                  {strat.desc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
                {strat.id === 'hospital_weak' ? (
                  <div className="flex items-center gap-2">
                    <Link href="/hospital" className="flex-1">
                      <Button3D variant="red" fullWidth size="md">
                        <span className="flex items-center justify-center gap-1.5 text-xs">
                          <ShieldAlert className="w-4 h-4" /> Hospital Ward
                        </span>
                      </Button3D>
                    </Link>
                    <Link href={`/session/hospital_weak`} className="flex-1">
                      <Button3D variant="green" fullWidth size="md">
                        <span className="flex items-center justify-center gap-1.5 text-xs">
                          Quick Drill <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </Button3D>
                    </Link>
                  </div>
                ) : (
                  <Link href={`/session/${strat.id}?${queryParam}`}>
                    <Button3D variant="green" fullWidth size="md">
                      <span className="flex items-center justify-center gap-2">
                        Start Session <ArrowRight className="w-4 h-4 stroke-[3]" />
                      </span>
                    </Button3D>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
