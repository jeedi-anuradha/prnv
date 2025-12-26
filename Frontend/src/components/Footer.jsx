export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-3">
      <div className="text-center">
        <p className="text-sm font-medium mb-1">Home Services</p>
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}