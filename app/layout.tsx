import type React from "react"
import type { Metadata } from "next"
import { Anton, Caveat, Manrope } from "next/font/google"
import "./globals.css"

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" })
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" })
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" })

const siteUrl = "https://duhmarques.vercel.app"

const title = "Luiz Eduardo Marques | Automação & DevOps"
const description =
  "Portfólio de Luiz Eduardo Marques — profissional de tecnologia especializado em automação de processos, DevOps, infraestrutura, observabilidade e IoT para Indústria 4.0."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Luiz Eduardo Marques",
  },
  description,
  keywords: [
    "automação de processos",
    "DevOps",
    "infraestrutura de TI",
    "observabilidade",
    "IoT",
    "Indústria 4.0",
    "Docker",
    "Kubernetes",
    "Node-RED",
    "n8n",
    "Python",
    "Ansible",
    "Terraform",
    "Zabbix",
    "Grafana",
  ],
  authors: [{ name: "Luiz Eduardo Marques", url: siteUrl }],
  creator: "Luiz Eduardo Marques",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Luiz Eduardo Marques",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  generator: "duhmarques",
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Luiz Eduardo Marques",
  url: siteUrl,
  email: "mailto:luizeduardom58@gmail.com",
  jobTitle: "Especialista em Automação e DevOps",
  sameAs: [
    "https://github.com/Hluuud",
    "https://www.linkedin.com/in/luiz-eduardo-marques/",
    "https://www.instagram.com/duuh__marques/",
  ],
  knowsAbout: [
    "Automação de Processos",
    "DevOps",
    "Infraestrutura de TI",
    "Observabilidade",
    "IoT",
    "Indústria 4.0",
  ],
}

// false = o site abre montado, sem agentes e sem a barra
const COM_AGENTES = true

const decideEnxame = `(function(){
  if (!${COM_AGENTES} || location.pathname !== "/" || /[?&]pronto/.test(location.search) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var h = document.documentElement;
  h.classList.add("monta");
  setTimeout(function(){ if (!h.classList.contains("enxame")) h.classList.remove("monta") }, 5000);
})()`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`dark ${anton.variable} ${caveat.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: decideEnxame }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
