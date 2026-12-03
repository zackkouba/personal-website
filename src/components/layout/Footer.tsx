export function Footer() {
  return (
    <footer className="mt-24 border-t border-secondary/20">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-8 text-sm text-secondary md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} Zack Kouba</p>
        <p>Built with React and hosted on Google Cloud.</p>
      </div>
    </footer>
  )
}
