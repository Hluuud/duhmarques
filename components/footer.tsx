import { socialLinks } from "@/lib/social"

export function Footer() {
  return (
    <footer className="border-t border-fio">
      <div className="conteiner flex flex-col items-center justify-between gap-4 py-8 min-[761px]:flex-row">
        <p className="text-center text-sm text-texto-3">
          © {new Date().getFullYear()} Luiz Eduardo Marques. Todos os direitos reservados.
        </p>
        <div className="flex gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="anel sel hover:bg-vermelho hover:text-white"
            >
              <link.icon className="size-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
