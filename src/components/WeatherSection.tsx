import type { LocaleCode } from '@/config/site';
import { forecastUrl, officialForecast } from '@/lib/official-forecast';

export default function WeatherSection({ locale }: { locale: LocaleCode }) {
  const forecast = officialForecast[locale];
  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-4 text-center" style={{ color: 'var(--text-primary)' }}>{forecast.title}</h2>
        <p className="mb-8 text-center" style={{ color: 'var(--text-secondary)' }}>{forecast.lead}</p>
        <div className="rounded-2xl border p-6" style={{ background: 'var(--bg-primary)' }}>
          <p><a className="font-semibold underline" href={forecastUrl} rel="noreferrer" style={{ color: 'var(--accent)' }}>{forecast.link}</a></p>
          <p className="mt-3 text-sm" style={{ color: 'var(--text-muted)' }}>{forecast.note}</p>
        </div>
      </div>
    </section>
  );
}
