export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <section className="bg-gradient-to-br from-brand to-brand-medium">
      <div className="container-x py-20 sm:py-24">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-lg text-white/85">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
