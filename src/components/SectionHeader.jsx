export default function SectionHeader({ label, title }) {
  return (
    <div className="mb-10">
      <p className="text-sm uppercase tracking-[0.3em] text-primary">{label}</p>
      <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
    </div>
  );
}
