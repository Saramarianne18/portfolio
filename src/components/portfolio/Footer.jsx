export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs font-mono text-muted-foreground tracking-wider">
          © {new Date().getFullYear()} Marianne Ongondi. All rights reserved.
        </p>
        <p className="text-xs font-mono text-muted-foreground/50 tracking-wider">
          Analytics • BI • IT Support • Continuous Learning
        </p>
      </div>
    </footer>
  );
}