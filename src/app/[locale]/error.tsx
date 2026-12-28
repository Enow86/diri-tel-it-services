"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="section wrap">
      <h1 className="text-3xl font-bold">Something went wrong · Une erreur est survenue</h1>
      <button className="btn btn-primary mt-6" onClick={reset}>Try again · Réessayer</button>
    </div>
  );
}
