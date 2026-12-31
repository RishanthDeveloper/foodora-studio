import { useParams } from 'react-router-dom';

export default function Restaurant() {
  const { id } = useParams();
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-ink dark:text-dark-text">Restaurant {id}</h1>
      <p className="mt-2 text-sm text-muted dark:text-dark-muted">Menu and kitchen details.</p>
    </section>
  );
}
