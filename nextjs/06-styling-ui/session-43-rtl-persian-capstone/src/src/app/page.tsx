const faNumber = new Intl.NumberFormat("fa-IR");
const faDate = new Intl.DateTimeFormat("fa-IR", { dateStyle: "full" });

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-white dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        داشبورد فارسی
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-blue-50 dark:bg-blue-950 rounded-xl">
          <p className="text-sm text-gray-600 dark:text-gray-300">درآمد ماه</p>
          <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
            {faNumber.format(12500000)} تومان
          </p>
        </div>
        <div className="p-6 bg-green-50 dark:bg-green-950 rounded-xl">
          <p className="text-sm text-gray-600 dark:text-gray-300">کاربران</p>
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">
            {faNumber.format(15420)}
          </p>
        </div>
        <div className="p-6 bg-purple-50 dark:bg-purple-950 rounded-xl">
          <p className="text-sm text-gray-600 dark:text-gray-300">امروز</p>
          <p className="text-lg font-semibold text-purple-700 dark:text-purple-300">
            {faDate.format(new Date())}
          </p>
        </div>
      </div>
    </main>
  );
}
