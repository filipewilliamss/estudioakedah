import consultoriasImg from "@/assets/svc-consultorias.jpg";
import socialMediaAsset from "@/assets/capa-gestao-redes-sociais.jpg.asset.json";
import videosEmLoteImg from "@/assets/svc-videos-em-lote.png";
import trafegoPagoImg from "@/assets/svc-trafego-pago.png";
import cursosImg from "@/assets/svc-cursos.png";
import infraImg from "@/assets/svc-infraestrutura.jpg";
import sonoplastiaImg from "@/assets/svc-sonoplastia.jpg";
import identidadeVisualImg from "@/assets/services-bg/identidade-visual.jpg";
import personalBrandingImg from "@/assets/services-bg/personal-branding.jpg";
import manualMarcaImg from "@/assets/services-bg/manual-logo-marca.jpg";
import apresentacoesImg from "@/assets/services-bg/apresentacoes-comerciais.jpg";
import sistemasSitesImg from "@/assets/services-bg/sistemas-e-sites.jpg";
import treinamentosImg from "@/assets/services-bg/treinamentos.jpg";

export interface ServiceBlockItem {
  title: string;
  description: string;
}

export interface AkedahService {
  id: string;
  slug: string;
  number: string;
  name: string;
  /** Short label used on cards */
  tagline: string;
  eyebrow: string;
  /** Hero headline split in lines */
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  image: string;
  /** bullets shown on the home cards */
  highlights: string[];
  problemTitle: string;
  problems: ServiceBlockItem[];
  processTitle: string;
  process: ServiceBlockItem[];
  deliverablesTitle: string;
  deliverables: ServiceBlockItem[];
  fitTitle: string;
  fit: ServiceBlockItem[];
  stats: { value: string; label: string }[];
  testimonial: { quote: string; name: string; role: string };
  ctaTitle: string;
  ctaText: string;
}

export const services: AkedahService[] = [
  {
    id: "consultorias",
    slug: "consultorias",
    number: "01",
    name: "Consultorias/\nTreinamentos",
    tagline: "Estratégia comercial e de marketing para destravar o crescimento.",
    eyebrow: "Consultoria Estratégica",
    heroTitle: "Consultoria para",
    heroHighlight: "crescer.",
    heroSubtitle: "Análise profunda e plano de ação para empresas que precisam de direção clara.",
    image: consultoriasImg,
    highlights: [
      "Auditoria 360 do marketing",
      "Revisão do funil de vendas",
      "Definição de canais de tração",
      "Setup de métricas (KPIs)",
      "Mentoria direta com fundadores",
    ],
    problemTitle: "Onde o crescimento travou?",
    problems: [
      { title: "Estagnação", description: "O faturamento não sobe há meses e você não sabe o porquê." },
      { title: "Desperdício", description: "Investimento em marketing sem retorno claro." },
      { title: "Caos comercial", description: "Vendas acontecem por acaso, sem processo repetível." },
      { title: "Falta de visão", description: "Você está no operacional e não consegue olhar o futuro." },
    ],
    processTitle: "Método Consultivo",
    process: [
      { title: "Diagnóstico", description: "Raio-x completo da operação atual." },
      { title: "Planejamento", description: "Desenho da nova estratégia e metas." },
      { title: "Implementação", description: "Acompanhamento da execução do plano." },
      { title: "Ajuste fino", description: "Otimização com base nos primeiros dados." },
    ],
    deliverablesTitle: "Entregáveis estratégicos",
    deliverables: [
      { title: "Roadmap de execução", description: "Passo a passo do que fazer nos próximos 90 dias." },
      { title: "Playbook de vendas", description: "Documentação do seu novo processo comercial." },
      { title: "Relatório de oportunidades", description: "Onde estão os ganhos rápidos para sua empresa." },
      { title: "Acesso direto", description: "Canal aberto para dúvidas estratégicas." },
    ],
    fitTitle: "É para você se...",
    fit: [
      { title: "Fatura > R$100k/mês", description: "Já tem operação e quer eficiência." },
      { title: "Tem time de execução", description: "Precisa de cabeça estratégica, não braço." },
      { title: "Busca escala", description: "Quer sair do 'eu-preendedorismo'." },
    ],
    stats: [
      { value: "3.5x", label: "ROI médio observado" },
      { value: "+50", label: "empresas mentoradas" },
      { value: "90 dias", label: "ciclo inicial de aceleração" },
    ],
    testimonial: {
      quote: "A consultoria nos deu o norte que faltava. Em 3 meses, dobramos nossa geração de leads qualificados.",
      name: "João Paulo",
      role: "CEO Tech Startup",
    },
    ctaTitle: "Destrave seu faturamento hoje.",
    ctaText: "Agende uma sessão estratégica gratuita.",
  },
  {
    id: "social-media",
    slug: "social-media",
    number: "02",
    name: "Gestão de redes sociais",
    tagline: "Conteúdo com intenção comercial, pensado para gerar leads e conversas qualificadas.",
    eyebrow: "Social Media Comercial",
    heroTitle: "Conteúdo que gera",
    heroHighlight: "reuniões.",
    heroSubtitle:
      "Seu social media precisa mover o comercial, não só publicar. Medimos em leads e reuniões geradas, não em curtidas.",
    image: socialMediaAsset.url,
    highlights: [
      "Mapeamento do ICP e da jornada de compra",
      "Calendário editorial mensal",
      "Criação de conteúdo e artes",
      "Publicação e gestão das redes",
      "Relatório de leads e oportunidades geradas",
    ],
    problemTitle: "Faz sentido para você se...",
    problems: [
      {
        title: "Você fatura entre R$200K e R$500K por mês",
        description: "Tem operação estruturada e quer usar o conteúdo para escalar o comercial.",
      },
      {
        title: "Seu time comercial reclama de falta de leads",
        description: "O produto é bom, o serviço funciona. As pessoas certas simplesmente não chegam até você.",
      },
      {
        title: "Paga social media e não sabe o que gerou",
        description: "Relatório de alcance e engajamento, mas nenhuma venda conectada ao canal.",
      },
      {
        title: "Margem apertada, cada real precisa retornar",
        description: "Sem espaço para investimento sem retorno mensurável.",
      },
      {
        title: "Quer conteúdo que posicione, não só que publique",
        description: "A diferença entre aparecer e ser encontrado pelo cliente certo está na estratégia.",
      },
    ],
    processTitle: "Como funciona",
    process: [
      {
        title: "Leitura comercial",
        description: "Entendemos seu ciclo de venda e perfil de cliente antes de produzir qualquer conteúdo.",
      },
      {
        title: "Estratégia e aprovação",
        description:
          "Apresentamos o calendário e os objetivos de cada publicação. Você aprova antes de qualquer entrega.",
      },
      {
        title: "Execução e medição",
        description:
          "Publicamos, monitoramos e entregamos relatório mensal focado em leads e reuniões. Ajustamos todo mês.",
      },
    ],
    deliverablesTitle: "O que você recebe",
    deliverables: [
      {
        title: "Estratégia de conteúdo",
        description: "Planejamento baseado no seu processo de venda. Cada peça serve ao comercial.",
      },
      {
        title: "Calendário editorial mensal",
        description: "Você sabe o que vai ao ar, quando e com qual objetivo comercial.",
      },
      {
        title: "Criação de conteúdo",
        description: "Copy, arte e roteiro produzidos internamente. Identidade alinhada ao seu posicionamento.",
      },
      {
        title: "Publicação e gestão",
        description: "Agendamento, publicação e monitoramento. Você foca na operação.",
      },
      {
        title: "Captação de leads no canal",
        description: "CTA estratégico em cada publicação. O conteúdo convida o prospecto certo a dar o próximo passo.",
      },
      {
        title: "Relatório de leads e reuniões",
        description: "Sem relatório de alcance. Só o que importa: leads chegados e reuniões geradas.",
      },
    ],
    fitTitle: "Sem métricas de vaidade",
    fit: [
      {
        title: "Foco em oportunidade real",
        description: "Tudo o que seu comercial precisa, sem indicadores que não viram receita.",
      },
      {
        title: "Consultoria de processos incluída",
        description: "A leitura do processo comercial está embutida na contratação, não é vendida à parte.",
      },
    ],
    stats: [
      { value: "R$132K", label: "déficit revertido em 8 meses com conteúdo posicionado" },
      { value: "30 dias", label: "para a primeira reunião qualificada gerada pelo canal" },
      { value: "5+ anos", label: "de mercado em estratégia comercial" },
    ],
    testimonial: {
      quote:
        "Antes eu tinha social media que publicava todo dia. Não chegava nenhum lead pelo canal. Depois que a Akedah entrou, a primeira reunião qualificada veio em menos de 30 dias. Hoje o conteúdo é parte do nosso funil.",
      name: "Márcio A.",
      role: "Diretor Comercial, setor de serviços B2B",
    },
    ctaTitle: "Chega de social media que não fecha negócio.",
    ctaText: "Uma conversa direta sobre o que faz sentido para a sua empresa.",
  },
  {
    id: "videos-em-lote",
    slug: "videos-em-lote",
    number: "03",
    name: "Sessão de vídeos",
    tagline: "Pauta, gravação e edição para transformar uma sessão mensal em presença constante.",
    eyebrow: "Sessões de Vídeo em Lote",
    heroTitle: "Grave uma vez. Apareça por",
    heroHighlight: "1 mês.",
    heroSubtitle: "Uma sessão mensal de gravação. Conteúdo publicado toda semana. Você aparece, a equipe faz o resto.",
    image: videosEmLoteImg,
    highlights: [
      "Pauta estratégica com foco em generation de leads",
      "Direção e gravação em set profissional",
      "Edição profissional com identidade visual",
      "Legendas e adaptações por formato",
      "Programação e publicação nas redes",
    ],
    problemTitle: "Quem some das redes não some por falta de vontade",
    problems: [
      {
        title: "A agenda não perdoa",
        description:
          "Entre atendimentos, reuniões e gestão da equipe, gravar um vídeo passa direto para o final da fila, toda semana.",
      },
      {
        title: "Postar uma vez não basta",
        description:
          "Consistência é o que transforma presença digital em resultado comercial. Aparecer esporadicamente não cria autoridade.",
      },
      {
        title: "Produzir consome mais do que parece",
        description:
          "Pauta, gravação, edição, legenda, publicação. São horas que você não tem para dar a algo que não é o seu negócio principal.",
      },
      {
        title: "O conteúdo precisa vender, não só aparecer",
        description:
          "Views sem estratégia comercial são vaidade. O que importa é conteúdo que atrai o cliente certo e move a conversa para o fechamento.",
      },
    ],
    processTitle: "Quatro etapas. Uma gravação. Um mês no ar.",
    process: [
      {
        title: "Pauta estratégica",
        description: "Temas definidos com base no seu mercado e no que gera resultado comercial.",
      },
      {
        title: "Sessão de gravação",
        description: "Você aparece. Nós conduzimos roteiro, direção e gravação do mês.",
      },
      {
        title: "Edição profissional",
        description: "Corte, trilha, legendas e identidade visual. Cada vídeo pronto para publicar.",
      },
      {
        title: "Publicação e acompanhamento",
        description: "Programamos, publicamos e enviamos relatório mensal. Zero prazo na sua cabeça.",
      },
    ],
    deliverablesTitle: "Tudo que precisa. Nada que sobra.",
    deliverables: [
      {
        title: "Pautas mensais",
        description:
          "Temas definidos com estratégia comercial. Cada pauta tem objetivo claro: atrair, educar ou converter o cliente certo.",
      },
      {
        title: "Gravação mensal em lote",
        description: "Estrutura para gravar o conteúdo do mês em uma sessão objetiva.",
      },
      {
        title: "Edição profissional",
        description: "Cortes, trilha, identidade visual e ritmo. Sem parecer improviso amador.",
      },
      {
        title: "Legendas e acessibilidade",
        description: "Legendas revisadas manualmente. Conteúdo que funciona com e sem som.",
      },
      {
        title: "Programação e publicação",
        description: "Calendário editorial executado por nós. Nenhum prazo na sua cabeça.",
      },
      {
        title: "Relatório de performance",
        description: "Dados mensais objetivos: alcance, engajamento e o que importa para o seu comercial.",
      },
    ],
    fitTitle: "Você tem algo a dizer. Não tem tempo de produzir.",
    fit: [
      {
        title: "Médicos e profissionais de saúde",
        description: "Agenda cheia e um público que confia em quem aparece com consistência.",
      },
      {
        title: "Advogados e escritórios jurídicos",
        description: "Conteúdo que educa o cliente antes da consulta e posiciona o escritório como referência.",
      },
      {
        title: "Contadores e consultores financeiros",
        description: "Temas técnico-práticos que geram confiança e diferenciam no mercado.",
      },
      {
        title: "Empresários com equipe e operação",
        description: "Empresas que querem presença digital proporcional ao tamanho do negócio.",
      },
    ],
    stats: [
      { value: "1", label: "sessão mensal com direção e roteiro" },
      { value: "30+", label: "dias de conteúdo planejado por ciclo mensal" },
      { value: "0", label: "horas extras do cliente com produção semanal" },
    ],
    testimonial: {
      quote:
        "Eu nunca tinha conseguido manter uma presença consistente nas redes. Com a Akedah gravei uma vez no mês e meu Instagram seguiu com conteúdo toda semana. Os pacientes começaram a chegar já me conhecendo.",
      name: "Dra. Fernanda Costa",
      role: "Médica, Clínica Médica",
    },
    ctaTitle: "Grave uma vez. Apareça o mês inteiro.",
    ctaText: "Um serviço mensal para manter presença sem encaixar gravação toda semana na agenda.",
  },
  {
    id: "trafego-pago",
    slug: "trafego-pago",
    number: "04",
    name: "Gestão de Tráfego pago",
    tagline: "Campanhas para ampliar uma operação que já sabe vender e precisa de mais demanda.",
    eyebrow: "Meta Ads + Google Ads",
    heroTitle: "Tráfego pago que realmente",
    heroHighlight: "converte.",
    heroSubtitle:
      "Campanhas, criativos e acompanhamento para gerar demanda com clareza do que acontece depois do clique.",
    image: trafegoPagoImg,
    highlights: [
      "Auditoria do processo comercial antes dos anúncios",
      "Gestão de campanhas Meta Ads e Google Ads",
      "Criação de criativos e copys",
      "Relatórios reais com métricas de resultado",
      "Otimização contínua das campanhas",
    ],
    problemTitle: "Por que a maioria dos anúncios não converte",
    problems: [
      {
        title: "Sem processo comercial",
        description:
          "O anúncio traz o lead. O lead chega. Não tem quem responda rápido, não tem roteiro, não tem follow-up. O tráfego funciona, a venda não.",
      },
      {
        title: "Oferta errada no anúncio",
        description:
          "O negócio sabe o que vende, mas não sabe como comunicar de forma que pare o scroll. A oferta existe, mas não é clara para quem está lá fora.",
      },
      {
        title: "Público mal segmentado",
        description:
          "Anúncios para todo mundo convertem para ninguém. Sem definir o cliente ideal, o algoritmo queima verba com quem nunca vai comprar.",
      },
      {
        title: "Sem acompanhamento real",
        description:
          "Gestão de tráfego não é subir campanha e esperar. É otimizar semana a semana com base em dados, sem isso o dinheiro some devagar.",
      },
    ],
    processTitle: "Primeiro estrutura. Depois tráfego.",
    process: [
      {
        title: "Leitura do funil comercial",
        description: "Entendemos como os leads chegam, quem atende e onde a conversão costuma travar.",
      },
      {
        title: "Estruturação e alinhamento",
        description:
          "Com o processo revisado, definimos oferta, público, canais e metas realistas. Cada real investido tem destino claro.",
      },
      {
        title: "Gestão e escala com dados",
        description:
          "Campanhas no ar, acompanhamento semanal, otimizações constantes. O que funciona escala. O que não funciona, para.",
      },
    ],
    deliverablesTitle: "O que você recebe",
    deliverables: [
      {
        title: "Gestão de campanhas Meta Ads",
        description:
          "Segmentação, criativos e otimização contínua no Facebook e Instagram. Estratégia de funil do awareness à conversão.",
      },
      {
        title: "Gestão de campanhas Google Ads",
        description:
          "Search, Display e Performance Max para capturar quem já está buscando o que você vende. Foco em intenção de compra real.",
      },
      {
        title: "Criativos para performance",
        description:
          "Roteiros e orientação de produção focados em conversão. Criativos que param o scroll e direcionam para ação.",
      },
      {
        title: "Relatórios diretos",
        description:
          "Relatório semanal com o que importa: custo por lead, custo por venda, ROAS e próximo passo. Sem métricas de vaidade.",
      },
      {
        title: "Alinhamento inicial do funil",
        description: "Antes de escalar verba, alinhamos campanha, oferta e fluxo de atendimento para reduzir perda de lead.",
      },
      {
        title: "Otimização semanal",
        description:
          "Revisão semanal de números, ajuste de criativos e redistribuição de verba. Decisão rápida, sem esperar o mês fechar.",
      },
    ],
    fitTitle: "Para quem faz sentido",
    fit: [
      {
        title: "Faturamento entre R$200K e R$500K por mês",
        description: "Com equipe comercial funcionando e vontade de escalar com consistência.",
      },
      {
        title: "Disposição para revisar o processo",
        description: "Antes de colocar mais dinheiro em anúncios, o funil precisa estar alinhado.",
      },
      {
        title: "Clareza acima de relatório bonito",
        description: "Você quer saber o que os anúncios entregam de verdade, mesmo quando a resposta é inconveniente.",
      },
      {
        title: "Não é para quem quer resultado sem mudar nada",
        description: "Se não há equipe ou tempo para atender o volume gerado, o tráfego não resolve.",
      },
    ],
    stats: [
      { value: "R$132K", label: "déficit revertido em operação comercial" },
      { value: "5 meses", label: "de déficit a lucro operacional" },
      { value: "Semanal", label: "ritmo de otimização das campanhas" },
    ],
    testimonial: {
      quote:
        "A Akedah foi a primeira empresa que chegou e disse que não ia subir anúncio nenhum antes de entender como a gente vendia. No início achei estranho. Depois entendi que era justamente isso que faltava. Hoje temos volume de leads que a equipe consegue atender e fechar.",
      name: "Diretor Comercial",
      role: "Empresa de serviços B2B, São Paulo",
    },
    ctaTitle: "Tráfego pago com processo alinhado.",
    ctaText:
      "Uma conversa direta para entender oferta, canais, verba e o caminho mais claro para gerar demanda.",
  },
  {
    id: "cursos-e-treinamentos",
    slug: "cursos-e-treinamentos",
    number: "05",
    name: "Produção de Cursos",
    tagline: "Estrutura para vender conhecimento ou treinar equipes com método e clareza.",
    eyebrow: "Cursos e Treinamentos",
    heroTitle: "Cursos e treinamentos",
    heroHighlight: "sob medida.",
    heroSubtitle:
      "Organizamos o conteúdo, gravamos as aulas e entregamos uma estrutura clara para vender, treinar ou padronizar sua equipe.",
    image: cursosImg,
    highlights: [
      "Definição do formato: infoproduto ou treinamento interno",
      "Roteiro e estrutura de conteúdo",
      "Gravação e edição dos módulos",
      "Configuração de plataforma e entrega",
      "Materiais de apoio e trilha de aprendizado",
    ],
    problemTitle: "Dois formatos. Um trabalho bem feito.",
    problems: [
      {
        title: "Curso ou infoproduto",
        description:
          "Seu método organizado em aulas, materiais e plataforma. Roteiro, gravação, edição e publicação.",
      },
      {
        title: "Treinamento interno",
        description:
          "Processo da empresa registrado para onboarding, vendas e operação. Mais clareza para quem entra e para quem lidera.",
      },
    ],
    processTitle: "Da ideia ao material pronto.",
    process: [
      { title: "Mapeamento", description: "Definimos objetivo, público e formato." },
      { title: "Estrutura", description: "Módulos, aulas e roteiro sem excesso." },
      { title: "Produção", description: "Direção, gravação e edição com identidade." },
      { title: "Entrega", description: "Arquivos, acesso e plataforma prontos para uso." },
    ],
    deliverablesTitle: "O essencial, bem resolvido.",
    deliverables: [
      { title: "Roteiro completo", description: "Aulas com objetivo, ordem e clareza." },
      { title: "Gravação e direção", description: "Direção para gravar com segurança." },
      { title: "Edição profissional", description: "Corte, legenda e identidade visual." },
      { title: "Plataforma configurada", description: "Módulos, acessos e organização de entrega." },
      { title: "Materiais de apoio", description: "PDFs, checklists e materiais complementares." },
      { title: "Entrega com prazo", description: "Cronograma claro do início à entrega." },
    ],
    fitTitle: "Faz sentido quando existe método.",
    fit: [
      { title: "Existe conhecimento claro", description: "O conteúdo existe na prática, só precisa virar estrutura." },
      { title: "A operação já funciona", description: "Há rotina, equipe e processo para organizar." },
      { title: "Treinar virou retrabalho", description: "O treinamento precisa ficar na empresa." },
      {
        title: "O conhecimento pode virar produto",
        description: "Um curso bem montado vende sem consumir sua agenda toda.",
      },
    ],
    stats: [
      { value: "+80", label: "projetos entregues" },
      { value: "+5", label: "anos de operação" },
      { value: "R$200K", label: "perfil de empresa atendida" },
    ],
    testimonial: {
      quote:
        "A Akedah pegou o que estava solto na minha cabeça e transformou em um produto claro. Gravei com direção, recebi tudo editado e consegui vender sem parar a operação.",
      name: "Ricardo M.",
      role: "Consultor comercial, SP",
    },
    ctaTitle: "Vamos tirar esse projeto do papel?",
    ctaText: "Uma conversa curta para entender formato, prazo e próximos passos.",
  },
  {
    id: "locacao-infraestrutura",
    slug: "locacao-infraestrutura",
    number: "06",
    name: "Locação de infraestrutura",
    tagline: "Espaços profissionais para gravação, podcast e eventos corporativos.",
    eyebrow: "Estúdio e Infraestrutura",
    heroTitle: "Estrutura de",
    heroHighlight: "alto nível.",
    heroSubtitle: "Tudo o que você precisa para produzir conteúdo profissional sem se preocupar com técnica.",
    image: infraImg,
    highlights: [
      "Estúdio de Podcast completo",
      "Iluminação cinematográfica",
      "Acústica tratada",
      "Cenários modulares",
      "Suporte técnico incluso",
    ],
    problemTitle: "Produzir em casa não é mais suficiente?",
    problems: [
      { title: "Áudio ruim", description: "Ruídos externos que estragam sua autoridade." },
      { title: "Luz amadora", description: "Vídeos que não passam credibilidade para clientes B2B." },
      { title: "Setup demorado", description: "Perder 2 horas montando equipamentos para gravar 20 minutos." },
      { title: "Falta de espaço", description: "Ambiente que não permite gravar com convidados." },
    ],
    processTitle: "Simples e direto",
    process: [
      { title: "Reserva", description: "Escolha o horário e o setup desejado." },
      { title: "Briefing", description: "Alinhamos os detalhes técnicos antes da sua chegada." },
      { title: "Gravação", description: "Você foca no conteúdo, nós cuidamos de todo o resto." },
      { title: "Entrega", description: "Arquivos brutos ou editados conforme contratado." },
    ],
    deliverablesTitle: "O que está incluso",
    deliverables: [
      { title: "Equipamentos Pro", description: "Câmeras 4K, microfones Shure e iluminação RGB." },
      { title: "Técnico de som/vídeo", description: "Acompanhamento integral da sessão." },
      { title: "Copa e camarim", description: "Conforto para você e seus convidados." },
      { title: "Link fibra óptica", description: "Internet estável para transmissões ao vivo." },
    ],
    fitTitle: "Perfeito para...",
    fit: [
      { title: "Podcasters", description: "Que buscam áudio cristalino e visual moderno." },
      { title: "Infoprodutores", description: "Que precisam gravar aulas em escala com qualidade." },
      { title: "Empresas", description: "Para comunicados internos ou lives corporativas." },
    ],
    stats: [
      { value: "4K", label: "resolução máxima de gravação" },
      { value: "24/7", label: "disponibilidade de agenda" },
      { value: "100%", label: "isolamento acústico" },
    ],
    testimonial: {
      quote: "O melhor estúdio de SP. A qualidade da imagem e o suporte da equipe são excepcionais.",
      name: "Carlos Eduardo",
      role: "Host do Podcast Business",
    },
    ctaTitle: "Grave seu próximo projeto conosco.",
    ctaText: "Consulte disponibilidade e pacotes de horas.",
  },
  {
    id: "curso-sonoplastia",
    slug: "curso-sonoplastia",
    number: "07",
    name: "Curso de sonoplastia",
    tagline: "Domine a arte do som para podcasts, vídeos e transmissões ao vivo.",
    eyebrow: "Educação Técnica",
    heroTitle: "Domine a",
    heroHighlight: "sonoplastia.",
    heroSubtitle: "Aprenda na prática como criar experiências sonoras imersivas e profissionais.",
    image: sonoplastiaImg,
    highlights: [
      "Teoria do áudio aplicada",
      "Edição e mixagem pro",
      "Sonoplastia criativa",
      "Equipamentos e conexões",
      "Projetos práticos reais",
    ],
    problemTitle: "Seu áudio soa amador?",
    problems: [
      { title: "Falta de clareza", description: "Vozes abafadas ou com muito eco que cansam o ouvinte." },
      { title: "Mixagem errada", description: "Música de fundo mais alta que a fala ou cortes secos." },
      { title: "Medo técnica", description: "Não sabe para que servem todos those botões na mesa." },
      { title: "Edição lenta", description: "Demora dias para editar um episódio de 30 minutos." },
    ],
    processTitle: "Metodologia Akedah",
    process: [
      { title: "Fundamentos", description: "Entenda como o som se comporta e o básico da técnica." },
      { title: "Ferramentas", description: "Domine os softwares (DAWs) e hardwares do mercado." },
      { title: "Criação", description: "Aprenda a criar trilhas e efeitos que contam histórias." },
      { title: "Finalização", description: "Entrega com padrão de streaming e TV." },
    ],
    deliverablesTitle: "Benefícios do curso",
    deliverables: [
      { title: "Acesso vitalício", description: "Reveja as aulas sempre que precisar." },
      { title: "Biblioteca de SFX", description: "Pacote de efeitos sonoros exclusivo." },
      { title: "Mentoria em grupo", description: "Tire dúvidas diretamente com os instrutores." },
      { title: "Estágio prático", description: "Oportunidade de acompanhar gravações no estúdio." },
    ],
    fitTitle: "Para quem quer aprender",
    fit: [
      { title: "Editores iniciantes", description: "Que querem se profissionalizar no áudio." },
      { title: "Produtores conteúdo", description: "Que desejam autonomia total em sua produção." },
      { title: "Músicos e técnicos", description: "Buscando especialização em podcasts." },
    ],
    stats: [
      { value: "+40h", label: "de conteúdo técnico" },
      { value: "Practical", label: "foco 100% mão na massa" },
      { value: "Market", label: "alinhado às demandas atuais" },
    ],
    testimonial: {
      quote: "O curso abriu minha mente. Hoje edito meus podcasts em metade do tempo e com o dobro da qualidade.",
      name: "Mariana L.",
      role: "Podcaster Freelancer",
    },
    ctaTitle: "Torne-se um mestre do áudio.",
    ctaText: "Garanta sua vaga na próxima turma.",
  },
  {
    id: "identidade-visual",
    slug: "identidade-visual",
    number: "08",
    name: "Identidade Visual",
    tagline: "Construção visual autoral para diferenciar sua marca e elevar a percepção de valor.",
    eyebrow: "Posicionamento de Marca",
    heroTitle: "Visual que posiciona",
    heroHighlight: "autoridade.",
    heroSubtitle: "Sistemas visuais completos que traduzem a essência do seu negócio e justificam ticket mais alto.",
    image: identidadeVisualImg,
    highlights: [
      "Sistema visual completo",
      "Direção de arte autoral",
      "Aplicações reais de marca",
      "Diferenciação imediata",
    ],
    problemTitle: "Quando a marca não sustenta o preço...",
    problems: [
      { title: "Visual genérico", description: "Sua empresa parece igual a todos os concorrentes do mercado." },
      { title: "Falta de consistência", description: "Cada material sai com uma cor, fonte e linguagem diferente." },
      { title: "Percepção de baixo valor", description: "O cliente compara apenas por preço porque a marca não transmite autoridade." },
      { title: "Imagem datada", description: "O visual atual não acompanha a maturidade que sua operação já alcançou." },
    ],
    processTitle: "Construção da Identidade",
    process: [
      { title: "Imersão de Marca", description: "Mapeamento de posicionamento, público e diferenciais competitivos." },
      { title: "Conceito & Direção", description: "Definição do território visual, símbolos, tipografia e paleta." },
      { title: "Sistema Gráfico", description: "Criação dos elementos de apoio, texturas, ícones e padrões." },
      { title: "Aplicações Práticas", description: "Desdobramento em digital, apresentações, papelaria e ambientação." },
    ],
    deliverablesTitle: "O que você recebe",
    deliverables: [
      { title: "Logotipo & Variações", description: "Versões principal, reduzida, monocromática e assinaturas." },
      { title: "Paleta & Tipografia", description: "Códigos exatos para digital, impressão e comunicação." },
      { title: "Universo Visual", description: "Grafismos, direcionamento fotográfico e estilo de comunicação." },
      { title: "Arquivos Editáveis", description: "Pacote completo organizado em alta resolução e vetor." },
    ],
    fitTitle: "Ideal para empresas que...",
    fit: [
      { title: "Querem reposicionamento", description: "Buscam atrair clientes mais qualificados e cobrar melhor." },
      { title: "Estão escalando", description: "Precisam de uma imagem sólida à altura da operação." },
      { title: "Buscam profissionalismo", description: "Querem unidade visual em todos os pontos de contato." },
    ],
    stats: [
      { value: "100%", label: "criação autoral e exclusiva" },
      { value: "360°", label: "pensada para digital e físico" },
      { value: "Pronta", label: "para uso imediato pelo time" },
    ],
    testimonial: {
      quote: "Depois da nova identidade visual, nossas propostas passaram a ser vistas com outro nível de respeito.",
      name: "Ricardo M.",
      role: "Diretor Executivo",
    },
    ctaTitle: "Eleve a percepção da sua marca.",
    ctaText: "Construa uma identidade visual memorável e alinhada ao seu valor.",
  },
  {
    id: "personal-branding",
    slug: "personal-branding",
    number: "09",
    name: "Personal Branding",
    tagline: "Posicionamento estratégico para líderes e fundadores se tornarem referência no setor.",
    eyebrow: "Autoridade Pessoal",
    heroTitle: "Sua liderança como",
    heroHighlight: "ativo de marca.",
    heroSubtitle: "Transformamos a trajetória de sócios, executivos e fundadores em influência comercial real.",
    image: personalBrandingImg,
    highlights: [
      "Narrativa executiva",
      "Presença digital sólida",
      "Posicionamento de autoridade",
      "Geração de confiança B2B",
    ],
    problemTitle: "Por que sua autoridade não aparece?",
    problems: [
      { title: "Invisibilidade digital", description: "Você domina o negócio nos bastidores, mas o mercado não reconhece seu nome." },
      { title: "Comunicação sem foco", description: "Postagens esporádicas que não constroem reputação nem geram oportunidades." },
      { title: "Desconexão com a empresa", description: "A marca pessoal do fundador não impulsiona as vendas da operação." },
      { title: "Falta de tempo", description: "Agenda cheia impede manter uma presença consistente e estratégica." },
    ],
    processTitle: "Arquitetura de Autoridade",
    process: [
      { title: "Extração de Narrativa", description: "Entrevistas para definir tese, valores, repertório e tom de voz." },
      { title: "Posicionamento Visual", description: "Direção de imagem, fotografia e estética alinhadas ao seu segmento." },
      { title: "Linha Editorial", description: "Pilares de conteúdo que educam o mercado e atraem decisores." },
      { title: "Consistência", description: "Roteiros práticos e acompanhamento para sustentar presença contínua." },
    ],
    deliverablesTitle: "Entregáveis do programa",
    deliverables: [
      { title: "Dossiê de Posicionamento", description: "Mapa completo de narrativa, arquétipo e mensagens-chave." },
      { title: "Direção de Imagem", description: "Guia de estilo para fotos, vídeos e aparições públicas." },
      { title: "Estrutura de Perfis", description: "Otimização estratégica de LinkedIn, Instagram e canais-chave." },
      { title: "Banco de Pautas", description: "Temas de alto impacto conectados à sua oferta comercial." },
    ],
    fitTitle: "Feito para quem...",
    fit: [
      { title: "Lidera operações", description: "Fundadores e C-levels que querem abrir portas estratégicas." },
      { title: "Vende ticket alto", description: "Onde a confiança no especialista decide o fechamento." },
      { title: "Busca legado", description: "Quer construir reputação sólida além de anúncios pagos." },
    ],
    stats: [
      { value: "Autoridade", label: "posicionamento em nicho" },
      { value: "B2B", label: "foco em decisores e parcerias" },
      { value: "100%", label: "alinhado à sua rotina real" },
    ],
    testimonial: {
      quote: "Em poucos meses passei a ser convidado para conselhos e reuniões que antes levavam anos para acontecer.",
      name: "Eduardo F.",
      role: "Sócio-Fundador",
    },
    ctaTitle: "Torne seu nome referência.",
    ctaText: "Estruture sua marca pessoal com direção estratégica e consistência.",
  },
  {
    id: "manual-logo-marca",
    slug: "manual-logo-marca",
    number: "10",
    name: "Manual de Logo Marca",
    tagline: "Documentação completa de uso, tipografia, paleta e aplicações para consistência visual.",
    eyebrow: "Diretrizes de Marca",
    heroTitle: "Sua marca protegida",
    heroHighlight: "em cada detalhe.",
    heroSubtitle: "Regras claras de aplicação para que qualquer fornecedor, designer ou equipe execute sua marca sem erros.",
    image: manualMarcaImg,
    highlights: [
      "Versões e grid técnico",
      "Paleta & tipografia oficial",
      "Guia de usos corretos",
      "Padrão para fornecedores",
    ],
    problemTitle: "O que acontece sem um manual...",
    problems: [
      { title: "Logo distorcido", description: "Cada gráfico ou parceiro aplica a marca esticada ou sem proporção." },
      { title: "Cores erradas", description: "Impressos e materiais digitais saem com tons diferentes da marca oficial." },
      { title: "Retrabalho constante", description: "Toda nova peça exige explicar do zero como a marca deve ser usada." },
      { title: "Perda de credibilidade", description: "Inconsistência visual enfraquece a percepção de organização da empresa." },
    ],
    processTitle: "Padronização Técnica",
    process: [
      { title: "Auditoria de Ativos", description: "Revisão do logotipo atual, malha construtiva e legibilidade." },
      { title: "Normatização Cromática", description: "Conversão exata para CMYK, RGB, HEX e Pantone." },
      { title: "Regras de Aplicação", description: "Definição de área de proteção, redução mínima e fundos permitidos." },
      { title: "Diagramação Final", description: "Entrega de manual executivo digital pronto para consulta." },
    ],
    deliverablesTitle: "Conteúdo do manual",
    deliverables: [
      { title: "Malha & Redução", description: "Especificações técnicas de proporção e tamanho mínimo." },
      { title: "Guia Cromático", description: "Especificações para tela, impressão offset e sinalização." },
      { title: "Sistema Tipográfico", description: "Hierarquia de fontes principais e alternativas." },
      { title: "Proibições & Exemplos", description: "O que fazer e o que nunca fazer com a marca." },
    ],
    fitTitle: "Indicado para...",
    fit: [
      { title: "Empresas com equipe", description: "Que produzem materiais internos e externos com frequência." },
      { title: "Franquias e redes", description: "Que precisam garantir padrão visual em múltiplas unidades." },
      { title: "Marcas em expansão", description: "Que terceirizam produção gráfica, eventos ou brindes." },
    ],
    stats: [
      { value: "Zero", label: "ruído com fornecedores" },
      { value: "4 sistemas", label: "CMYK, RGB, HEX e Pantone" },
      { value: "PDF + Vetor", label: "documentação completa" },
    ],
    testimonial: {
      quote: "Acabou o problema de gráfica errar a cor ou esticar nossa logo. Agora todo material sai no padrão.",
      name: "Patrícia G.",
      role: "Gerente de Marketing",
    },
    ctaTitle: "Padronize sua marca agora.",
    ctaText: "Garanta consistência visual em cada peça e ponto de contato.",
  },
  {
    id: "apresentacoes-comerciais",
    slug: "apresentacoes-comerciais",
    number: "11",
    name: "Apresentações Comerciais",
    tagline: "Decks e propostas visuais persuasivas para aumentar sua taxa de fechamento em reuniões.",
    eyebrow: "Conversão B2B",
    heroTitle: "Decks feitos para",
    heroHighlight: "fechar contratos.",
    heroSubtitle: "Transformamos propostas complexas em apresentações claras, visuais e persuasivas que conduzem ao sim.",
    image: apresentacoesImg,
    highlights: [
      "Storytelling comercial",
      "Design executivo de alto nível",
      "Foco em fechamento",
      "Slides editáveis",
    ],
    problemTitle: "Por que propostas travam na reunião?",
    problems: [
      { title: "Slides cheios de texto", description: "O cliente se perde lendo paredes de texto e perde o interesse." },
      { title: "Visual amador", description: "A apresentação não reflete a qualidade real da entrega da empresa." },
      { title: "Sem narrativa de valor", description: "Fala só de características técnicas e não mostra o retorno para o cliente." },
      { title: "Comparação por preço", description: "Sem diferenciação visual e estratégica, o cliente só olha a última linha." },
    ],
    processTitle: "Construção do Deck",
    process: [
      { title: "Estrutura Lógica", description: "Organização da narrativa: dor, diagnóstico, solução, prova e oferta." },
      { title: "Copy Persuasiva", description: "Síntese dos argumentos comerciais em títulos claros e objetivos." },
      { title: "Design Executivo", description: "Diagramação visual limpa com gráficos, ícones e hierarquia forte." },
      { title: "Versão Editável", description: "Entrega pronta para o time comercial adaptar por cliente." },
    ],
    deliverablesTitle: "O que entregamos",
    deliverables: [
      { title: "Deck Institucional", description: "Apresentação padrão da empresa para reuniões de diagnóstico." },
      { title: "Modelo de Proposta", description: "Estrutura visual para envio de escopo e investimento." },
      { title: "Gráficos & Fluxos", description: "Visualização clara de metodologia, etapas e entregáveis." },
      { title: "Template Reutilizável", description: "Arquivo organizado para atualizações rápidas pela equipe." },
    ],
    fitTitle: "Essencial para...",
    fit: [
      { title: "Times comerciais B2B", description: "Que realizam reuniões consultivas e enviam propostas recorrentes." },
      { title: "Serviços de alto valor", description: "Onde a percepção executiva acelera a decisão do cliente." },
      { title: "Captação & Parcerias", description: "Decks para investidores, patrocinadores e grandes contas." },
    ],
    stats: [
      { value: "+Clareza", label: "na defesa de valor e preço" },
      { value: "100%", label: "alinhado à sua identidade" },
      { value: "Editável", label: "pronto para o time de vendas" },
    ],
    testimonial: {
      quote: "Nossa taxa de aprovação de propostas subiu visivelmente já nas primeiras semanas usando o novo deck.",
      name: "Gustavo R.",
      role: "Diretor Comercial",
    },
    ctaTitle: "Transforme reuniões em fechamentos.",
    ctaText: "Tenha uma apresentação à altura do valor que você entrega.",
  },
  {
    id: "sistemas-e-sites",
    slug: "sistemas-e-sites",
    number: "12",
    name: "Sistemas e Sites",
    tagline: "Sites institucionais, landing pages e sistemas sob medida focados em performance e conversão.",
    eyebrow: "Desenvolvimento Digital",
    heroTitle: "Presença digital que",
    heroHighlight: "converte.",
    heroSubtitle: "Projetamos e desenvolvemos páginas rápidas, responsivas e integradas ao seu funil comercial.",
    image: sistemasSitesImg,
    highlights: [
      "UX editorial de alto padrão",
      "Velocidade e SEO técnico",
      "Foco em conversão",
      "Sistemas sob medida",
    ],
    problemTitle: "Quando o site não trabalha para você...",
    problems: [
      { title: "Site lento e genérico", description: "Demora para carregar no celular e não transmite confiança ao visitante." },
      { title: "Sem geração de leads", description: "O usuário entra, não entende a oferta e sai sem clicar no contato." },
      { title: "Visual desconectado", description: "O site não acompanha o nível das redes sociais ou da equipe comercial." },
      { title: "Processos manuais", description: "Falta de sistemas internos ou integrações que economizariam horas da equipe." },
    ],
    processTitle: "Engenharia & Design",
    process: [
      { title: "Arquitetura & UX", description: "Desenho da jornada do usuário com foco em clareza e conversão." },
      { title: "UI Editorial", description: "Layout exclusivo alinhado à identidade visual da sua marca." },
      { title: "Desenvolvimento", description: "Código limpo, responsivo, rápido e otimizado para buscadores." },
      { title: "Integrações & Launch", description: "Conexão com WhatsApp, CRM, analytics e acompanhamento inicial." },
    ],
    deliverablesTitle: "O que desenvolvemos",
    deliverables: [
      { title: "Sites Institucionais", description: "Plataforma completa para posicionar sua empresa com autoridade." },
      { title: "Landing Pages", description: "Páginas de alta conversão para campanhas de tráfego pago." },
      { title: "Sistemas Web", description: "Portais, painéis e ferramentas personalizadas para sua operação." },
      { title: "SEO & Performance", description: "Estrutura preparada para ranqueamento e carregamento rápido." },
    ],
    fitTitle: "Para negócios que...",
    fit: [
      { title: "Investem em tráfego", description: "Precisam de páginas que convertam cliques em reuniões." },
      { title: "Querem modernização", description: "Buscam substituir sites antigos por uma experiência premium." },
      { title: "Precisam de escala", description: "Querem sistemas próprios integrados ao fluxo comercial." },
    ],
    stats: [
      { value: "100%", label: "responsivo em qualquer tela" },
      { value: "Rápido", label: "otimizado para conversão" },
      { value: "Sob medida", label: "sem templates engessados" },
    ],
    testimonial: {
      quote: "Nosso novo site finalmente reflete o tamanho da empresa e multiplicou os contatos pelo WhatsApp.",
      name: "Thiago B.",
      role: "CEO",
    },
    ctaTitle: "Construa sua casa digital.",
    ctaText: "Solicite um projeto de site ou sistema sob medida para sua empresa.",
  },
  {
    id: "treinamentos",
    slug: "treinamentos",
    number: "13",
    name: "Treinamentos",
    tagline: "Capacitação prática para estruturar equipe, processos internos e independência operacional.",
    eyebrow: "Autonomia Comercial",
    heroTitle: "Equipe preparada para",
    heroHighlight: "crescer sozinha.",
    heroSubtitle: "Treinamentos práticos para alinhar atendimento, vendas, comunicação e processos dentro da sua empresa.",
    image: treinamentosImg,
    highlights: [
      "Playbook comercial prático",
      "Treinamento in-company",
      "Alinhamento de equipe",
      "Autonomia operacional",
    ],
    problemTitle: "Quando a operação depende só de você...",
    problems: [
      { title: "Atendimento desalinhado", description: "Cada colaborador responde o cliente de um jeito diferente e perde vendas." },
      { title: "Leads mal aproveitados", description: "O marketing gera contatos, mas o time não sabe conduzir até o fechamento." },
      { title: "Falta de padrão", description: "Sem processo documentado, novos membros demoram meses para performar." },
      { title: "Dependência externa", description: "A empresa trava sempre que não há um consultor ou gestor por perto." },
    ],
    processTitle: "Metodologia de Capacitação",
    process: [
      { title: "Diagnóstico da Equipe", description: "Mapeamento dos gargalos reais no atendimento e nas vendas." },
      { title: "Trilha Personalizada", description: "Conteúdo desenhado sob medida para a realidade do seu negócio." },
      { title: "Workshops Práticos", description: "Simulações, scripts e exercícios aplicados ao dia a dia." },
      { title: "Acompanhamento", description: "Validação da prática e ajustes com indicadores de performance." },
    ],
    deliverablesTitle: "Estrutura da entrega",
    deliverables: [
      { title: "Treinamento Presencial / Online", description: "Sessões dinâmicas focadas em aplicação imediata." },
      { title: "Scripts & Objeções", description: "Roteiros claros para WhatsApp, telefone e reuniões." },
      { title: "Playbook Interno", description: "Material de consulta contínua para onboarding de novos talentos." },
      { title: "Plano de Métricas", description: "KPIs simples para a liderança acompanhar a evolução do time." },
    ],
    fitTitle: "Ideal para empresas que...",
    fit: [
      { title: "Já têm equipe", description: "E precisam extrair mais conversão dos atendimentos diários." },
      { title: "Estão contratando", description: "Querem treinar rápido sem comprometer a qualidade da entrega." },
      { title: "Buscam autonomia", description: "Querem construir inteligência comercial própria dentro de casa." },
    ],
    stats: [
      { value: "Prático", label: "aplicável no dia seguinte" },
      { value: "In-company", label: "adaptado ao seu mercado" },
      { value: "Autonomia", label: "menos dependência do dono" },
    ],
    testimonial: {
      quote: "Em duas semanas de treinamento nossa equipe comercial já estava seguindo o mesmo roteiro e convertendo mais.",
      name: "Camila S.",
      role: "Diretora de Operações",
    },
    ctaTitle: "Capacite seu time hoje.",
    ctaText: "Transforme sua equipe em uma engrenagem comercial previsível.",
  },
];

export const getServiceBySlug = (slug?: string) => services.find((s) => s.slug === slug);

export const WHATSAPP_URL = "https://wa.me/551124360787";
export const AKEDAH_EMAIL = "contato@akedah.com.br";
