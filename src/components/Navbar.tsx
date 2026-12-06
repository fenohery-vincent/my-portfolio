const links = ['Home', 'About', 'Journey', 'Projects', 'Skills', 'Contact']

function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-plum px-6 py-4 text-xs uppercase tracking-widest">
      <div>
        <p className="text-snow">Yami Adin</p>
        <p className="text-lavender/70">Student & Aspiring Developer</p>
      </div>

      <nav className="hidden gap-8 md:flex">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} className="text-lavender hover:text-snow">
            {link}
          </a>
        ))}
      </nav>

      <p className="text-lavender">Open to opportunities ✦</p>
    </header>
  )
}

export default Navbar
