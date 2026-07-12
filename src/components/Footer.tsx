import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-3 text-xs text-slate sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Recoup. A free, local-only subscription tracker.</p>
        <p>Your data stays in this browser &mdash; nothing is sent anywhere.</p>
      </Container>
    </footer>
  );
}
