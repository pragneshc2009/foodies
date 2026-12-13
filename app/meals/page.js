import Link from 'next/link';
import styles from './page.module.css';
import MealsGrid from '../components/meals/meals-grid';
import { getMeals } from '../../lib/meals';
import { Suspense } from 'react';

async function Meals() {
  const meals = await getMeals();
  return <MealsGrid meals={meals} />;
}

export default function MealsPage() {
  
  return (
    <>
      <header className={styles.header}>
        <h1>
          Delicious meals, created{' '}
          <span className={styles.highlight}>by you</span>
        </h1>
        <p>
          Choose your favorite meal from our broad selection of available meals
          and enjoy a delicious lunch or dinner at home.
        </p>
        <p className={styles.cta}>
          <Link href="/meals/share">Share your own meal</Link>
        </p>
      </header>
      <main className={styles.main}>
        <Suspense fallback={<p className={styles.loading}>Fetching delicious meals...</p>}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}