export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2>Auth Layout</h2>
      {children}
    </section>
  );
}