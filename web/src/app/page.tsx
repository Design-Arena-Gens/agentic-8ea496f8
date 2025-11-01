import { MatchCard } from "@/components/MatchCard";
import { buildMatchesFor } from "@/data/matches";
import { formatInTimeZone } from "@/utils/time";

export const dynamic = "force-dynamic";

const getTodayLabel = () => {
  const today = new Date();
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long"
  }).format(today);
};

const todayMatches = () => {
  const now = new Date();
  return buildMatchesFor(now);
};

export default function Page() {
  const todayLabel = getTodayLabel();
  const matches = todayMatches();
  const headliner = matches[0];
  const nextKickoff = formatInTimeZone(new Date(headliner.kickoffUTC)).long;

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-pitch-900 via-pitch-900 to-black px-4 pb-16 pt-24 sm:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(110,196,160,0.25),_transparent_55%)]" />
      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-12">
        <header className="space-y-6 text-balance">
          <span className="inline-flex items-center gap-2 rounded-full border border-pitch-600/70 bg-pitch-800/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-pitch-200">
            Футбол сегодня
          </span>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">
            Главные матчи дня — аналитика и повестка на {todayLabel}
          </h1>
          <p className="text-lg leading-relaxed text-pitch-100 sm:text-xl">
            Мы отобрали три ключевых поединка, которые определят футбольную повестку сегодняшнего
            дня. Следите за тенденциями, формой лидеров и тактическими ходами, чтобы быть на шаг
            впереди дискуссий в соцсетях и студиях.
          </p>
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-pitch-700/70 bg-pitch-800/70 px-6 py-4 text-sm text-pitch-100">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-pitch-300">Матч дня</span>
              <span className="text-lg font-semibold text-white">
                {headliner.teams[0]} — {headliner.teams[1]}
              </span>
            </div>
            <div className="h-6 w-px bg-pitch-700/80" />
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-pitch-300">
                Стартовый свисток
              </span>
              <span>{nextKickoff}</span>
            </div>
            <div className="h-6 w-px bg-pitch-700/80" />
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-pitch-300">Каналы</span>
              <span>{headliner.broadcast}</span>
            </div>
          </div>
        </header>

        <section className="grid gap-6">
          {matches.map((match, index) => (
            <MatchCard key={match.league + match.teams.join("-")} match={match} index={index} />
          ))}
        </section>

        <section className="rounded-3xl border border-pitch-700/60 bg-pitch-800/60 p-8 text-sm text-pitch-200">
          <h2 className="mb-4 text-2xl font-semibold text-white">Как следим за новостями</h2>
          <p className="mb-3">
            Расписание обновляется в начале каждого дня на основе официальных релизов лиг и сборных,
            а аналитический блок составлен редакторами после просмотра последних матчей и пресс-конференций.
          </p>
          <p className="mb-3">
            Регулярно проверяйте страницу — по мере поступления подтверждений составов и судейских
            назначений она дополняется свежими фактами. Отдельный акцент делаем на трансляциях,
            чтобы вы не тратили время в поисках доступного эфира.
          </p>
          <p>
            Вечером мы подведем итоги и выделим главные цитаты тренеров. Присылайте свои вопросы и
            наблюдения — лучшие попадут в ночной дайджест.
          </p>
        </section>
      </div>
    </main>
  );
}
