export default function MembersLayout({
  children,
}: {    
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2>Members Section</h2>
      {children}
    </section>
  );
}