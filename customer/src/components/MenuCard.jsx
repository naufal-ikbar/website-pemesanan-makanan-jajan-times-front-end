export default function MenuCard({ item }) {
  return (
    <article className="group rounded-3xl border border-[#f0e2d0] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl">
      <div className={`grid aspect-[1.35] place-items-center rounded-2xl bg-[#f5e1c4]`}>
        <span className="text-7xl transition-transform group-hover:scale-110">{item.emoji}</span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold">{item.name}</h3>
          <p className="mt-1 text-sm text-[#806756]">{item.deskripsi}</p>
        </div>

        <span className="text-xl text-[#b32624]">♡</span>
      </div>

      <p className="mt-4 font-extrabold text-[#b32624]">{item.price}</p>
    </article>
  );
}
