const rows: [string, string, string, string][] = [
  ["Relationship", "Individual relationship", "Collective development", "Shared real-world experiences"],
  ["Guidance", "Personalized guidance", "Peer connection", "Physical connection"],
  ["Accountability", "Individual accountability", "Mutual accountability", "Team responsibility"],
  ["Focus", "Personal projects", "Shared missions", "Experiential challenges"],
  ["Leadership", "Self-leadership", "Group leadership", "Leadership through action"],
];

export default function ProgramCompare() {
  return (
    <section className="bg-ink/[0.03] border-y border-line">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="tracked-label text-[11px] text-rust mb-3">One philosophy, three paths</p>
        <h2 className="font-display text-4xl sm:text-5xl max-w-2xl mb-4">
          Same roots. Different ground.
        </h2>
        <p className="text-ink/60 max-w-xl mb-10">
          Every Stoked program shares the same five pillars. Each one just offers a different
          environment for living them out.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="text-left py-4 pr-4 tracked-label text-[10px] text-ink/40 font-normal"> </th>
                <th className="text-left py-4 px-4 font-display text-lg font-normal">Private</th>
                <th className="text-left py-4 px-4 font-display text-lg font-normal">Online Brotherhood</th>
                <th className="text-left py-4 pl-4 font-display text-lg font-normal">Brotherhood</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-b border-line">
                  <td className="py-4 pr-4 tracked-label text-[10px] text-ink/40">{r[0]}</td>
                  <td className="py-4 px-4 text-ink/70">{r[1]}</td>
                  <td className="py-4 px-4 text-ink/70">{r[2]}</td>
                  <td className="py-4 pl-4 text-ink/70">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
