import React from "react";
import { motion } from "motion/react";
import { 
  Compass, 
  Search, 
  Layers, 
  ShieldCheck, 
  Users, 
  Calendar, 
  BookOpen, 
  Video, 
  CheckCircle2, 
  XCircle, 
  ArrowRight,
  Sparkles,
  History,
  Hammer,
  Map,
  Zap,
  Activity
} from "lucide-react";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const Section = ({ children, className = "", id }: SectionProps) => (
  <section id={id} className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}>
    <div className="max-w-5xl mx-auto">
      {children}
    </div>
  </section>
);

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  key?: React.Key;
}

const FadeIn = ({ children, delay = 0 }: FadeInProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold-500/40 selection:text-navy-950">
      {/* --- HEADLINE --- */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-950 text-white py-20 md:py-0">
        <div className="absolute inset-0 opacity-50">
          <img 
            src="https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=2000" 
            alt="Archaeology background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-950/40 to-navy-950"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl pt-20 md:pt-0">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase border border-gold-500 rounded-full text-gold-400 bg-gold-500/10 backdrop-blur-sm">
              Confraria Arqueologia do Eu
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-tight mb-8 text-white">
              A maioria das pessoas tenta mudar a própria vida por fora…
            </h1>
            <p className="text-2xl md:text-4xl lg:text-5xl font-serif italic text-gold-400 mb-10 max-w-3xl mx-auto leading-tight drop-shadow-[0_0_20px_rgba(197,160,46,0.3)]">
              …sem perceber que as raízes do que as limita estão enterradas nas camadas invisíveis da mente.
            </p>
            <p className="text-lg md:text-xl font-light text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              Uma jornada guiada para escavar essas camadas, remover condicionamentos invisíveis e reconstruir quem você realmente é.
            </p>
            <a 
              href="#oferta" 
              className="inline-flex items-center justify-center gap-2 px-8 md:px-10 py-4 md:py-5 bg-gold-500 text-navy-950 font-black rounded-2xl hover:bg-gold-400 transition-all shadow-[0_0_30px_rgba(197,160,46,0.4)] hover:shadow-[0_0_50px_rgba(197,160,46,0.6)] group transform hover:scale-105 text-lg md:text-xl"
            >
              Começar minha escavação
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </FadeIn>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-70">
          <div className="w-px h-16 bg-gradient-to-b from-gold-500 to-transparent"></div>
        </div>
      </header>

      {/* --- IDENTIFICAÇÃO DA DOR --- */}
      <Section className="bg-white border-t-4 border-gold-500">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl mb-8 leading-tight text-navy-950">
              Talvez você já tenha sentido algo assim:
            </h2>
            <ul className="space-y-6">
              {[
                "Repete padrões que já prometeu mudar",
                "Começa coisas com entusiasmo e abandona depois",
                "Sabe o que deveria fazer, mas não consegue sustentar",
                "Sente que existe algo dentro de você que trava sua evolução",
                "Carrega crenças e medos que parecem mais fortes que sua vontade"
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-gold-500 shrink-0 shadow-[0_0_10px_rgba(255,215,0,0.8)]" />
                  <p className="text-lg text-navy-900">{item}</p>
                </li>
              ))}
            </ul>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="bg-navy-950 p-8 md:p-12 border border-gold-500/20 shadow-2xl rounded-3xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
              <h3 className="text-2xl mb-6 italic text-gold-400 font-serif">E o mais frustrante…</h3>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                Mesmo tentando melhorar, parece que a vida continua voltando para os mesmos lugares.
              </p>
              <p className="text-gold-500 mb-4 uppercase text-xs font-bold tracking-widest">Isso acontece porque a maioria tenta mudar:</p>
              <div className="flex flex-nowrap gap-2 md:gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {["Comportamento", "Rotina", "Metas"].map(tag => (
                  <span key={tag} className="px-3 md:px-4 py-2 bg-navy-900 text-gold-400 rounded-lg text-[10px] md:text-sm font-bold border border-gold-500/20 whitespace-nowrap">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-8 text-white/60 italic">
                …sem antes compreender as camadas invisíveis que moldam quem elas se tornaram.
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* --- NOVA PERSPECTIVA --- */}
      <Section className="bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent"></div>
        <div className="text-center max-w-3xl mx-auto relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl mb-12 font-serif">A verdade é que sua vida atual não é um acidente.</h2>
            <p className="text-xl text-white/60 mb-16 leading-relaxed">
              Ela é resultado de camadas construídas ao longo do tempo:
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-16">
              {[
                { icon: Sparkles, label: "Crenças" },
                { icon: History, label: "Narrativas Internas" },
                { icon: Users, label: "Condicionamentos Familiares" },
                { icon: Activity, label: "Experiências Emocionais" },
                { icon: Search, label: "Interpretações da História" },
                { icon: Zap, label: "Sensação Silenciosa, poderia ser muito mais!" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-4 group">
                  <div className="w-16 h-16 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-500 bg-gold-500/5 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-500">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold text-white/70 uppercase tracking-[0.2em] group-hover:text-gold-400 transition-colors">{item.label}</span>
                </div>
              ))}
            </div>
            
            <div className="p-12 border border-gold-500/30 rounded-[3rem] bg-navy-900/50 shadow-2xl backdrop-blur-sm">
              <p className="text-lg md:text-2xl leading-relaxed italic text-gold-400 font-serif">
                "Essas camadas funcionam como estratos arqueológicos da mente. E enquanto elas não são investigadas, limpas e reorganizadas… qualquer tentativa de mudança será superficial."
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* --- APRESENTAÇÃO DA CONFRARIA --- */}
      <Section className="bg-white border-y border-gold-500/10">
        <div className="text-center mb-20">
          <FadeIn>
            <span className="text-gold-600 font-black tracking-[0.3em] text-xs uppercase mb-4 block">Apresentamos a</span>
            <h2 className="text-4xl md:text-6xl mb-6 text-navy-950 font-serif">Confraria Arqueologia do Eu</h2>
            <p className="text-xl text-navy-900 max-w-2xl mx-auto font-light">
              Uma confraria de investigação interior onde cada membro percorre jornadas estruturadas.
            </p>
          </FadeIn>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Escavar", desc: "Padrões invisíveis que ditam suas escolhas.", icon: Hammer },
            { title: "Compreender", desc: "A própria história sob uma nova luz.", icon: BookOpen },
            { title: "Dissolver", desc: "Condicionamentos que limitam seu potencial.", icon: Sparkles },
            { title: "Reconstruir", desc: "Identidade, hábitos e direção consciente.", icon: Layers }
          ].map((item, i) => (
            <div key={i}>
              <FadeIn delay={i * 0.1}>
                <div className="p-8 bg-navy-950 border border-gold-500/10 rounded-3xl shadow-xl hover:shadow-gold-500/10 hover:translate-y-[-8px] transition-all h-full text-white group">
                  <div className="w-14 h-14 bg-navy-900 rounded-2xl flex items-center justify-center text-gold-500 mb-6 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-300">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-serif mb-3 text-gold-400">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <FadeIn>
            <p className="text-2xl md:text-3xl font-serif italic text-navy-900 max-w-3xl mx-auto">
              "Aqui, desenvolvimento pessoal não é apenas inspiração. É investigação profunda e reconstrução consciente."
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* --- MECANISMO: MÉTODO ESTRATO --- */}
      <Section className="bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.1),transparent_70%)]"></div>
        </div>
        <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl mb-8 text-white font-serif">
              O Mecanismo da Transformação: <br/>
              <span className="text-gold-500">Método ESTRATO</span>
            </h2>
            <p className="text-lg text-white/80 mb-6 leading-relaxed">
              Na arqueologia, estratos são as camadas do solo onde ficam registrados os vestígios das civilizações.
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed">
              Nossa identidade é formada por camadas de experiências, crenças e interpretações que se acumulam ao longo da vida. O Método ESTRATO foi criado para investigar e reorganizar essas camadas.
            </p>
            
            <div className="space-y-4">
              {[
                { letter: "E", title: "Escavar", desc: "Revelar padrões, crenças e narrativas invisíveis." },
                { letter: "S", title: "Separar", desc: "Diferenciar essência de condicionamentos." },
                { letter: "T", title: "Tratar", desc: "Limpar sabotadores e crenças limitantes." },
                { letter: "R", title: "Restaurar", desc: "Reconstruir identidade e valores." },
                { letter: "A", title: "Alinhar", desc: "Organizar propósito e direção de vida." },
                { letter: "T", title: "Transformar", desc: "Converter consciência em novos hábitos." },
                { letter: "O", title: "Operar", desc: "Aplicar o novo eu na vida real." }
              ].map((step, i) => (
                <div key={i} className="flex gap-6 p-5 bg-navy-900/50 rounded-2xl border border-gold-500/10 hover:border-gold-500/40 transition-all group backdrop-blur-sm">
                  <span className="text-3xl font-serif font-black text-gold-500 w-8 group-hover:scale-110 transition-transform">{step.letter}</span>
                  <div>
                    <h4 className="font-bold text-white text-lg group-hover:text-gold-400 transition-colors">{step.title}</h4>
                    <p className="text-white/60">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gold-500/30 rounded-[2.5rem] blur-3xl opacity-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1509191434969-586ba05a8ae1?auto=format&fit=crop&q=80&w=1000" 
                alt="Archaeological layers" 
                className="relative rounded-[2rem] shadow-2xl border-2 border-gold-500/20"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-navy-900/95 backdrop-blur-md p-8 rounded-3xl max-w-sm hidden md:block shadow-2xl border border-gold-500/30">
                <h4 className="text-xl font-serif italic mb-3 text-gold-400">Como funciona a Confraria?</h4>
                <p className="text-sm text-white/80 leading-relaxed">
                  Jornadas mensais de 21 dias. Cada jornada investiga uma camada específica da mente. Um processo guiado de escavação interior.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* --- O QUE VOCÊ RECEBE --- */}
      <Section className="bg-white border-t border-gold-500/20">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl mb-6 text-navy-950 font-serif">O que você recebe ao entrar</h2>
            <p className="text-xl text-navy-900 font-light">Tudo o que você precisa para sua jornada de reconstrução.</p>
          </FadeIn>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Jornada de 21 dias", desc: "Uma jornada guiada todos os meses abordando uma camada diferente.", icon: Calendar },
            { title: "Conteúdos Diários", desc: "Reflexão, conceito, exercício e aplicação prática todos os dias.", icon: Zap },
            { title: "Workbook Completo", desc: "Apostila estruturada com mapas de escavação e registros.", icon: BookOpen },
            { title: "Encontro ao Vivo", desc: "Reunião mensal para aprofundamento e orientação prática.", icon: Video },
            { title: "Comunidade", desc: "Espaço de interação, troca de experiências e suporte mútuo.", icon: Users },
            { title: "Biblioteca de Jornadas", desc: "Acesso ao acervo crescente de jornadas anteriores.", icon: History }
          ].map((item, i) => (
            <div key={i}>
              <FadeIn delay={i * 0.1}>
                <div className="p-10 border border-gold-500/10 bg-navy-950/5 rounded-3xl hover:border-gold-500 hover:bg-white transition-all group shadow-sm hover:shadow-2xl hover:shadow-gold-500/5">
                  <div className="w-14 h-14 bg-navy-950 rounded-2xl flex items-center justify-center text-gold-500 mb-8 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-300">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-navy-950">{item.title}</h3>
                  <p className="text-navy-900/70 leading-relaxed text-lg">{item.desc}</p>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </Section>

      {/* --- BENEFÍCIOS --- */}
      <Section className="bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] -mb-48 -mr-48"></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl mb-16 text-center font-serif">O que você pode esperar ao participar</h2>
            <div className="space-y-6">
              {[
                "Entender por que repete certos padrões",
                "Reconhecer crenças invisíveis que moldam sua vida",
                "Dissolver sabotadores internos",
                "Reconstruir sua identidade com mais clareza",
                "Desenvolver novos hábitos e escolhas",
                "Fortalecer direção e propósito"
              ].map((benefit, i) => (
                <div key={i} className="flex gap-6 items-center p-6 border border-gold-500/10 rounded-2xl bg-navy-900/40 hover:border-gold-500/40 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0 group-hover:bg-gold-500/20 transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-gold-500" />
                  </div>
                  <span className="text-xl text-white/90 group-hover:text-white transition-colors">{benefit}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* --- PARA QUEM É / NÃO É --- */}
      <Section className="bg-white border-y border-gold-500/10">
        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn>
            <div className="p-12 bg-navy-950 rounded-[3rem] border border-gold-500/20 h-full text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gold-500/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-gold-500/10 transition-colors duration-500"></div>
              <h3 className="text-3xl font-serif mb-10 flex items-center gap-4 text-gold-400">
                <CheckCircle2 className="w-8 h-8 text-gold-500" />
                Para quem é a Confraria
              </h3>
              <ul className="space-y-6">
                {[
                  "Sentem que carregam padrões que as limitam",
                  "Querem compreender a raiz do que as trava",
                  "Buscam desenvolvimento pessoal com profundidade",
                  "Desejam reconstruir a própria vida de dentro para fora"
                ].map((item, i) => (
                  <li key={i} className="text-white/80 text-lg leading-relaxed flex gap-4">
                    <span className="text-gold-500 font-black">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="p-12 bg-navy-900/5 rounded-[3rem] border border-gold-500/10 h-full relative overflow-hidden group">
              <h3 className="text-3xl font-serif mb-10 flex items-center gap-4 text-navy-950">
                <XCircle className="w-8 h-8 text-navy-950/30" />
                Para quem NÃO é
              </h3>
              <ul className="space-y-6">
                {[
                  "Busca motivação rápida",
                  "Soluções mágicas",
                  "Fórmulas instantâneas"
                ].map((item, i) => (
                  <li key={i} className="text-navy-900/70 text-lg leading-relaxed italic flex gap-4">
                    <span className="text-navy-950/20 font-black">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-12 p-8 bg-white/5 rounded-2xl border border-gold-500/10 shadow-sm">
                <p className="text-xs text-navy-950 font-medium uppercase tracking-[0.3em] text-center leading-relaxed">
                  Aqui o processo é investigação e <br/>reconstrução em camadas.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* --- OFERTA --- */}
      <Section id="oferta" className="bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl mb-16 text-navy-950 font-serif">Torne-se um Membro</h2>
            
            <div className="bg-navy-950 p-8 md:p-16 rounded-[3rem] border border-gold-500/20 shadow-[0_40px_100px_rgba(2,8,23,0.6)] relative overflow-hidden text-white">
              <div className="absolute top-0 right-0 bg-gold-600 text-white px-8 py-2 rounded-bl-3xl text-xs font-bold tracking-[0.2em] uppercase shadow-xl">
                Membro Fundador
              </div>
              
              <h3 className="text-4xl font-serif mb-10 text-gold-400">Confraria Arqueologia do Eu</h3>
              
              <div className="grid md:grid-cols-2 gap-10 text-left mb-16">
                <ul className="space-y-5">
                  <li className="flex items-start gap-4 text-white/90 text-lg leading-tight"><CheckCircle2 className="w-6 h-6 text-gold-500 shrink-0" /> <span>Jornadas de 21 dias</span></li>
                  <li className="flex items-start gap-4 text-white/90 text-lg leading-tight"><CheckCircle2 className="w-6 h-6 text-gold-500 shrink-0" /> <span>Conteúdos diários</span></li>
                  <li className="flex items-start gap-4 text-white/90 text-lg leading-tight"><CheckCircle2 className="w-6 h-6 text-gold-500 shrink-0" /> <span>Workbook das jornadas</span></li>
                </ul>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4 text-white/90 text-lg leading-tight"><CheckCircle2 className="w-6 h-6 text-gold-500 shrink-0" /> <span>Encontro ao vivo mensal</span></li>
                  <li className="flex items-start gap-4 text-white/90 text-lg leading-tight"><CheckCircle2 className="w-6 h-6 text-gold-500 shrink-0" /> <span>Comunidade exclusiva</span></li>
                  <li className="flex items-start gap-4 text-white/90 text-lg leading-tight"><CheckCircle2 className="w-6 h-6 text-gold-500 shrink-0" /> <span>Biblioteca crescente</span></li>
                </ul>
              </div>
              
              <div className="border-t border-gold-500/10 pt-12">
                <p className="text-white/40 line-through text-xl mb-4">Valor oficial: R$ 67,40/mês</p>
                <div className="flex items-center justify-center gap-4 mb-8">
                  <span className="text-gold-500 text-3xl font-bold">R$</span>
                  <span className="text-8xl md:text-9xl font-serif font-black text-white tracking-tighter">47,60</span>
                  <span className="text-gold-500 text-3xl font-bold">/mês</span>
                </div>
                <div className="mb-12">
                  <p className="text-gold-400 font-bold text-sm md:text-base tracking-widest">
                    CONDIÇÃO ESPECIAL: MANTENHA ESSE VALOR PARA SEMPRE
                  </p>
                </div>
                
                <a 
                  href="https://pay.hotmart.com/K105169778N?off=1i5atfwm&checkoutMode=6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full md:w-auto px-8 md:px-20 py-6 md:py-8 bg-gold-500 text-navy-950 text-xl md:text-2xl font-black rounded-2xl hover:bg-gold-400 transition-all transform hover:scale-105 shadow-[0_0_50px_rgba(197,160,46,0.5)] active:scale-95 text-center"
                >
                  QUERO SER MEMBRO FUNDADOR
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* --- GARANTIA --- */}
      <Section className="bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <FadeIn>
            <div className="w-28 h-28 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-10 border border-gold-500/20 shadow-[0_0_30px_rgba(255,215,0,0.1)]">
              <ShieldCheck className="w-14 h-14 text-gold-500" />
            </div>
            <h2 className="text-4xl mb-8 text-navy-950 font-serif">Garantia Incondicional de 7 Dias</h2>
            <p className="text-xl text-navy-900 leading-relaxed mb-10 font-light">
              Você pode entrar na confraria, acessar os conteúdos iniciais e explorar a experiência. Se dentro de 7 dias perceber que essa jornada não faz sentido para você, basta solicitar o cancelamento e seu investimento será devolvido.
            </p>
            <p className="text-gold-600 font-black tracking-[0.4em] text-xs uppercase bg-gold-500/5 py-3 px-8 rounded-full inline-block border border-gold-500/10">
              SEM RISCO. SEM BUROCRACIA.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* --- FAQ --- */}
      <Section className="bg-navy-950 text-white border-y border-gold-500/10">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl mb-6 font-serif">Dúvidas Frequentes</h2>
            <p className="text-xl text-white/50 font-light">Tudo o que você precisa saber antes de começar.</p>
          </FadeIn>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-6">
          {[
            { 
              q: "Preciso de muito tempo por dia?", 
              a: "Não. O método foi desenhado para pessoas ocupadas. As pílulas diárias levam de 10 a 15 minutos para serem consumidas e aplicadas na sua rotina." 
            },
            { 
              q: "O acesso às jornadas é imediato?", 
              a: "Sim! Assim que sua inscrição for confirmada pela Hotmart, você recebe os dados de acesso por e-mail e já pode iniciar sua primeira escavação." 
            },
            { 
              q: "Como funciona a renovação da assinatura?", 
              a: "A Confraria funciona como um serviço de assinatura mensal. A renovação é automática, mas você tem total controle para cancelar quando desejar." 
            },
            { 
              q: "Existe suporte para dúvidas?", 
              a: "Sim. Além da nossa comunidade exclusiva de membros, temos suporte técnico e pedagógico para garantir que sua jornada seja fluida." 
            },
            { 
              q: "A garantia de 7 dias é real?", 
              a: "Totalmente. Se por qualquer motivo você sentir que a Confraria não é para você, basta solicitar o reembolso dentro do prazo de 7 dias diretamente na Hotmart." 
            }
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="p-8 bg-navy-900/50 border border-gold-500/10 rounded-3xl hover:border-gold-500/30 transition-all group">
                <h3 className="text-xl font-bold mb-4 text-gold-400 group-hover:text-gold-500 transition-colors flex gap-4 items-start">
                  <span className="text-gold-500/30 font-serif text-2xl">?</span>
                  {item.q}
                </h3>
                <p className="text-white/60 leading-relaxed pl-8">{item.a}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* --- ÚLTIMA REFLEXÃO --- */}
      <Section className="bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=2000" 
            alt="Archaeology background footer" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-navy-950/90"></div>
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl mb-12 font-serif italic text-gold-400">
              A maioria das pessoas passa a vida tentando mudar apenas o que aparece na superfície.
            </h2>
            <p className="text-2xl text-white/60 mb-16 leading-relaxed">
              Mas aquilo que realmente molda a vida costuma estar enterrado.
            </p>
            <div className="p-12 bg-navy-900/80 backdrop-blur-md rounded-[3rem] mb-20 border border-gold-500/20 shadow-2xl">
              <p className="text-3xl font-serif mb-10 text-gold-500">A pergunta é:</p>
              <p className="text-2xl text-white mb-6">Você vai continuar convivendo com essas camadas invisíveis…</p>
              <p className="text-3xl md:text-5xl font-serif font-black text-gold-500 italic tracking-tight">ou está pronto para começar a escavá-las?</p>
            </div>
            
            <div className="space-y-12">
              <h3 className="text-4xl md:text-6xl font-serif leading-tight text-white">Entre agora na <br/><span className="text-gold-500">Confraria Arqueologia do Eu</span></h3>
              <p className="text-xl text-white/50 max-w-xl mx-auto">Comece sua primeira escavação e descubra o que realmente está moldando sua vida.</p>
              <a 
                href="https://pay.hotmart.com/K105169778N?off=1i5atfwm&checkoutMode=6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full md:w-auto px-8 md:px-20 py-8 md:py-10 bg-gold-500 text-navy-950 text-2xl md:text-3xl font-black rounded-2xl hover:bg-gold-400 transition-all shadow-[0_0_60px_rgba(197,160,46,0.6)] transform hover:scale-105 active:scale-95 text-center"
              >
                TORNAR-SE MEMBRO FUNDADOR
              </a>
              <div className="flex flex-col items-center gap-2">
                <p className="text-gold-500 font-black text-2xl tracking-widest">R$ 47,60/mês</p>
                <p className="text-white/30 text-xs uppercase tracking-[0.3em]">Valor vitalício para fundadores</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      <footer className="py-20 text-center text-white/30 text-sm border-t border-gold-500/10 bg-navy-950">
        <p className="mb-6">© {new Date().getFullYear()} Confraria Arqueologia do Eu. Todos os direitos reservados.</p>
        <div className="flex justify-center gap-10 text-xs font-bold uppercase tracking-[0.3em]">
          <a href="#" className="hover:text-gold-500 transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-gold-500 transition-colors">Privacidade</a>
        </div>
      </footer>
    </div>
  );
}
