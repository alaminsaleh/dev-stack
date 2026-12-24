import Brand from './Brand.jsx'

const socials = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'Twitter', href: 'https://twitter.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

const groups = [
  { title: 'Product', links: ['Home', 'Technologies', 'Projects'] },
  { title: 'Company', links: ['About', 'Contact', 'Careers'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of Service'] },
]

const targets = { Home: '#home', Technologies: '#technologies', Projects: '#your-stack' }

export default function Footer() {
  return (
    <footer id="about" className="bg-slate-50">
      <div className="bg-brand h-1" />
      <div className="mx-auto max-w-[1248px] px-4 pt-14 pb-10">
        <div id="contact" className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <Brand />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              Curated tools, technologies, and resources for developers building modern software.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:bg-brand rounded-full border border-slate-200 bg-white px-4 py-1.5 transition hover:-translate-y-0.5 hover:border-transparent hover:text-white hover:shadow-md"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-bold tracking-wide uppercase">{group.title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-500">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href={targets[link] ?? '#'} className="hover:text-brand inline-block transition-transform hover:translate-x-1">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-8 text-sm text-slate-400 sm:flex-row">
          <p>© 2026 Dev Stack. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand">Privacy</a>
            <a href="#" className="hover:text-brand">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}