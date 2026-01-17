export default function Navbar() {
  return (
    <nav class="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 justify-between items-center">
          <div class="flex items-center gap-3">
            <img
              class="block h-9 w-auto"
              src="/logo.png"
              alt="NotiFire"
            />
            <div class="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
              Noti<span class="text-blue-600">Fire</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
