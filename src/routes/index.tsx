import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Clock3, MapPin, Menu, Minus, Plus, ShoppingBag, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DOM AMBURGUER | Sabor que marca" },
      { name: "description", content: "Hambúrgueres artesanais, ingredientes seleccionados e muito sabor." },
      { property: "og:title", content: "DOM AMBURGUER | Sabor que marca" },
      { property: "og:description", content: "O teu próximo hambúrguer favorito está aqui." },
    ],
  }),
  component: Index,
});

const products = [
  { id: 1, name: "DOM Classic", category: "Clássicos", description: "Pão brioche, carne grelhada, cheddar, alface e molho especial.", price: 4500, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85", tag: "O favorito" },
  { id: 2, name: "Double Smash", category: "Clássicos", description: "Dois discos smash, queijo duplo e cebola caramelizada.", price: 6000, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=900&q=85", tag: "Mais pedido" },
  { id: 3, name: "BBQ Bacon", category: "Especiais", description: "Carne suculenta, bacon crocante, cheddar e barbecue.", price: 6500, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85", tag: "Especial" },
  { id: 4, name: "Crispy Chicken", category: "Especiais", description: "Frango crocante, queijo, alface e maionese de alho.", price: 5500, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85", tag: "" },
  { id: 5, name: "Batata DOM", category: "Acompanhamentos", description: "Batatas douradas com tempero especial.", price: 2500, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85", tag: "" },
  { id: 6, name: "Onion Rings", category: "Acompanhamentos", description: "Anéis de cebola leves e crocantes.", price: 3000, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=85", tag: "" },
  { id: 7, name: "Milkshake", category: "Bebidas", description: "Milkshake cremoso servido bem fresco.", price: 3500, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85", tag: "" },
  { id: 8, name: "Refrigerante", category: "Bebidas", description: "Bebida refrescante para acompanhar.", price: 1500, image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=900&q=85", tag: "" },
];
const categories = ["Todos", "Clássicos", "Especiais", "Acompanhamentos", "Bebidas"];
const money = (value: number) => new Intl.NumberFormat("pt-AO").format(value) + " Kz";

function Index() {
  const [category, setCategory] = useState("Todos");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const visible = useMemo(() => category === "Todos" ? products : products.filter((p) => p.category === category), [category]);
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0);
  const add = (id: number) => setCart((old) => ({ ...old, [id]: (old[id] || 0) + 1 }));
  const change = (id: number, delta: number) => setCart((old) => {
    const next = { ...old, [id]: Math.max(0, (old[id] || 0) + delta) };
    if (!next[id]) delete next[id];
    return next;
  });

  return (
    <main className="min-h-screen bg-[#f6f1e8] text-[#171714]">
      <div className="bg-[#f15a24] px-4 py-2 text-center text-[10px] font-bold tracking-[.28em] text-white">DOM AMBURGUER · SABOR QUE MARCA</div>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-black/10 bg-[#f6f1e8]/95 px-5 py-4 backdrop-blur md:px-12">
        <a href="#inicio" className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#171714] text-2xl font-black text-[#f15a24]">D.</span><span className="text-lg font-black leading-none tracking-tight">DOM <span className="text-[#f15a24]">AMBURGUER</span><small className="mt-1 block text-[8px] font-semibold tracking-[.3em] text-black/50">BURGERS & GOOD MOOD</small></span></a>
        <nav className={(mobileOpen ? "absolute left-0 top-full flex w-full flex-col border-b border-black/10 bg-[#f6f1e8] p-6 " : "hidden ") + "gap-6 text-sm font-semibold md:static md:flex md:w-auto md:flex-row md:border-0 md:bg-transparent md:p-0"}><a href="#inicio" onClick={() => setMobileOpen(false)}>Início</a><a href="#menu" onClick={() => setMobileOpen(false)}>Menu</a><a href="#sobre" onClick={() => setMobileOpen(false)}>A nossa história</a><a href="#contacto" onClick={() => setMobileOpen(false)}>Contacto</a></nav>
        <div className="flex items-center gap-2"><button onClick={() => setCartOpen(true)} className="flex items-center gap-2 rounded-full bg-[#171714] px-4 py-3 text-xs font-bold text-white"><ShoppingBag size={16}/> Pedido <span className="grid h-5 w-5 place-items-center rounded-full bg-[#f15a24] text-[10px]">{count}</span></button><button className="rounded-full border border-black/15 p-3 md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Abrir navegação"><Menu size={18}/></button></div>
      </header>

      <section id="inicio" className="grid min-h-[650px] items-center gap-10 overflow-hidden px-6 py-16 md:grid-cols-2 md:px-16 md:py-20">
        <div className="relative z-10"><p className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[.3em] text-[#f15a24]"><span className="h-px w-9 bg-[#f15a24]"/> FEITO PARA QUEM AMA COMER BEM</p><h1 className="max-w-2xl text-6xl font-black leading-[.92] tracking-[-.07em] md:text-8xl">NÃO É SÓ<br/>UM BURGER.<br/><span className="text-[#f15a24]">É DOM.</span></h1><p className="mt-7 max-w-md text-base leading-7 text-black/65">Ingredientes de qualidade, combinações irresistíveis e aquele sabor que fica na memória. A tua próxima paixão começa aqui.</p><div className="mt-8 flex flex-wrap items-center gap-5"><a href="#menu" className="inline-flex items-center gap-3 rounded-full bg-[#f15a24] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#d94716]">Explorar o menu <ArrowRight size={17}/></a><a href="#sobre" className="text-sm font-bold underline decoration-[#f15a24] underline-offset-4">Conhece a DOM ↗</a></div><p className="mt-12 text-[10px] font-bold tracking-[.2em] text-black/45">FRESCO · ARTESANAL · IRRESISTÍVEL</p></div>
        <div className="relative mx-auto w-full max-w-xl"><div className="absolute -inset-5 rotate-3 rounded-[2rem] bg-[#f15a24]"/><img className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl" src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=90" alt="Hambúrguer artesanal com queijo e vegetais"/><div className="absolute -bottom-5 -left-4 rounded-2xl bg-[#171714] px-6 py-5 text-white shadow-xl"><span className="block text-[9px] font-bold tracking-[.25em] text-[#f15a24]">O SABOR</span><b className="text-2xl">É NOSSO.</b></div></div>
      </section>

      <div className="overflow-hidden bg-[#171714] py-5 text-white"><div className="whitespace-nowrap text-center text-xs font-black tracking-[.35em]">MAIS SABOR ✳ MAIS ATITUDE ✳ MAIS DOM ✳ MAIS SABOR ✳ MAIS ATITUDE ✳ MAIS DOM ✳</div></div>

      <section id="menu" className="px-6 py-20 md:px-16 md:py-28"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="mb-4 text-[10px] font-bold tracking-[.3em] text-[#f15a24]">ESCOLHE O TEU FAVORITO</p><h2 className="text-5xl font-black tracking-[-.06em] md:text-7xl">O MENU <span className="text-[#f15a24]">DOM.</span></h2></div><p className="max-w-sm text-sm leading-6 text-black/55">Dos clássicos aos mais ousados, cada mordida tem personalidade.</p></div>
        <div className="my-9 flex flex-wrap gap-2">{categories.map((c) => <button key={c} onClick={() => setCategory(c)} className={"rounded-full border px-5 py-3 text-xs font-bold transition " + (category === c ? "border-[#171714] bg-[#171714] text-white" : "border-black/15 hover:border-[#f15a24]")}>{c}</button>)}</div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{visible.map((p) => <article key={p.id} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><div className="relative overflow-hidden"><img className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" src={p.image} alt={p.name} loading="lazy"/>{p.tag && <span className="absolute left-3 top-3 rounded-full bg-[#f15a24] px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-white">{p.tag}</span>}<button onClick={() => add(p.id)} className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-[#171714] text-white transition hover:bg-[#f15a24]" aria-label={"Adicionar " + p.name}><Plus/></button></div><div className="p-5"><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#f15a24]">{p.category}</p><h3 className="mt-2 text-xl font-black">{p.name}</h3><p className="mt-2 min-h-12 text-xs leading-5 text-black/55">{p.description}</p><strong className="mt-4 block text-base">{money(p.price)}</strong></div></article>)}</div><p className="mt-7 text-center text-[10px] text-black/40">Menu e preços ilustrativos para demonstração. Valores e disponibilidade sujeitos a confirmação.</p>
      </section>

      <section id="sobre" className="grid bg-[#171714] text-white md:grid-cols-2"><div className="min-h-[420px]"><img className="h-full max-h-[650px] w-full object-cover" src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=85" alt="Hambúrguer artesanal preparado na hora" loading="lazy"/></div><div className="flex flex-col justify-center px-8 py-16 md:px-16"><p className="mb-5 text-[10px] font-bold tracking-[.3em] text-[#f15a24]">MAIS DO QUE COMIDA</p><h2 className="text-5xl font-black leading-[.95] tracking-[-.06em] md:text-6xl">NASCEMOS<br/>PARA FAZER<br/><span className="text-[#f15a24]">BARULHO.</span></h2><p className="mt-7 max-w-md text-sm leading-7 text-white/60">A DOM AMBURGUER é atitude à mesa. Acreditamos que um bom hambúrguer começa com bons ingredientes, ganha vida nas mãos certas e termina com vontade de repetir.</p><a href="#menu" className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#f15a24] px-6 py-4 text-sm font-bold">Descobrir o menu <ArrowRight size={17}/></a></div></section>

      <section id="contacto" className="grid gap-12 px-6 py-20 md:grid-cols-2 md:px-16 md:py-24"><div><p className="mb-5 text-[10px] font-bold tracking-[.3em] text-[#f15a24]">VAMOS FALAR?</p><h2 className="text-5xl font-black leading-none tracking-[-.06em] md:text-7xl">A FOME NÃO<br/>ESPERA. <span className="text-[#f15a24]">NEM NÓS.</span></h2><p className="mt-6 max-w-md text-sm leading-7 text-black/55">Estamos a preparar os nossos canais de atendimento. Em breve poderás fazer o teu pedido directamente.</p></div><div className="space-y-6 rounded-3xl bg-white p-8"><div className="flex items-center gap-4"><Clock3 className="text-[#f15a24]"/><div><b className="block text-sm">Horário</b><span className="text-xs text-black/50">Por anunciar</span></div></div><div className="flex items-center gap-4"><MapPin className="text-[#f15a24]"/><div><b className="block text-sm">Localização</b><span className="text-xs text-black/50">Morada a confirmar</span></div></div><p className="border-t border-black/10 pt-5 text-[10px] leading-5 text-black/40">Os dados de contacto e funcionamento serão actualizados após confirmação.</p></div></section>
      <footer className="flex flex-col items-center justify-between gap-4 bg-[#171714] px-6 py-8 text-center text-[9px] font-bold tracking-[.2em] text-white/50 md:flex-row md:px-16"><b className="text-lg tracking-tight text-white">DOM <span className="text-[#f15a24]">AMBURGUER</span></b><span>© {new Date().getFullYear()} DOM AMBURGUER. TODOS OS DIREITOS RESERVADOS.</span><a href="#inicio" className="text-white">VOLTAR AO TOPO ↑</a></footer>

      {cartOpen && <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={() => setCartOpen(false)}><aside className="flex h-full w-full max-w-md flex-col bg-[#f6f1e8] p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}><div className="flex items-center justify-between border-b border-black/10 pb-5"><div><p className="text-[9px] font-bold tracking-[.25em] text-[#f15a24]">O TEU PEDIDO</p><h2 className="text-3xl font-black">Carrinho DOM.</h2></div><button onClick={() => setCartOpen(false)} aria-label="Fechar carrinho"><X/></button></div>{count === 0 ? <div className="flex flex-1 flex-col items-center justify-center text-center"><ShoppingBag size={40}/><h3 className="mt-4 text-xl font-black">Ainda está vazio.</h3><p className="mt-2 text-sm text-black/50">Escolhe os teus favoritos no menu.</p></div> : <><div className="flex-1 overflow-auto py-5">{products.filter((p) => cart[p.id]).map((p) => <div key={p.id} className="flex items-center gap-3 border-b border-black/10 py-4"><img src={p.image} alt={p.name} className="h-16 w-16 rounded-xl object-cover"/><div className="min-w-0 flex-1"><b className="block text-sm">{p.name}</b><span className="text-xs text-black/50">{money(p.price)}</span><div className="mt-2 flex items-center gap-3"><button onClick={() => change(p.id, -1)} aria-label="Diminuir"><Minus size={14}/></button><span className="text-xs font-bold">{cart[p.id]}</span><button onClick={() => change(p.id, 1)} aria-label="Aumentar"><Plus size={14}/></button></div></div><b className="text-xs">{money(p.price * cart[p.id])}</b></div>)}</div><div className="border-t border-black/10 pt-5"><div className="mb-4 flex justify-between text-sm"><span>Total estimado</span><b>{money(total)}</b></div><button onClick={() => alert("Este menu é uma demonstração. Para activar pedidos reais, precisamos do número oficial de WhatsApp e dos preços confirmados.")} className="flex w-full items-center justify-center gap-3 rounded-full bg-[#f15a24] px-6 py-4 text-sm font-bold text-white">Preparar pedido <ArrowRight size={17}/></button><p className="mt-3 text-center text-[9px] text-black/40">Pedidos reais serão activados após configuração do contacto oficial.</p></div></>}</aside></div>}
    </main>
  );
}
