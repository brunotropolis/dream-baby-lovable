export default function Footer() {
  return (
    <footer className="bg-navy px-4 py-10 text-center">
      <p className="font-heading text-lg font-semibold text-white">
        Um projeto do Manual do Recém-Nascido ♥
      </p>
      <p className="mt-3 text-sm text-white/80">
        © Manual do Recém-Nascido | Copyright © {new Date().getFullYear()}.
        Todos os direitos reservados.
      </p>
    </footer>
  );
}
