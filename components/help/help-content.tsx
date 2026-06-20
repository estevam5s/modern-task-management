"use client"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, BookOpen, Video, MessageCircle, Mail } from "lucide-react"

const helpCategories = [
  {
    icon: BookOpen,
    title: "Documentação",
    description: "Acesse nossos guias e tutoriais completos",
    color: "bg-blue-500",
  },
  { icon: Video, title: "Tutoriais em vídeo", description: "Assista a guias em vídeo passo a passo", color: "bg-purple-500" },
  {
    icon: MessageCircle,
    title: "Fórum da comunidade",
    description: "Conecte-se com outros usuários e tire dúvidas",
    color: "bg-green-600",
  },
  { icon: Mail, title: "Falar com o suporte", description: "Receba ajuda da nossa equipe de suporte", color: "bg-amber-500" },
]

const faqs = [
  {
    question: "Como crio um novo projeto?",
    answer: "Clique no botão 'Novo projeto' no painel para criar um novo projeto.",
  },
  {
    question: "Posso convidar membros da equipe?",
    answer: "Sim, vá até a página Equipe e clique em 'Adicionar membro' para convidar.",
  },
  {
    question: "Como acompanho o tempo nas tarefas?",
    answer: "Use o widget de Controle de tempo no painel para começar a cronometrar.",
  },
  {
    question: "Posso exportar meus dados?",
    answer: "Sim, exporte seus dados na página Configurações, em Gerenciamento de dados.",
  },
]

export function HelpContent() {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Buscar ajuda..." className="pl-10 h-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {helpCategories.map((category, index) => (
          <Card
            key={category.title}
            className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer animate-slide-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${category.color}`}>
                <category.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{category.title}</h3>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-lg mb-6">Perguntas frequentes</h3>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="p-4 rounded-lg border border-border hover:bg-secondary transition-all duration-300 animate-slide-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <h4 className="font-medium mb-2">{faq.question}</h4>
              <p className="text-sm text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
