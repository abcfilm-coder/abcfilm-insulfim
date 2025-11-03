import { HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQSection() {
  const faqs = [
    {
      question: 'Qual a durabilidade das películas?',
      answer: 'Nossas películas têm garantia de fábrica que varia de 5 a 10 anos, dependendo da linha escolhida. A linha Nano Cerâmica, por exemplo, possui garantia de 10 anos. Com manutenção adequada, as películas podem durar ainda mais tempo mantendo suas propriedades.'
    },
    {
      question: 'As películas bloqueiam a luminosidade natural?',
      answer: 'Não! Nossas películas são projetadas para bloquear o calor e os raios UV prejudiciais, mas mantêm até 70% da luminosidade natural. Você terá um ambiente mais confortável termicamente sem perder a claridade.'
    },
    {
      question: 'Quanto tempo leva a instalação?',
      answer: 'O tempo de instalação varia conforme o tamanho e complexidade do projeto. Para ambientes residenciais pequenos, geralmente leva de 2 a 4 horas. Projetos comerciais maiores podem levar de 1 a 3 dias. Fazemos uma avaliação prévia e informamos o prazo exato.'
    },
    {
      question: 'As películas podem ser aplicadas em qualquer tipo de vidro?',
      answer: 'Sim! Nossas películas podem ser aplicadas em vidros comuns, temperados, laminados e até em box de banheiro. Nossos técnicos avaliam o tipo de vidro e recomendam a película mais adequada para cada situação.'
    },
    {
      question: 'Qual a economia de energia que posso ter?',
      answer: 'A economia varia conforme o tipo de película e as condições do ambiente, mas nossos clientes relatam redução de até 80% no calor e economia de 30% a 50% no consumo de ar-condicionado. O investimento se paga em poucos anos.'
    },
    {
      question: 'As películas protegem contra assaltos?',
      answer: 'Sim! Nossas películas de segurança mantêm os estilhaços de vidro presos em caso de quebra, dificultando invasões e protegendo contra acidentes. Elas não impedem completamente a quebra, mas aumentam significativamente o tempo e esforço necessários para romper o vidro.'
    },
    {
      question: 'É possível remover a película depois de instalada?',
      answer: 'Sim, as películas podem ser removidas sem danificar o vidro. O processo deve ser feito por profissionais para garantir que não haja resíduos de cola ou danos à superfície. Isso é especialmente útil em imóveis alugados.'
    },
    {
      question: 'Vocês atendem em quais regiões?',
      answer: 'Atendemos toda a região do ABC Paulista, Grande São Paulo e cidades próximas. Para projetos maiores, podemos avaliar atendimento em outras regiões. Entre em contato para verificar a disponibilidade na sua área.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-primary-dark">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-accent-orange/10 rounded-full flex items-center justify-center">
                <HelpCircle className="w-8 h-8 text-accent-orange" />
              </div>
            </div>
            <span className="section-subtitle text-accent-orange">FAQ</span>
            <h2 className="section-title text-white mt-4 mb-6">
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-gray-300">
              Tire suas dúvidas sobre nossas películas e serviços
            </p>
          </div>

          {/* Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-primary-dark/50 rounded-2xl border-2 border-white/10 px-6 hover:border-accent-orange/50 transition-colors"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-lg font-bold text-white pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* CTA */}
          <div className="text-center mt-12 p-8 bg-gradient-to-r from-primary-dark/50 to-accent-orange/10 rounded-2xl border border-white/10">
            <p className="text-lg text-gray-300 mb-4">
              Não encontrou a resposta que procurava?
            </p>
            <p className="text-gray-300">
              Entre em contato conosco pelo telefone{' '}
              <a href="tel:+5511978868473" className="text-accent-orange font-bold hover:underline">
                (11) 97886-8473
              </a>
              {' '}ou pelo e-mail{' '}
              <a href="mailto:abcfilm@peliculadecontrolesolar.com.br" className="text-accent-orange font-bold hover:underline">
                abcfilm@peliculadecontrolesolar.com.br
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
