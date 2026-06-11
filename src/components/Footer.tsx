export default function Footer() {
  return (
    <footer className="bg-white px-4 py-8 text-center">
      <p className="font-heading text-lg font-semibold text-navy">
        Um projeto do Manual do Recém-Nascido ♥
      </p>
      <p className="mt-2 text-sm text-navy/70">
        © Manual do Recém-Nascido | Copyright © {new Date().getFullYear()}.
        Todos os direitos reservados.
      </p>
    </footer>
  );
}
