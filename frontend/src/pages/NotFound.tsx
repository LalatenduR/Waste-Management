const NotFound = () => (
  <div className="flex flex-col items-center justify-center h-[60vh]">
    <h1 className="text-4xl font-bold text-green-700 dark:text-green-400 mb-4">404</h1>
    <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">Page not found.</p>
    <a href="/" className="text-green-500 hover:underline">Go Home</a>
  </div>
);

export default NotFound;
