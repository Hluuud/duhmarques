"use client"

import type React from "react"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { socialLinks } from "@/lib/social"

const CONTACT_EMAIL = "luizeduardom58@gmail.com"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "sent">("idle")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const subject = `Contato pelo portfólio — ${formData.name}`
    const body = `Nome: ${formData.name}\nE-mail: ${formData.email}\n\n${formData.message}`
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    window.location.href = mailtoUrl

    setStatus("sent")
    setTimeout(() => setStatus("idle"), 8000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const campo =
    "w-full rounded-md border border-fio-forte bg-background px-4 py-3 text-base text-texto outline-none transition-colors placeholder:text-texto-3 focus:border-vermelho"

  return (
    <section id="contato" data-montagem className="border-t border-fio py-20 min-[761px]:py-28">
      <div className="conteiner grid gap-14 min-[1100px]:grid-cols-2">
        <Reveal>
          <p data-camada="texto" className="rotulo">04 / Contato</p>
          <h2 data-camada="titulo" data-ajusta="100,40" className="titulo-cond mt-4 min-[761px]:text-[80px]">
            Tem algum projeto
            <br />
            <span className="text-vermelho-texto">em mente?</span>
          </h2>
          <p data-camada="texto" className="mt-6 text-lg text-texto-2">Vamos conversar!</p>

          <ul data-duplica className="mt-10 divide-y divide-fio border-y border-fio">
            {socialLinks.map((link) => (
              <li data-camada="bloco" key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="anel group-hover:bg-vermelho group-hover:text-white">
                    <link.icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="rotulo block">{link.label}</span>
                    <span className="mt-0.5 block break-words text-sm font-semibold">{link.value}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-texto-3 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-vermelho-texto" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            data-camada="bloco"
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-fio bg-superficie p-6 min-[761px]:p-8"
          >
            <p className="text-2xl font-extrabold tracking-[-0.04em]">Me conta do seu projeto</p>
            <label className="block space-y-2 text-sm font-semibold">
              <span>Nome</span>
              <input className={campo} type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Seu nome" />
            </label>
            <label className="block space-y-2 text-sm font-semibold">
              <span>E-mail</span>
              <input className={campo} type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="seu@email.com" />
            </label>
            <label className="block space-y-2 text-sm font-semibold">
              <span>Ideia de projeto</span>
              <textarea className={`${campo} resize-none`} name="message" value={formData.message} onChange={handleChange} required rows={6} placeholder="Descreva seu projeto ou dúvida..." />
            </label>
            <button type="submit" className="botao sel w-full">
              <span>Enviar Mensagem</span>
              <ArrowUpRight className="size-4" />
            </button>

            {status === "sent" && (
              <p role="status" className="rounded-md border border-vermelho/50 bg-vermelho/10 p-4 text-center text-sm text-texto-2">
                Seu cliente de e-mail deve ter aberto com a mensagem pronta. Se não abriu, envie diretamente para{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-texto underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
