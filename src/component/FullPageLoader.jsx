export default function FullPageLoader() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center  backdrop-blur-sm">
      <div className="loader"></div>
      <p className="mt-4 text-gray-400 text-sm tracking-wide">Loading...</p>
    </div>
  );
}
