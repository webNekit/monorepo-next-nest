import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-full h-[calc(100vh-64px)] text-center p-6">
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white tracking-tight">
          Welcome to Starter Kit
        </h1>
        <p className="text-lg md:text-xl mb-10 text-gray-400">
          Это чистое и производительное ядро (Next.js + NestJS + Prisma), очищенное от специфичной бизнес-логики. Готово для старта новых проектов.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/login"
            className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
          >
            Войти (Login)
          </Link>
          <Link
            href="/dashboard"
            className="px-8 py-3 bg-[#1e1e1e] hover:bg-[#2e2e2e] text-white border border-gray-800 font-semibold rounded-lg transition-colors"
          >
            Панель управления
          </Link>
        </div>
      </div>
    </div>
  );
}