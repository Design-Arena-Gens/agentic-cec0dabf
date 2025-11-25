import { ReactNode } from 'react';

export default function Card({ title, children, footer }: { title: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <section className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <div>{children}</div>
      {footer ? <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">{footer}</div> : null}
    </section>
  );
}
