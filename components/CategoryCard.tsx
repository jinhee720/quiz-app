import Link from 'next/link';

interface CategoryCardProps {
  name: string;
  icon: string;
  count: number;
}

export default function CategoryCard({ name, icon, count }: CategoryCardProps) {
  return (
    <Link
      href={`/quiz/${encodeURIComponent(name)}`}
      className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer group"
    >
      <span className="text-5xl">{icon}</span>
      <span className="text-xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
        {name}
      </span>
      <span className="text-sm text-gray-400">{count}문항</span>
    </Link>
  );
}
