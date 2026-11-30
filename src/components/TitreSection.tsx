export default function TitreSection({ kicker, titre }: { kicker: string; titre: string }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wider text-accent">{kicker}</p>
      <h2 className="mt-1 font-serif text-4xl sm:text-5xl">{titre}</h2>
    </div>
  );
}
