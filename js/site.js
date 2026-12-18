/* ============================================================
   CONFIGURAÇÃO — troque aqui os links quando tiver
   ============================================================ */
const CONFIG = {
  whatsapp: "5524998647845",           // número do WhatsApp (com 55 + DDD)
  instagram: "https://www.instagram.com/",  // perfil do Instagram
  // Link de pagamento (Hotmart, Kiwify etc.) de cada curso.
  // Enquanto estiver vazio, o botão de compra abre o WhatsApp com a mensagem pronta.
  checkout: {
    relaxamento: "",
    ritual: "",
    finalizacao: ""
  },
  // ID do vídeo do YouTube de cada página (a parte depois de "watch?v=").
  videos: {
    home: "",
    relaxamento: ""
  }
};

const NOMES = {
  relaxamento: "Relaxamento Consciente",
  ritual: "Ritual dos Cachos",
  finalizacao: "Finalização Estruturada"
};

function linkZap(texto) {
  return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(texto);
}

/* menu do celular */
const btnMenu = document.querySelector(".btn-menu");
const menu = document.querySelector(".menu");
if (btnMenu) {
  btnMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    btnMenu.classList.toggle("aberto", aberto);
    btnMenu.setAttribute("aria-expanded", aberto);
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("aberto"); btnMenu.classList.remove("aberto");
  }));
}

/* botões de compra */
document.querySelectorAll("[data-comprar]").forEach(btn => {
  const curso = btn.dataset.comprar;
  const link = CONFIG.checkout[curso];
  if (link) { btn.href = link; btn.target = "_blank"; btn.rel = "noopener"; }
  else {
    btn.href = linkZap("Olá! Quero adquirir o curso " + NOMES[curso] + " da Academia dos Cachos.");
    btn.target = "_blank"; btn.rel = "noopener";
  }
});

/* links de WhatsApp e Instagram */
document.querySelectorAll("[data-zap]").forEach(a => {
  a.href = linkZap(a.dataset.zap || "Olá! Vim pelo site da Academia dos Cachos.");
  a.target = "_blank"; a.rel = "noopener";
});
document.querySelectorAll("[data-insta]").forEach(a => { a.href = CONFIG.instagram; a.target = "_blank"; a.rel = "noopener"; });

/* vídeo: só carrega o YouTube quando a pessoa clica */
document.querySelectorAll(".video").forEach(v => {
  const id = CONFIG.videos[v.dataset.video];
  if (!id) return;
  v.querySelector(".aviso")?.remove();
  v.addEventListener("click", () => {
    v.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
      '?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Vídeo"></iframe>';
  }, { once: true });
});

/* carrossel de resultados (3 fotos à mostra, a do meio em destaque) */
document.querySelectorAll(".carrossel").forEach(car => {
  const figs = [...car.querySelectorAll("figure")];
  const pontos = car.parentElement.querySelector(".pontos");
  let atual = 0;
  figs.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Foto " + (i + 1));
    b.addEventListener("click", () => ir(i));
    pontos.appendChild(b);
  });
  function ir(n) {
    const t = figs.length;
    atual = (n + t) % t;
    figs.forEach((f, i) => {
      let d = i - atual;
      if (d > t / 2) d -= t;
      if (d < -t / 2) d += t;
      const visivel = Math.abs(d) <= 1;
      const x = d * 62, esc = d === 0 ? 1 : 0.82;
      f.style.transform = `translate(calc(-50% + ${x}%), -50%) scale(${esc})`;
      f.style.zIndex = d === 0 ? 3 : 2 - Math.abs(d);
      f.style.opacity = visivel ? 1 : 0;
      f.style.pointerEvents = visivel ? "auto" : "none";
      f.onclick = d === 0 ? null : () => ir(i);
    });
    [...pontos.children].forEach((p, i) => p.classList.toggle("on", i === atual));
  }
  car.querySelector(".ant").addEventListener("click", () => ir(atual - 1));
  car.querySelector(".prox").addEventListener("click", () => ir(atual + 1));
  let auto = setInterval(() => ir(atual + 1), 4500);
  car.addEventListener("mouseenter", () => clearInterval(auto));
  car.addEventListener("mouseleave", () => { clearInterval(auto); auto = setInterval(() => ir(atual + 1), 4500); });
  ir(Math.floor(figs.length / 2));
});

/* formulário de contato -> abre o WhatsApp com a mensagem */
document.querySelectorAll(".form-zap").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const pagina = document.body.dataset.pagina || "site";
    const msg = `Olá! Meu nome é ${d.get("nome")}.\nTelefone: ${d.get("telefone")}\n\n${d.get("mensagem")}\n\n(enviado pela página ${pagina})`;
    window.open(linkZap(msg), "_blank", "noopener");
  });
});

/* animação suave ao rolar */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); } });
}, { threshold: 0, rootMargin: "0px 0px 120px 0px" }) : null;
document.querySelectorAll(".surge").forEach(el => io ? io.observe(el) : el.classList.add("visivel"));

document.querySelectorAll(".ano").forEach(s => s.textContent = new Date().getFullYear());
