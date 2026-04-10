// ── PARTICLES
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function Particle() {
  this.x = Math.random() * W;
  this.y = Math.random() * H;
  this.vx = (Math.random() - 0.5) * 0.3;
  this.vy = (Math.random() - 0.5) * 0.3;
  this.r = Math.random() * 1.2 + 0.3;
  this.alpha = Math.random() * 0.5 + 0.1;
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = W;
    if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H;
    if (p.y > H) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200,240,96,${p.alpha})`;
    ctx.fill();
  });
  // connections
  particles.forEach((a, i) => {
    particles.slice(i + 1).forEach(b => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(200,240,96,${0.06 * (1 - d / 130)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    });
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

// ── MARQUEE
// moved to applyLang

// ── FORM (Formspree)
async function handleForm() {
  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim();
  const msg = document.getElementById('fmsg').value.trim();
  const status = document.getElementById('form-status');
  const btn = document.querySelector('.contact-form .btn-primary');
  if (!name || !email || !msg) {
    status.style.color = '#f07070';
    status.textContent = translations[currentLang].form_required;
    return;
  }
  btn.textContent = 'Sending...';
  btn.style.opacity = '0.6';
  btn.disabled = true;
  try {
    const res = await fetch('https://formspree.io/f/xnjoknnq', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name, email, subject: subject || 'Portfolio inquiry', message: msg })
    });
    if (res.ok) {
      status.style.color = 'var(--accent)';
      status.textContent = translations[currentLang].form_sent;
      document.getElementById('fname').value = '';
      document.getElementById('femail').value = '';
      document.getElementById('fsubject').value = '';
      document.getElementById('fmsg').value = '';
    } else { throw new Error('failed'); }
  } catch {
    status.style.color = '#f07070';
    status.textContent = translations[currentLang].form_error;
  }
  btn.textContent = 'Send message \u2192';
  btn.style.opacity = '1';
  btn.disabled = false;
}

// ── I18N
const translations = {
  en: {
    nav_about: 'About', nav_exp: 'Experience', nav_proj: 'Projects', nav_contact: 'Contact',
    badge_consulting: 'Available for consulting',
    hero_tag: 'Software Engineer & Analyst',
    hero_title: 'Full-stack engineer at <strong>Accenture</strong> — building scalable systems with C#, Azure, and modern web technologies. Passionate about clean code, process automation, and shipping things that work.',
    btn_contact: 'Get in touch →', btn_projects: 'View projects',
    sec_about: 'About', sec_exp: 'Experience', sec_proj: 'Projects', sec_contact: 'Contact',
    about_p1: "I'm a <strong>Computer Engineering student</strong> (graduating 2026) and full-stack developer based in São Paulo, Brazil — currently working as a <strong>Mid-level Analyst at Accenture</strong>, where I build and maintain enterprise-grade software solutions. I hold <strong>dual citizenship</strong> — Brazilian and Italian.",
    about_p2: "My background spans full-stack development with <strong>C# / .NET</strong>, database design, and cloud deployment on <strong>Microsoft Azure</strong>. I've worked across agile teams doing code reviews, pair programming, and shipping features that stick.",
    about_p3: "I'm also experienced with process mining tools like <strong>Celonis</strong> and <strong>SAP Signavio</strong>, bridging the gap between business processes and technical implementation.",
    about_p4: "In 2022 I completed an exchange program in <strong>Toronto, Canada</strong>, where I reached C2 English fluency and broadened my professional perspective. Outside work, I enjoy game development and exploring IoT &amp; AI integrations.",
    contact_intro: "Looking for a consulting session, a freelance project, or just want to connect? Send me a message and I'll get back to you as soon as possible. I'm open to collaborations and new opportunities.",
    proj_featured_num: '// FEATURED PROJECT',
    proj_featured_name: 'Atelier Silvia Daniel — Inventory System',
    proj_featured_desc: 'Full-stack inventory management web application built from scratch for a real client. Features product tracking, stock control, and reporting — deployed live on Azure. Built with C#, HTML/CSS/JS, and Azure SQL database.',
    proj_neurix_desc: 'Final thesis (TCC) — clinical tool that gamifies ADHD screening for children aged 5–12. Captures behavioral metrics based on DSM-5 criteria via engaging gameplay mechanics, delivering structured reports to health professionals. Published research: DOI 10.55905/rdelosv19.n76-149.',
    proj_tasks_name: 'Tasks App',
    proj_tasks_desc: 'Mobile task management app built with Dart and Flutter — supports creating, viewing, and deleting tasks with a clean and intuitive interface.',
    label_name: 'Name', label_email: 'Email', label_subject: 'Subject', label_msg: 'Message',
    ph_name: 'Your name', ph_email: 'your@email.com', ph_subject: 'Consulting inquiry / Project / Other', ph_msg: 'Tell me about your project or inquiry...',
    btn_send: 'Send message →',
    footer_made: 'Built with <span>precision</span> — São Paulo, BR',
    marquee_items: ['<b>C#</b> // .NET', '<b>Azure</b> // Cloud', '<b>JavaScript</b> // ES2024', '<b>SQL</b> // Azure DB', '<b>Python</b>', '<b>React.js</b>', '<b>Process Mining</b> // Celonis', '<b>Accenture</b> // Mid-level Analyst', '<b>São Paulo</b> // BR', '<b>Computer Engineering</b> // 2026', '<b>C2</b> // English', '<b>Open to</b> // Consulting'],
    stat_years: 'Years building', stat_tech: 'Technologies', stat_lang: 'English (C2)',
    stat_lang_level: 'Advanced',
    proj_starflux_desc: 'A C# project exploring flux architecture and data flow patterns. Built to deepen understanding of clean architectural principles and state management.',
    proj_tablepick_desc: 'A Java-based table reservation and selection tool — a practical project applying OOP concepts and Java fundamentals in a real-world use case.',
  },
  pt: {
    nav_about: 'Sobre', nav_exp: 'Experiência', nav_proj: 'Projetos', nav_contact: 'Contato',
    badge_consulting: 'Disponível para consultoria',
    hero_tag: 'Engenheiro de Software & Analista',
    hero_title: 'Engenheiro full-stack na <strong>Accenture</strong> — construindo sistemas escaláveis com C#, Azure e tecnologias web modernas. Apaixonado por código limpo, automação de processos e entregas que funcionam.',
    btn_contact: 'Entre em contato →', btn_projects: 'Ver projetos',
    sec_about: 'Sobre', sec_exp: 'Experiência', sec_proj: 'Projetos', sec_contact: 'Contato',
    about_p1: "Sou estudante de <strong>Engenharia da Computação</strong> (formando em 2026) e desenvolvedor full-stack baseado em São Paulo, Brasil — atualmente trabalhando como <strong>Analista Pleno na Accenture</strong>, onde desenvolvo e mantenho sistemas de software corporativo. Tenho <strong>dupla cidadania</strong> — brasileiro e italiano.",
    about_p2: "Meu background abrange desenvolvimento full-stack com <strong>C# / .NET</strong>, design de banco de dados e deploy em nuvem com <strong>Microsoft Azure</strong>. Trabalhei em times ágeis fazendo code reviews, pair programming e entregando funcionalidades críticas.",
    about_p3: "Tenho também experiência com ferramentas de process mining como <strong>Celonis</strong> e <strong>SAP Signavio</strong>, conectando processos de negócios à implementação técnica.",
    about_p4: "Em 2022 realizei um programa de intercâmbio em <strong>Toronto, Canadá</strong>, onde atingi fluência C2 em inglês e ampliei minha perspectiva profissional. Fora do trabalho, gosto de desenvolvimento de games e explorar integrações de IoT &amp; IA.",
    contact_intro: "Procurando uma sessão de consultoria, um projeto freelance ou apenas quer se conectar? Me mande uma mensagem e retorno o mais rápido possível. Estou aberto a colaborações e novas oportunidades.",
    proj_featured_num: '// PROJETO DESTAQUE',
    proj_featured_name: 'Atelier Silvia Daniel — Sistema de Estoque',
    proj_featured_desc: 'Aplicação web full-stack de gestão de estoque desenvolvida do zero para um cliente real. Inclui rastreamento de produtos, controle de estoque e relatórios — implantada ao vivo no Azure. Construída com C#, HTML/CSS/JS e banco de dados Azure SQL.',
    proj_neurix_desc: 'TCC — ferramenta clínica que gamifica a triagem de TDAH para crianças de 5 a 12 anos. Captura métricas comportamentais baseadas nos critérios do DSM-5 por meio de mecânicas de jogo envolventes, entregando relatórios estruturados aos profissionais de saúde. Pesquisa publicada: DOI 10.55905/rdelosv19.n76-149.',
    proj_tasks_name: 'App de Tarefas',
    proj_tasks_desc: 'App mobile de gerenciamento de tarefas construído com Dart e Flutter — permite criar, visualizar e excluir tarefas com uma interface limpa e intuitiva.',
    label_name: 'Nome', label_email: 'E-mail', label_subject: 'Assunto', label_msg: 'Mensagem',
    ph_name: 'Seu nome', ph_email: 'seu@email.com', ph_subject: 'Consultoria / Projeto / Outro', ph_msg: 'Conte sobre seu projeto ou dúvida...',
    btn_send: 'Enviar mensagem →',
    footer_made: 'Construído com <span>precisão</span> — São Paulo, BR',
    form_required: '// Todos os campos são obrigatórios.',
    form_sent: "// Mensagem enviada. Entrarei em contato em breve.",
    form_error: '// Algo deu errado. Tente enviar um e-mail diretamente.',
    marquee_items: ['<b>C#</b> // .NET', '<b>Azure</b> // Cloud', '<b>JavaScript</b> // ES2024', '<b>SQL</b> // Azure DB', '<b>Python</b>', '<b>React.js</b>', '<b>Process Mining</b> // Celonis', '<b>Accenture</b> // Analista Pleno', '<b>São Paulo</b> // BR', '<b>Engenharia da Computação</b> // 2026', '<b>C2</b> // Inglês', '<b>Aberto a</b> // Consultoria'],
    exp1_role: 'Analista Pleno',
    exp1_company: 'ACCENTURE // SÃO PAULO, SP',
    exp1_bullet1: 'Desenvolvimento e manutenção de software corporativo em ambiente de consultoria global.',
    exp1_bullet2: 'Trabalho em múltiplos projetos de clientes aplicando metodologias ágeis e melhores práticas.',
    exp2_period: 'NOV 2025 — MAR 2026',
    exp2_role: 'Estagiário de Process Mining',
    exp2_company: 'NUMEN // SÃO PAULO, SP',
    exp2_bullet1: 'Análise e otimização de processos de negócio suportados por dados e automação.',
    exp2_bullet2: 'Uso de Celonis e SAP Signavio para modelagem de processos orientada a sistemas.',
    exp3_period: 'JAN 2023 — JUL 2024',
    exp3_role: 'Estagiário de Engenharia da Computação',
    exp3_company: 'TERMOMECANICA // SÃO BERNARDO DO CAMPO, SP',
    exp3_bullet1: 'Desenvolvimento e manutenção de sistemas corporativos — correções de bugs e entrega de funcionalidades críticas.',
    exp3_bullet2: 'Participação em projetos de software sob metodologias ágeis, incluindo code reviews e pair programming.',
    exp4_period: '2021 — 2026',
    exp4_role: 'Bacharelado em Engenharia da Computação',
    exp4_company: 'FACULDADE ENGENHEIRO SALVADOR ARENA // GPA 3.07/4.0',
    exp4_bullet1: 'Formando em junho de 2026. Disciplinas em engenharia de software, algoritmos, sistemas embarcados e computação em nuvem.',
    stat_years: 'Anos codando', stat_tech: 'Tecnologias', stat_lang: 'Inglês (C2)',
    stat_lang_level: 'Avançado',
    proj_starflux_desc: 'Um projeto em C# explorando arquitetura flux e padrões de fluxo de dados. Construído para aprofundar o entendimento de princípios de arquitetura limpa e gerenciamento de estado.',
    proj_tablepick_desc: 'Uma ferramenta baseada em Java para reserva e seleção de mesas — um projeto prático aplicando conceitos de OOP e fundamentos de Java em um caso de uso do mundo real.',
  }
};

let currentLang = 'en';

applyLang(currentLang);

function applyLang(lang) {
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (t[key] !== undefined) el.placeholder = t[key];
  });
  // Update marquee
  const inner = document.getElementById('marquee');
  const items = t.marquee_items || [];
  const html = items.map(i => `<span>${i}</span>`).join('') + items.map(i => `<span>${i}</span>`).join('');
  inner.innerHTML = html;
  const btn = document.getElementById('lang-btn');
  btn.innerHTML = lang === 'en'
    ? '<span class="lang-active">EN</span> / PT'
    : 'EN / <span class="lang-active">PT</span>';
}

function toggleLang() {
  currentLang = currentLang === 'en' ? 'pt' : 'en';
  applyLang(currentLang);
}

// ── SCROLL REVEAL (simple)
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.timeline-item, .project-card, .skill-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});