import { Match } from "@/data/matches";
import { formatInTimeZone } from "@/utils/time";

type MatchCardProps = {
  match: Match;
  index: number;
};

export const MatchCard = ({ match, index }: MatchCardProps) => {
  const localized = formatInTimeZone(new Date(match.kickoffUTC));

  return (
    <article className="group rounded-3xl border border-pitch-600/60 bg-pitch-800/80 p-6 backdrop-blur transition hover:border-pitch-400/80 hover:bg-pitch-800">
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-widest text-pitch-300">{match.league}</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            {index + 1}. {match.teams[0]} — {match.teams[1]}
          </h2>
        </div>
        <div className="rounded-full border border-pitch-600/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pitch-200">
          {localized.short}
        </div>
      </header>

      <dl className="mb-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-pitch-400">Стадион</dt>
          <dd className="text-pitch-100">
            {match.venue.stadium}, {match.venue.city}
          </dd>
        </div>
        <div>
          <dt className="text-pitch-400">Трансляция</dt>
          <dd className="text-pitch-100">{match.broadcast}</dd>
        </div>
        <div>
          <dt className="text-pitch-400">Ключевые игроки</dt>
          <dd className="text-pitch-100">{match.keyPlayers.join(", ")}</dd>
        </div>
        <div>
          <dt className="text-pitch-400">Форма</dt>
          <dd className="text-pitch-100">{match.formGuide}</dd>
        </div>
      </dl>

      <p className="mb-4 text-base leading-relaxed text-pitch-100">{match.storyline}</p>
      <p className="mb-4 text-base leading-relaxed text-pitch-100">{match.tacticalFocus}</p>

      <footer className="flex items-center justify-between border-t border-pitch-700/70 pt-4 text-sm text-pitch-200">
        <span className="font-medium text-pitch-100">Вердикт дня</span>
        <span>{match.prediction}</span>
      </footer>
    </article>
  );
};
