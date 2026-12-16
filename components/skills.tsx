"use client"

import { Reveal } from "@/components/reveal"
import {
  Cpu,
  Network,
  Cloud,
  Server,
  Shield,
  GitBranch,
  Terminal,
  Database,
  Brain,
  Boxes,
  Bot,
  Settings,
  Container,
  Code,
  BarChart3,
  Github,
  Lock,
  Zap,
  FileCode,
  Wifi,
  Camera,
  LineChart,
} from "lucide-react"

const skillCategories = [
  {
    title: "Infraestrutura & Cloud",
    icon: <Server className="w-5 h-5" />,
    skills: [
      { name: "Docker & Kubernetes", icon: <Container className="w-5 h-5" />, level: "core" as const },
      { name: "Linux & Windows Server", icon: <Terminal className="w-5 h-5" />, level: "core" as const },
      { name: "Azure & ADDS", icon: <Cloud className="w-5 h-5" />, level: "core" as const },
      { name: "VMs & Containers", icon: <Boxes className="w-5 h-5" />, level: "core" as const },
      { name: "Nginx", icon: <Network className="w-5 h-5" />, level: "advanced" as const },
      { name: "Traefik", icon: <Lock className="w-5 h-5" /> },
    ],
  },
  {
    title: "Automação",
    icon: <Bot className="w-5 h-5" />,
    skills: [
      { name: "Node-RED", icon: <Network className="w-5 h-5" />, level: "core" as const },
      { name: "N8N", icon: <GitBranch className="w-5 h-5" />, level: "core" as const },
      { name: "MQTT", icon: <Server className="w-5 h-5" />, level: "core" as const },
      { name: "Power Automate", icon: <Cpu className="w-5 h-5" />, level: "advanced" as const },
      { name: "Ladder", icon: <Bot className="w-5 h-5" /> },
      { name: "Langchain", icon: <Settings className="w-5 h-5" /> },
    ],
  },
  {
    title: "Segurança & Redes",
    icon: <Shield className="w-5 h-5" />,
    skills: [
      { name: "Firewall", icon: <Shield className="w-5 h-5" />, level: "core" as const },
      { name: "VLANs & VPNs", icon: <Lock className="w-5 h-5" />, level: "core" as const },
      { name: "Segmentação de redes", icon: <Wifi className="w-5 h-5" />, level: "advanced" as const },
      { name: "Modelo OSI", icon: <Server className="w-5 h-5" /> },
      { name: "CFTV", icon: <Camera className="w-5 h-5" /> },
    ],
  },
  {
    title: "Dados & IA",
    icon: <Brain className="w-5 h-5" />,
    skills: [
      { name: "RAG", icon: <Cloud className="w-5 h-5" />, level: "core" as const },
      { name: "Chatbots", icon: <Database className="w-5 h-5" />, level: "core" as const },
      { name: "MCP Server", icon: <BarChart3 className="w-5 h-5" />, level: "core" as const },
      { name: "Machine Learning", icon: <Brain className="w-5 h-5" />, level: "advanced" as const },
      { name: "Banco de dados", icon: <Database className="w-5 h-5" />, level: "advanced" as const },
      { name: "Regressão & Modelagem", icon: <LineChart className="w-5 h-5" /> },
    ],
  },
  {
    title: "Programação & Scripts",
    icon: <Code className="w-5 h-5" />,
    skills: [
      { name: "FastAPI", icon: <Network className="w-5 h-5" />, level: "core" as const },
      { name: "Python", icon: <Code className="w-5 h-5" />, level: "advanced" as const },
      { name: "PowerShell", icon: <Zap className="w-5 h-5" />, level: "advanced" as const },
      { name: "JavaScript", icon: <GitBranch className="w-5 h-5" /> },
      { name: "Bash", icon: <Terminal className="w-5 h-5" /> },
    ],
  },
  {
    title: "Softwares & Gestão",
    icon: <Github className="w-5 h-5" />,
    skills: [
      { name: "Grafana", icon: <BarChart3 className="w-5 h-5" />, level: "core" as const },
      { name: "Zabbix", icon: <Shield className="w-5 h-5" />, level: "core" as const },
      { name: "Git & GitHub", icon: <Github className="w-5 h-5" />, level: "advanced" as const },
      { name: "Terraform", icon: <Database className="w-5 h-5" />, level: "advanced" as const },
      { name: "Ansible", icon: <FileCode className="w-5 h-5" /> },
    ],
  },
]

const tiers = {
  core: { width: "92%", bar: "bg-vermelho", text: "font-semibold text-texto" },
  advanced: { width: "80%", bar: "bg-vermelho/70", text: "font-medium text-texto" },
  standard: { width: "55%", bar: "bg-vermelho/40", text: "font-medium text-texto-2" },
}

export function Skills() {
  return (
    <section id="skills" data-montagem className="border-t border-fio py-20 min-[761px]:py-28">
      <div className="conteiner">
        <Reveal>
          <p data-camada="texto" className="rotulo">02 / Habilidades & Ferramentas</p>
          <h2 data-camada="titulo" className="titulo-cond mt-4">
            Tecnologias e competências
            <br />
            <span className="text-vermelho-texto">que domino</span>
            <span className="pq" />
          </h2>
        </Reveal>

        <div data-duplica className="mt-12 grid gap-px overflow-hidden rounded-xl border border-fio bg-fio min-[761px]:grid-cols-2 min-[1100px]:grid-cols-3">
          {skillCategories.map((category) => (
            <div data-camada="bloco" key={category.title} className="bg-background p-6">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="anel">{category.icon}</span>
                  <div>
                    <h3 className="text-base font-extrabold tracking-[-0.02em]">{category.title}</h3>
                    <p className="text-xs text-texto-3">{category.skills.length} ferramentas</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-4">
                  {category.skills.map((skill) => {
                    const level = "level" in skill ? skill.level : undefined
                    const tier = tiers[level ?? "standard"]
                    return (
                      <li key={skill.name}>
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <span className={`flex items-center gap-2.5 text-sm ${tier.text}`}>
                            <span className="text-vermelho-texto">{skill.icon}</span>
                            {skill.name}
                          </span>
                          {level === "core" && (
                            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-vermelho-texto">
                              Principal
                            </span>
                          )}
                        </div>
                        <div className="h-1 overflow-hidden rounded-full bg-fio">
                          <div className={`h-full rounded-full ${tier.bar}`} style={{ width: tier.width }} />
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
