export default function Footer() {
  return (
    <footer className="border-t mt-20">
      <div className="max-w-6xl mx-auto p-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Reservation System · GDPR
      </div>
    </footer>
  );
}
