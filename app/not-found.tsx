import Link from "next/link"
import { Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="space-y-6 text-center">
        <h1 className="font-cond text-[160px] leading-none text-vermelho-texto">404</h1>
        <h2 className="titulo-grot">Página não encontrada</h2>
        <p className="mx-auto max-w-md text-texto-2">A página que você está procurando não existe ou foi movida.</p>
        <Link href="/" className="botao sel">
          <Home className="size-4" />
          <span>Voltar ao Início</span>
        </Link>
      </div>
    </div>
  )
}
