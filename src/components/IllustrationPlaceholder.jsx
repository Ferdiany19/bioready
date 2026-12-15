export default function IllustrationPlaceholder({ description }) {
  return (
    <figure className="grid min-h-24 place-content-center gap-1 rounded-xl border border-dashed border-teal-300 bg-teal-50/50 px-4 py-5 text-center text-sm">
      <figcaption className="font-medium text-brand-navy">{description}</figcaption>
      <p className="text-slate-600">Ilustrasi belum tersedia.</p>
    </figure>
  )
}
