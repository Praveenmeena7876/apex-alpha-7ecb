export default function Footer() {
  return (
    <footer className="bg-black/20 backdrop-blur-lg border-t border-white/10 py-8 mt-16">
      <div className="container mx-auto px-4 text-center text-white/60 text-sm">
        © {new Date().getFullYear()} InstaTube. All rights reserved.
      </div>
    </footer>
  );
}