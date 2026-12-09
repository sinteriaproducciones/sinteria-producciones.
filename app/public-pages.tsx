"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, ArrowRight, Check, ChevronRight, X, Menu, MessageCircle, Sparkles, PartyPopper, Mic2, Music2, Users, CalendarDays, FileCheck2, Play, MapPin, Mail, Heart, Star, Cake, Crown } from "lucide-react";
import { limaToday, money, whatsappLink, packagePrice, activePromotions, type SiteContent, type Media, type Package } from "../lib/content.ts";
import { API_ORIGIN } from "../lib/public-content.ts";
import { CopyContext, Copy, useCopy, SiteImage } from "./public-copy";
import {HomeHeroMedia,CatalogMediaStrip,HomeMoments} from "./public-media";
import {homeMedia} from "../lib/media-content.ts";
import { LegalContent, Modal, Viewer, questions } from "./public-site.tsx";

import {pages,SITE_BASE,SITE_ORIGIN,pageHref,videoHref,allPublicVideos,findPublicVideo,getCelebrationPage,type PageId} from "../lib/site-seo.ts";
import {WatchPage} from "./public-watch";
import { celebrationPages, rubiasVideoId } from "../lib/celebration-pages.ts";
export {pages,SITE_BASE,SITE_ORIGIN,pageHref,type PageId};
export const mediaHref = (path: string) => /^https:\/\//.test(path) ? path : /^\/media\/[a-f0-9-]{36}$/.test(path) ? API_ORIGIN+path : path.startsWith(SITE_BASE) ? path : SITE_BASE + path.replace(/^\.?\//, "");
const videoURL = mediaHref("media/portada-124865.mp4");
const posterURL = mediaHref("media/portada-124865.webp");
const heroPhoto = mediaHref("media/portada-fiesta-1536.webp");
const heroPhotoSmall = mediaHref("media/portada-fiesta-768.webp");
const heroMedia: Media = { id: "portada-fiesta", title: "Una celebración llena de alegría", category: "Horas locas", kind: "image", url: heroPhoto, published: true };
const coverMedia: Media = { id: "portada-124865", title: "Así se vive una hora loca con Sinteria", category: "Horas locas", kind: "video", url: videoURL, poster: posterURL, published: true };
const serviceList = [
  { icon: PartyPopper, name: "Hora loca", text: "Ese momento en que la celebración se enciende y todos se suman a la fiesta.", detail: "Personajes, baile e interacción para compartir con tus invitados.", color: "pink", image: "media/portada-fiesta-768.webp", alt: "Personajes de pelo rubio e invitados en una celebración", position: "50% 56%" },
  { icon: Star, name: "Personajes", text: "Tus favoritos llegan a la pista para llenar tu evento de risas y buenos momentos.", detail: "Consulta los personajes disponibles para tu fecha y arma tu combinación.", color: "purple", image: "media/117024.jpg", alt: "Tres personajes de Sinteria Producciones con sus trajes de show", position: "50% 14%" },
  { icon: Mic2, name: "Animación", text: "Conectamos con tus invitados y le damos ritmo a cada momento de tu celebración.", detail: "Coordinamos contigo la dinámica, el espacio y los detalles de tu evento.", color: "yellow", image: "media/117020.jpg", alt: "Invitados compartiendo una hora loca de Sinteria Producciones", position: "50% 35%" },
  { icon: Music2, name: "Shows y baile", text: "Música, movimiento y la energía que hace que nadie quiera quedarse sentado.", detail: "El alcance, la duración y los elementos incluidos se acuerdan antes de reservar.", color: "teal", image: "media/117018.jpg", alt: "Personajes e invitados compartiendo el show de Sinteria", position: "50% 30%" },
];

function visibleServices(content:SiteContent) {
  return (content.services || serviceList.map((s,i)=>({...s,id:String(i),published:true,price:null}))).filter(s=>s.published).map((s,i)=>({...s,icon:serviceList[i%4].icon,alt:s.name,position:i===1?"50% 18%":"50% 40%"}));
}

function Header({ page, whatsapp }: { page: PageId; whatsapp: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);
  return <><div className="sp-announcement"><span><Sparkles size={13} /><Copy value={" Diversión que hace la diferencia"}/></span><span><Copy value={"Lima sur "}/><span aria-hidden="true">·</span><Copy value={" Perteneciente a Sinteria Group"}/></span></div>
    <header className="sp-header"><div className="sp-container sp-nav-wrap"><a className="sp-logo" href={pageHref("inicio")} aria-label="Sinteria Producciones, inicio"><SiteImage imageKey="image_ac7ba28f" src={mediaHref("assets/sinteria-logo.png")} alt="Sinteria Producciones" width="186" height="66" /></a>
      <nav className={open ? "sp-nav is-open" : "sp-nav"} id="navegacion" aria-label="Navegación principal">{pages.filter(p => ["inicio", "servicios", "catalogo", "galeria", "contacto"].includes(p.id)).map(p => <a key={p.id} href={pageHref(p.id)} aria-current={page === p.id ? "page" : undefined}>{p.label}</a>)}</nav>
      <a className="sp-button sp-whatsapp sp-nav-cta" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /><Copy value={" Cotizar mi evento "}/><ArrowUpRight size={16} /></a>
      <button className="sp-menu-button" ref={toggle} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="navegacion" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div></header></>;
}

type IntroPage = Exclude<PageId, "inicio" | "video">;
type CelebrationPage = typeof celebrationPages[number];

const introPhotos: Record<Exclude<IntroPage, CelebrationPage["id"]>, { image: string; alt: string; position: string; caption: string }> = {
  servicios: { image: "media/117020.jpg", alt: "Invitados y personajes disfrutando una hora loca", position: "50% 35%", caption: "La diversión se vive juntos." },
  catalogo: { image: "media/117024.jpg", alt: "Tres personajes de Sinteria Producciones listos para la fiesta", position: "50% 18%", caption: "Tu combinación. Tu gran momento." },
  galeria: { image: "media/portada-fiesta-768.webp", alt: "Personajes de pelo rubio junto a los invitados de una celebración", position: "50% 50%", caption: "Recuerdos con toda la energía." },
  nosotros: { image: "media/117021.jpg", alt: "Dúo de personajes de Sinteria Producciones", position: "50% 20%", caption: "Sinteria Producciones · Sinteria Group" },
  contacto: { image: "media/117022.jpg", alt: "Personajes de Sinteria en una fiesta de cumpleaños", position: "50% 30%", caption: "Tu próxima fiesta empieza aquí." },
  condiciones: { image: "media/117020.jpg", alt: "Una celebración con personajes e invitados de Sinteria", position: "50% 35%", caption: "Coordinamos contigo cada detalle." },
  privacidad: { image: "media/117023.jpg", alt: "Personajes acompañando una celebración de Sinteria Producciones", position: "50% 30%", caption: "Conversemos con confianza." },
};

function PageIntro({ page, eyebrow, title, accent, text }: { page: Exclude<PageId, "inicio"|"video">; eyebrow: string; title: string; accent?: string; text: string }) {
  const landing = getCelebrationPage(page), copy = useCopy();
  const photo = landing
    ? { image: landing.image, alt: landing.alt, position: "50% 35%", caption: "Sinteria Producciones" }
    : introPhotos[page as keyof typeof introPhotos];
  if (!landing) {
    eyebrow = copy(eyebrow);
    title = copy(title);
    accent = accent ? copy(accent) : accent;
    text = copy(text);
  }
  return <section className="sp-page-intro sp-inner-intro"><div className="sp-container"><nav className="sp-breadcrumb" aria-label="Ruta de navegación"><a href={pageHref("inicio")}><Copy value={"Inicio"}/></a><ChevronRight size={14} />{landing && <><a href={pageHref("servicios")}>Servicios</a><ChevronRight size={14} /></>}<span aria-current="page">{pages.find(p => p.id === page)?.label}</span></nav>
    <div className="sp-intro-grid"><div className="sp-intro-copy"><p className="sp-eyebrow">{eyebrow}</p><h1>{title} {accent && <span>{accent}</span>}</h1><p className="sp-intro-text">{text}</p><div className="sp-intro-signature"><Sparkles size={17} /><span><Copy value={"HORA LOCA · PERSONAJES · ALEGRÍA"}/></span></div></div>
      <figure className="sp-intro-photo">{landing
        ? <img src={mediaHref(photo.image)} alt={photo.alt} width="960" height="720" fetchPriority="high" style={{ objectPosition: photo.position }} />
        : <SiteImage imageKey={"intro_"+page} src={mediaHref(photo.image)} alt={photo.alt} width="960" height="720" fetchPriority="high" style={{ objectPosition: photo.position }} />}<figcaption><Sparkles size={18} /><Copy value={photo.caption}/></figcaption><span className="sp-photo-corner" aria-hidden="true"><Star size={29} /></span></figure></div>
    </div><span className="sp-intro-star" aria-hidden="true">✦</span></section>;
}

function SectionHeading({ eyebrow, title, text, href, label }: { eyebrow: string; title: ReactNode; text?: string; href?: string; label?: string }) {
  const t=useCopy(); eyebrow=t(eyebrow); text=text?t(text):text; label=label?t(label):label;
  return <div className="sp-section-heading"><div><p className="sp-eyebrow">{eyebrow}</p><h2>{title}</h2>{text && <p>{text}</p>}</div>{href && <a className="sp-text-link" href={href}>{label} <ArrowUpRight size={20} /></a>}</div>;
}

function CatalogCards({ content }: { content: SiteContent }) {
  const [filter, setFilter] = useState("Todos");
  const types = [{ id: "Todos", text: "Todos" }, { id: "plan", text: "Planes" }, { id: "personaje", text: "Personajes" }, { id: "combo", text: "Combos" }, { id: "show", text: "Shows" }].filter(t => t.id === "Todos" || content.packages.some(p => (p.format || "plan") === t.id));
  const items = content.packages.filter(p => p.published && (filter === "Todos" || (p.format || "plan") === filter));
  return <>{types.length > 2 && <div className="sp-filters" aria-label="Filtrar catálogos">{types.map(t => <button key={t.id} className={filter === t.id ? "is-active" : ""} aria-pressed={filter === t.id} onClick={() => setFilter(t.id)}>{t.text}</button>)}</div>}
    <div className="sp-catalog-grid">{items.map((p, i) => <article className={p.featured ? "sp-plan is-featured" : "sp-plan"} key={p.id}><CatalogMediaStrip pack={p} fallback={content.brand.hero}/><div className="sp-plan-body"><span className="sp-plan-type">{p.subtitle}</span><h3>{p.name}</h3><p className="sp-plan-description">{p.description}</p><p className="sp-price">{p.price === null ? <strong><Copy value={"Conversemos"}/></strong> : <><strong>{money(packagePrice(p,content)!)}</strong>{packagePrice(p,content)!<p.price && <del>{money(p.price)}</del>}<span>{packagePrice(p,content)!<p.price?"precio en promoción":"precio de referencia"}</span></>}</p><ul>{p.includes.map(t => <li key={t}><Check size={16} />{t}</li>)}</ul><a className={p.featured ? "sp-button sp-primary" : "sp-button sp-outline"} href={pageHref("contacto") + "?plan=" + encodeURIComponent(p.id)}><Copy value={"Consultar este plan "}/><ArrowUpRight size={17} /></a></div></article>)}</div>
    <p className="sp-price-note"><Copy value={"Precios en soles. La disponibilidad, duración, movilidad y cualquier adicional se confirman en tu cotización antes de separar."}/></p></>;
}

function Gallery({ content, preview = false }: { content: SiteContent; preview?: boolean }) {
  const [filter, setFilter] = useState("Todos"), [selected, setSelected] = useState<Media | null>(null), [count, setCount] = useState(9);
  const all = content.gallery.filter(m => m.published);
  const visible = preview ? content.gallery.filter(m => m.published && m.kind === "image").slice(0, 3) : all.filter(m => filter === "Todos" || (filter === "Fotos" ? m.kind === "image" : m.kind !== "image"));
  const normalized = (m: Media) => ({ ...m, url: mediaHref(m.url), poster: m.poster ? mediaHref(m.poster) : undefined });
  return <>{!preview && <div className="sp-gallery-toolbar"><div className="sp-filters" aria-label="Filtrar galería">{["Todos", "Fotos", "Videos"].map(f => <button key={f} className={filter === f ? "is-active" : ""} aria-pressed={filter === f} onClick={() => { setFilter(f); setCount(9); }}>{f}</button>)}</div><p aria-live="polite">{visible.length} {visible.length === 1 ? "momento" : "momentos"}<Copy value={" para compartir"}/></p></div>}
    <div className={preview ? "sp-gallery-grid is-preview" : "sp-gallery-grid"}>{visible.slice(0, preview ? 3 : count).map((m, i) => m.kind!=="image"?<a className="sp-gallery-card" key={m.id} href={videoHref(m)} aria-label={`Ver video: ${m.title}`}><img src={mediaHref(m.poster||content.brand.hero)} alt={m.title} width="480" height="640" loading="lazy"/><span className="sp-media-type">VIDEO</span><span className="sp-gallery-play"><Play size={25}/></span><span className="sp-gallery-caption"><small>{m.category}</small><strong>{m.title}</strong><ArrowUpRight size={20}/></span></a>:<button className="sp-gallery-card" key={m.id} onClick={() => setSelected(normalized(m))} aria-label={`${m.kind === "image" ? "Ampliar foto" : "Reproducir video"}: ${m.title}`}><img src={mediaHref(m.kind === "image" ? m.url : m.poster || content.brand.hero)} alt={m.title} width="480" height="640" loading="lazy" /><span className="sp-media-type">{m.kind === "image" ? "FOTO" : "VIDEO"}</span>{m.kind !== "image" && <span className="sp-gallery-play"><Play size={25} fill="currentColor" /></span>}<span className="sp-gallery-caption"><small>{i === 0 && m.id === coverMedia.id ? "ASÍ SE VIVE LA FIESTA" : m.category}</small><strong>{m.title}</strong><ArrowUpRight size={20} /></span></button>)}</div>
    {!preview && count < visible.length && <div className="sp-centered"><button className="sp-button sp-outline" onClick={() => setCount(count + 9)}><Copy value={"Ver más momentos "}/><ArrowRight size={18} /></button></div>}
    {!preview&&allPublicVideos(content).length>0&&<nav className="sp-video-directory" aria-label="Videos de hora loca"><h2>Videos de nuestros shows y personajes</h2>{allPublicVideos(content).map(m=><a key={m.id} href={videoHref(m)}><Play size={14}/>{m.title}<ArrowUpRight size={14}/></a>)}</nav>}
    {selected && <Modal label={selected.title} close={() => setSelected(null)}><Viewer media={selected} close={() => setSelected(null)} /></Modal>}</>;
}

function HowToReserve() {
  return <section className="sp-reserve-section"><div className="sp-section sp-container"><SectionHeading eyebrow="DE TU IDEA A LA PISTA" title={<><Copy value={"Tu fiesta empieza"}/><span><Copy value={" con un mensaje."}/></span></>} text="Nos cuentas tu plan, coordinamos los detalles y hacemos que suceda." /><div className="sp-reserve-layout"><figure className="sp-reserve-photo"><SiteImage imageKey="image_e6466701" src={mediaHref("media/117021.jpg")} alt="Dos personajes de Sinteria listos para acompañar tu celebración" width="720" height="960" loading="lazy" /><figcaption><PartyPopper size={26} /><span><Copy value={"Tú pones la fecha."}/><strong><Copy value={"Nosotros, la diversión."}/></strong></span></figcaption></figure><div className="sp-steps">{[["01", "Cuéntanos tu idea", "Fecha, hora, distrito y qué quieres celebrar. Empecemos por lo que imaginas."], ["02", "Armamos tu propuesta", "Revisamos disponibilidad, personajes, duración y precio total por escrito."], ["03", "Separa tu fecha", "El adelanto acordado separa la fecha cuando confirmamos tu reserva."]].map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></div></section>;
}

function CallToParty({ whatsapp }: { whatsapp: string }) {
  return <section className="sp-container sp-cta-section"><div className="sp-cta"><SiteImage imageKey="image_faa2565b" className="sp-cta-photo" src={mediaHref("media/117023.jpg")} alt="" aria-hidden="true" width="960" height="720" loading="lazy" /><div><p className="sp-eyebrow"><Copy value={"TÚ PONES LA FECHA. NOSOTROS, LA DIVERSIÓN."}/></p><h2><Copy value={"¿Y si armamos"}/><br /><Copy value={"una fiesta increíble?"}/></h2><p><Copy value={"Cuéntanos qué celebras. Hagamos que sea un gran recuerdo."}/></p></div><div className="sp-cta-actions"><a className="sp-button sp-dark" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} /><Copy value={" Hablemos por WhatsApp "}/><ArrowUpRight size={18} /></a><a className="sp-cta-secondary" href={pageHref("contacto")}><Copy value={"Prefiero preparar mi consulta "}/><ArrowRight size={17} /></a></div><span aria-hidden="true" className="sp-cta-spark">✦</span></div></section>;
}

function Home({ content, whatsapp }: { content: SiteContent; whatsapp: string }) {
  return <><section className="sp-photo-hero" aria-labelledby="portada-titulo">
      <HomeHeroMedia content={content}/>
      <div className="sp-hero-shade" aria-hidden="true" />
      <div className="sp-container sp-photo-content"><div className="sp-photo-copy">
        <p className="sp-eyebrow"><Copy value={"HORA LOCA, ALEGRÍA Y MUCHA DIVERSIÓN"}/></p>
        <h1 id="portada-titulo">{content.brand.headline}<br /><span>{content.brand.highlight}</span></h1>
        <p className="sp-photo-description">{content.brand.description}</p>
        <div className="sp-hero-actions"><a className="sp-button sp-primary" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={21} /><Copy value={" Quiero mi hora loca "}/><ArrowRight size={20} /></a><a className="sp-button sp-outline" href={pageHref("catalogo")}><Copy value={"Explorar catálogos "}/><ArrowRight size={20} /></a></div>
        <div className="sp-hero-note"><span><MapPin size={18} /><Copy value={" Lima sur"}/></span><span><Sparkles size={18} /><Copy value={" Contacto directo"}/></span></div>
      </div></div>
    </section>
    {homeMedia(content).length>0&&<section className="sp-section sp-container sp-home-gallery"><SectionHeading eyebrow="ASÍ NOS DIVERTIMOS" title={<><Copy value={"Momentos reales."}/><span><Copy value={" Recuerdos increíbles."}/></span></>} text="Personajes, amigos y familia. Asómate a nuestras celebraciones y siente la energía." href={pageHref("galeria")} label="Fotos y videos" /><HomeMoments content={content}/></section>}
    <div className="sp-celebrations" aria-label="Celebramos contigo"><div className="sp-container">{([
      [Cake, "Cumpleaños", "hora-loca-para-cumpleanos"],
      [Heart, "Matrimonios", "hora-loca-para-matrimonios"],
      [Crown, "Quinceañeros", "hora-loca-para-quinceaneros"],
      [PartyPopper, "Eventos de empresa", "servicios"],
    ] as const).map(([Icon, label, destination]) => <span key={label}><Icon size={29} /><strong><a href={pageHref(destination)}>{label}</a></strong></span>)}</div></div>
    <section className="sp-services-showcase"><div className="sp-section sp-container"><SectionHeading eyebrow="HAY MUCHAS FORMAS DE CELEBRAR" title={<><Copy value={"Tu evento,"}/><span><Copy value={" con toda la energía."}/></span></>} href={pageHref("servicios")} label="Descubrir servicios" /><div className="sp-service-preview">{visibleServices(content).slice(0, 3).map(({ icon: Icon, name, text, color, image, alt, position }) => <a href={pageHref(name === "Hora loca" ? "hora-loca" : "servicios")} className={`sp-service-mini sp-service-with-photo sp-${color}`} key={name}><div className="sp-service-cover"><img src={mediaHref(image!)} alt={alt} width="640" height="420" loading="lazy" style={{ objectPosition: position }} /></div><div className="sp-service-card-body"><span className="sp-service-icon"><Icon size={31} /></span><h3>{name}</h3><p>{text}</p><span className="sp-service-more"><Copy value={"Conoce más "}/><ArrowRight size={19} /></span></div></a>)}</div></div></section>
    <section className="sp-section sp-party-catalog"><span className="sp-catalog-spark" aria-hidden="true"><Sparkles /><Crown /></span><div className="sp-container"><SectionHeading eyebrow="ELIGE TU PUNTO DE PARTIDA" title={<><Copy value={"Más personajes."}/><span><Copy value={" Más momentos."}/></span></>} text="Explora nuestros planes y encuentra la chispa de tu celebración." href={pageHref("catalogo")} label="Ver catálogos" /><CatalogCards content={content} /></div></section>

    <section className="sp-about-preview"><div className="sp-container sp-about-grid"><figure className="sp-about-photo"><SiteImage imageKey="image_f7492c41" src={mediaHref("media/117018.jpg")} alt="Personajes e invitados de una celebración de Sinteria" width="800" height="1000" loading="lazy" /><figcaption><Sparkles size={22} /><Copy value={"Diversión que hace la diferencia."}/></figcaption></figure><div className="sp-about-copy"><p className="sp-eyebrow"><Copy value={"SOMOS SINTERIA PRODUCCIONES"}/></p><h2><Copy value={"Nos tomamos en serio"}/><br /><span><Copy value={"hacerte sonreír."}/></span></h2><p><Copy value={"Creemos en las celebraciones que se viven juntos. Por eso coordinamos contigo los personajes, el show y cada detalle de tu reserva."}/></p><a href={pageHref("nosotros")} className="sp-text-link"><Copy value={"Conoce quiénes somos "}/><ArrowUpRight size={18} /></a><div className="sp-trust-box"><div><FileCheck2 size={25} /><span><small><Copy value={"IDENTIFICACIÓN DEL NEGOCIO"}/></small><strong><Copy value={"RUC "}/>{content.brand.ruc}</strong></span></div><div><MessageCircle size={25} /><span><small><Copy value={"CONVERSEMOS DIRECTAMENTE"}/></small><strong><Copy value={"WhatsApp "}/>{content.brand.whatsapp}</strong></span></div><div><Heart size={25} /><span><small><Copy value={"PERTENECIENTE A"}/></small><strong>{content.brand.group}</strong></span></div></div></div></div></section>
    <HowToReserve /><CallToParty whatsapp={whatsapp} /></>;
}

function Services({ content, whatsapp }: { content: SiteContent; whatsapp: string }) {
  return <><PageIntro page="servicios" eyebrow="TU CELEBRACIÓN TIENE SU PROPIO ESTILO" title="Shows de hora loca" accent="y animación." text="Personajes, animación y shows que conectan con tus invitados. Descubre cómo podemos acompañar tu gran día." />
    <section className="sp-section sp-container"><SectionHeading eyebrow="ELIGE CÓMO ENCENDER TU FIESTA" title={<><Copy value={"Cada show,"}/><span><Copy value={" una forma de sorprender."}/></span></>} text="Conoce nuestras propuestas y cuéntanos qué imaginas para tu celebración." /><div className="sp-services-grid">{visibleServices(content).map(({ icon: Icon, name, text, detail, color, image, alt, position, price }, i) => <article className={`sp-service-detail sp-service-detail-photo sp-${color}`} key={name}><div className="sp-detail-photo"><img src={mediaHref(image)} alt={alt} width="800" height="600" loading="lazy" style={{ objectPosition: position }} /><span className="sp-detail-number">0{i + 1}</span></div><div className="sp-service-detail-body"><span className="sp-service-icon"><Icon size={28} /></span><h2>{name}</h2>{price!==null&&<p className="sp-price"><strong>{money(price)}</strong></p>}<p>{text}</p><p className="sp-service-detail-note">{detail}</p><a className="sp-text-link" href={pageHref("contacto")}><Copy value={"Consultar servicio "}/><ArrowUpRight size={17} /></a></div></article>)}</div></section>
    <section className="sp-section sp-lilac-section"><div className="sp-container"><SectionHeading eyebrow="PARA ESOS DÍAS QUE IMPORTAN" title={<><Copy value={"Hay motivos de sobra"}/><span><Copy value={" para celebrar."}/></span></>} /><div className="sp-occasions">{([
      { name: "Cumpleaños", icon: Cake, image: "media/portada-fiesta-768.webp", position: "50% 50%", page: "hora-loca-para-cumpleanos" },
      { name: "Matrimonios", icon: Heart, image: "media/117020.jpg", position: "50% 35%", page: "hora-loca-para-matrimonios" },
      { name: "Quinceañeros", icon: Crown, image: "media/117022.jpg", position: "50% 25%", page: "hora-loca-para-quinceaneros" },
      { name: "Eventos de empresa", icon: Users, image: "media/117024.jpg", position: "50% 18%", page: "contacto" },
    ] as const).map(({ name, icon: Icon, image, position, page }, i) => <a className="sp-occasion-card" href={pageHref(page)} key={name}><SiteImage imageKey={"occasion_"+i} src={mediaHref(image)} alt="" width="600" height="760" loading="lazy" style={{ objectPosition: position }} /><span className="sp-occasion-index">0{i + 1}</span><div><Icon size={27} /><h3>{name}</h3><span><Copy value={"Hagamos de tu día una fiesta "}/><ArrowUpRight size={17} /></span></div></a>)}</div><div className="sp-info-line"><MapPin size={20} /><p><Copy value={"Atendemos en "}/><strong><Copy value={"Lima sur"}/></strong><Copy value={". Coordinamos contigo el lugar, accesos y condiciones del evento."}/></p></div></div></section>
    <section className="sp-container sp-section sp-celebration-detail">
      <h2>Encuentra el show para tu evento</h2>
      <CelebrationLinks ids={celebrationPages.map(page => page.id)} />
    </section><HowToReserve /><CallToParty whatsapp={whatsapp} /></>;

}

function CelebrationLinks({ ids }: { ids: readonly CelebrationPage["id"][] }) {
  return <ul className="sp-celebration-links">
    {ids.map(id => {
      const page = getCelebrationPage(id)!;
      return <li key={id}><a className="sp-button sp-outline" href={pageHref(id)}>{page.label}</a></li>;
    })}
  </ul>;
}

function CelebrationLanding({ page, content }: { page: CelebrationPage; content: SiteContent }) {
  const clip = page.id === "baile-de-las-rubias" ? findPublicVideo(content, rubiasVideoId) : undefined;
  const whatsapp = whatsappLink(content.brand.whatsapp, `¡Hola, Sinteria Producciones! Quiero saber más sobre ${page.label.toLocaleLowerCase("es")} para mi evento.`);
  return <>
    <PageIntro page={page.id} eyebrow="SHOWS Y EVENTOS" title={page.heading} accent={page.accent} text={page.intro} />
    <article className="sp-container sp-section sp-celebration-detail">
      {clip && <a className="sp-button sp-primary" href={videoHref(clip)}><Play size={18} /> Ver el video del baile de las rubias</a>}
      {page.details.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
      <div className="sp-watch-actions">
        <a className="sp-button sp-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Consultar por WhatsApp</a>
        <a className="sp-button sp-outline" href={pageHref("catalogo")}>Ver planes y personajes</a>
        <a className="sp-text-link" href={pageHref("contacto")}>Preparar mi consulta</a>
      </div>
      <section aria-label="Otras opciones para tu fiesta">
        <h2>Otras opciones para tu fiesta</h2>
        <CelebrationLinks ids={page.related} />
      </section>
    </article>
  </>;
}

function Catalog({ content, whatsapp }: { content: SiteContent; whatsapp: string }) {
  return <><PageIntro page="catalogo" eyebrow="EL PRIMER PASO HACIA UNA GRAN FIESTA" title="Paquetes y personajes" accent="de hora loca." text="Empieza por estos planes y cuéntanos qué personajes te gustaría tener. Coordinamos contigo la disponibilidad y los detalles." /><section className="sp-section sp-container"><CatalogCards content={content} /><div className="sp-custom-plan"><SiteImage imageKey="image_ca3148b2" className="sp-custom-photo" src={mediaHref("media/117019.jpg")} alt="Personaje de tiburón azul de Sinteria" width="320" height="320" loading="lazy" /><div><h2><Copy value={"¿Tienes otra combinación en mente?"}/></h2><p><Copy value={"Escríbenos para consultar personajes, combos y una propuesta para tu evento."}/></p></div><a className="sp-button sp-outline" href={pageHref("contacto")}><Copy value={"Armar mi propuesta "}/><ArrowUpRight size={18} /></a></div></section><CallToParty whatsapp={whatsapp} /></>;
}

function About({ content, whatsapp }: { content: SiteContent; whatsapp: string }) {
  return <><PageIntro page="nosotros" eyebrow="ALEGRÍA CON NOMBRE PROPIO" title="Mucho gusto." accent="Somos Sinteria." text="Somos Sinteria Producciones, perteneciente a Sinteria Group. Nos encanta acompañar esos momentos en que todos tienen un buen motivo para celebrar." /><section className="sp-section sp-container sp-story-grid"><div className="sp-story-photo"><SiteImage imageKey="image_480d6b86" src={mediaHref("media/117024.jpg")} alt="Personajes de Sinteria Producciones listos para la celebración" width="800" height="900" /><span className="sp-photo-sticker"><Copy value={"Diversión que hace"}/><br /><strong><Copy value={"la diferencia."}/></strong></span></div><div className="sp-story-copy"><p className="sp-eyebrow"><Copy value={"PERSONAJES, RITMO Y BUENOS MOMENTOS"}/></p><h2><Copy value={"Queremos ser parte"}/><br /><Copy value={"de tu próxima historia."}/></h2><p><Copy value={"Una hora loca se disfruta cuando los personajes y los invitados se encuentran en la pista. Nos gusta crear ese momento con energía, baile y cercanía."}/></p><p><Copy value={"Antes del evento, conversamos contigo para elegir el servicio, comprobar la disponibilidad y dejar por escrito lo que incluye tu propuesta."}/></p><div className="sp-story-values">{[[CalendarDays, "Coordinación contigo", "Tu fecha y el alcance se confirman por escrito."], [MessageCircle, "Contacto directo", "Nos encuentras en nuestro WhatsApp oficial."], [FileCheck2, "Información visible", `RUC ${content.brand.ruc} · ${content.brand.group}`]].map(([Icon, title, text]) => { const I = Icon as typeof CalendarDays; return <div key={String(title)}><I size={24} /><span><strong>{String(title)}</strong><p>{String(text)}</p></span></div>; })}</div><a className="sp-button sp-primary" href={pageHref("contacto")}><Copy value={"Cuéntanos qué celebras "}/><ArrowUpRight size={18} /></a></div></section><CallToParty whatsapp={whatsapp} /></>;
}

function Contact({ content, whatsapp }: { content: SiteContent; whatsapp: string }) {
  const [selectedPackage, setSelectedPackage] = useState(""), [quoteHref, setQuoteHref] = useState(""), [error, setError] = useState("");
  const [minimumDate, setMinimumDate] = useState("");
  useEffect(() => { setMinimumDate(limaToday()); const plan = new URLSearchParams(window.location.search).get("plan"); if (plan && content.packages.some(p => p.id === plan)) setSelectedPackage(plan); }, [content]);
  const [sending,setSending]=useState(false),[registered,setRegistered]=useState(false);
  const requestId=useRef("");
  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setQuoteHref(""); setRegistered(false);
    const data = new FormData(event.currentTarget), date = String(data.get("date") || ""), time = String(data.get("time") || "");
    const start = Date.parse(`${date}T${time}:00-05:00`);
    if (!Number.isFinite(start) || start <= Date.now()) { setError("Elige una fecha y hora futuras para tu evento."); return; }
    const p = content.packages.find(p => p.id === selectedPackage);
    const name = String(data.get("name") || "").trim(), district = String(data.get("district") || "").trim();
    if (!name || !district) { setError("Completa tu nombre y el distrito de tu evento."); return; }
    const message = `¡Hola, Sinteria Producciones! Quisiera una cotización.\n\nMi nombre: ${name}\nEvento: ${data.get("event")}\nFecha: ${date.split("-").reverse().join("/")}\nHora de inicio: ${time} (hora de Lima)\nDistrito / lugar: ${district}\nServicio: ${p ? `${p.name} (${p.subtitle})${p.price !== null ? ` · referencia ${money(packagePrice(p,content)!)}` : ""}` : "Quiero una propuesta personalizada"}\nInvitados aproximados: ${data.get("guests") || "Por confirmar"}\nComentarios: ${String(data.get("message") || "").trim() || "Sin comentarios adicionales"}\n\nHe leído las condiciones de reserva y cancelación. Quiero consultar disponibilidad y el precio total antes de separar.`;
    setSending(true);
    if (!requestId.current) requestId.current=crypto.randomUUID();
    try {
      const response=await fetch(API_ORIGIN+"/api/reservations",{method:"POST",credentials:"omit",headers:{"Content-Type":"application/json"},body:JSON.stringify({requestId:requestId.current,name,phone:String(data.get("phone")||""),event:String(data.get("event")||""),district,date,time,packageId:selectedPackage,guests:String(data.get("guests")||""),message:String(data.get("message")||""),website:String(data.get("website")||""),accepted:data.get("accepted")==="on"})});
      const result=await response.json() as {error?:string};
      if(!response.ok)throw new Error(result.error||"No pudimos guardar tu consulta.");
      setRegistered(true);
    }catch(e){setError((e as Error).message+" Puedes enviarnos tu consulta directamente por WhatsApp.");}
    finally{setSending(false);setQuoteHref(whatsappLink(content.brand.whatsapp, message));}
  }
  return <><PageIntro page="contacto" eyebrow="TU FIESTA ESTÁ A UN MENSAJE" title="Cuéntanos tu idea." accent="Nosotros nos sumamos." text="Completa los datos y prepara tu consulta, o escríbenos directamente. Te ayudamos a elegir el show para tu celebración." /><section className="sp-section sp-container sp-contact-grid"><div className="sp-contact-info"><figure className="sp-contact-photo"><SiteImage imageKey="contact_photo" src={heroPhotoSmall} alt="Personajes de Sinteria junto a los invitados de una fiesta" width="768" height="576" loading="lazy" /><figcaption><Heart size={18} /><Copy value={"Hagamos que tu fecha sea especial."}/></figcaption></figure><span className="sp-contact-icon"><MessageCircle size={32} /></span><h2><Copy value={"Hablemos de"}/><br /><Copy value={"tu gran día."}/></h2><p><Copy value={"Te atenderemos por WhatsApp para revisar tu fecha, los personajes y todos los detalles."}/></p><a className="sp-contact-direct" href={whatsapp} target="_blank" rel="noopener noreferrer"><span><small><Copy value={"WHATSAPP OFICIAL"}/></small><strong>+{content.brand.whatsapp}</strong></span><ArrowUpRight size={24} /></a><div className="sp-contact-data"><p><MapPin size={19} /> {content.brand.coverage}</p><a href={`mailto:${content.brand.email}`}><Mail size={19} />{content.brand.email}</a><p><FileCheck2 size={19} /><Copy value={" RUC "}/>{content.brand.ruc}</p></div><div className="sp-contact-socials"><p><Copy value={"También estamos en"}/></p>{content.socials.facebook && <a href={content.socials.facebook} target="_blank" rel="noopener noreferrer"><Copy value={"Facebook "}/><ArrowUpRight size={17} /></a>}{content.socials.instagram && <a href={content.socials.instagram} target="_blank" rel="noopener noreferrer"><Copy value={"Instagram "}/><ArrowUpRight size={13}/></a>}{content.socials.tiktok && <a href={content.socials.tiktok} target="_blank" rel="noopener noreferrer"><Copy value={"TikTok "}/><ArrowUpRight size={17} /></a>}</div><aside className="sp-reservation-aside"><CalendarDays size={23} /><h3><Copy value={"Tu adelanto separa la fecha."}/></h3><p><Copy value={"Si cancelas con más de 72 horas de anticipación, se devuelve. Si faltan 72 horas o menos, el adelanto de separación no es reembolsable."}/></p><a href={pageHref("condiciones")}><Copy value={"Leer condiciones completas "}/><ArrowUpRight size={15} /></a></aside></div>
      <form className="sp-quote-form" onSubmit={prepare} onChange={() => { setQuoteHref(""); setError(""); setRegistered(false); requestId.current=""; }}><div className="sp-form-heading"><Sparkles size={24} /><div><h2><Copy value={"Tu evento, a tu manera."}/></h2><p><Copy value={"Empecemos con estos detalles."}/></p></div></div><label><Copy value={"¿Cómo te llamas?"}/><input name="name" autoComplete="given-name" required maxLength={80} placeholder="Tu nombre" /></label><label><Copy value={"Tu celular / WhatsApp"}/><input name="phone" type="tel" autoComplete="tel" required maxLength={22} pattern="[+0-9 ()-]{7,22}" placeholder="Ej. 999 123 456"/></label><label className="sp-honeypot" aria-hidden="true"><Copy value={"Sitio web"}/><input name="website" autoComplete="off" tabIndex={-1}/></label><div className="sp-form-row"><label><Copy value={"¿Qué celebras?"}/><select name="event" required defaultValue=""><option value="" disabled><Copy value={"Elige tu evento"}/></option>{["Cumpleaños", "Matrimonio", "Quinceañero", "Evento de empresa", "Otra celebración"].map(t => <option key={t}>{t}</option>)}</select></label><label><Copy value={"Distrito o lugar"}/><input name="district" required maxLength={120} placeholder="Ej. San Juan de Miraflores" /></label></div><div className="sp-form-row"><label><Copy value={"Fecha del evento"}/><input type="date" name="date" min={minimumDate || undefined} required /></label><label><Copy value={"Hora de inicio"}/><input type="time" name="time" required /></label></div><label><Copy value={"¿Qué plan te interesa?"}/><select value={selectedPackage} onChange={e => setSelectedPackage(e.target.value)} name="package"><option value=""><Copy value={"Quiero una propuesta a medida"}/></option>{content.packages.filter(p => p.published).map(p => <option key={p.id} value={p.id}>{p.name} · {p.subtitle}</option>)}</select></label><label><Copy value={"Invitados aproximados "}/><span><Copy value={"(opcional)"}/></span><input name="guests" type="number" min="1" max="100000" placeholder="Ej. 50" /></label><label><Copy value={"Algo más que quieras contarnos "}/><span><Copy value={"(opcional)"}/></span><textarea name="message" maxLength={1000} rows={3} placeholder="Tus personajes favoritos, la temática o una idea especial…" /></label><label className="sp-checkbox"><input type="checkbox" name="accepted" required /><span><Copy value={"He leído las "}/><a href={pageHref("condiciones")} target="_blank" rel="noopener noreferrer"><Copy value={"condiciones de reserva y cancelación"}/></a><Copy value={" y la "}/><a href={pageHref("privacidad")} target="_blank" rel="noopener noreferrer"><Copy value={"política de privacidad"}/></a>.</span></label>{error && <p className="sp-form-error" role="alert">{error}</p>}<button className="sp-button sp-primary sp-full" type="submit" disabled={sending}>{sending?"Enviando...":"Enviar consulta"} <ArrowRight size={19} /></button>{quoteHref && <div className="sp-quote-ready" role="status"><Check size={23} /><p>{registered?"Tu solicitud quedó registrada. También puedes continuar por WhatsApp.":"Tu mensaje está listo para enviarlo por WhatsApp."}</p><a className="sp-button sp-whatsapp sp-full" href={quoteHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /><Copy value={" Abrir WhatsApp "}/><ArrowUpRight size={18} /></a></div>}<p className="sp-form-footnote"><Copy value={"Al enviar, guardamos tu solicitud para atenderte. La reserva se confirma directamente contigo y está sujeta a disponibilidad."}/></p></form></section>
    <section className="sp-section sp-lilac-section"><div className="sp-container sp-faq-layout"><div><p className="sp-eyebrow"><Copy value={"ANTES DE QUE SUENE LA MÚSICA"}/></p><h2><Copy value={"Resolvamos"}/><br /><Copy value={"tus dudas."}/></h2><p><Copy value={"Queremos que reserves con claridad."}/></p><SiteImage imageKey="image_f7492c41" className="sp-faq-photo" src={mediaHref("media/117018.jpg")} alt="Personajes compartiendo una celebración con los invitados" width="720" height="640" loading="lazy" /></div><div className="sp-faq">{questions.map(([q, a]) => <details key={q}><summary><Copy value={q}/><span aria-hidden="true">+</span></summary><p><Copy value={a}/></p></details>)}</div></div></section></>;
}

function Footer({ content, whatsapp }: { content: SiteContent; whatsapp: string }) {
  return <footer className="sp-footer"><div className="sp-container"><div className="sp-footer-top"><div className="sp-footer-brand"><a href={pageHref("inicio")}><SiteImage imageKey="image_ac7ba28f" src={mediaHref("assets/sinteria-logo.png")} alt="Sinteria Producciones" width="210" height="75" loading="lazy" /></a><p><Copy value={"Diversión que hace la diferencia."}/></p><span><Copy value={"Perteneciente a "}/><strong>{content.brand.group}</strong></span></div><div><h3><Copy value={"Descubre Sinteria"}/></h3><nav aria-label="Navegación del pie de página">{pages.filter(p => ["servicios", "catalogo", "galeria", "nosotros"].includes(p.id)).map(p => <a key={p.id} href={pageHref(p.id)}>{p.label}</a>)}</nav></div><div className="sp-footer-contact"><h3><Copy value={"Hagamos una fiesta"}/></h3><a href={whatsapp} target="_blank" rel="noopener noreferrer"><Copy value={"WhatsApp: +"}/>{content.brand.whatsapp} <ArrowUpRight size={15} /></a><a href={`mailto:${content.brand.email}`}>{content.brand.email}</a><p>{content.brand.coverage}</p><div className="sp-social-links">{content.socials.facebook && <a href={content.socials.facebook} target="_blank" rel="noopener noreferrer"><Copy value={"Facebook "}/><ArrowUpRight size={13} /></a>}{content.socials.instagram && <a href={content.socials.instagram} target="_blank" rel="noopener noreferrer"><Copy value={"Instagram "}/><ArrowUpRight size={13}/></a>}{content.socials.tiktok && <a href={content.socials.tiktok} target="_blank" rel="noopener noreferrer"><Copy value={"TikTok "}/><ArrowUpRight size={13} /></a>}</div></div></div><div className="sp-footer-bottom"><p>© {new Date().getFullYear()}<Copy value={" Sinteria Producciones "}/><span>·</span><Copy value={" RUC "}/>{content.brand.ruc}</p><nav aria-label="Información legal"><a href={pageHref("condiciones")}><Copy value={"Términos y condiciones"}/></a><a href={pageHref("privacidad")}><Copy value={"Privacidad"}/></a><a href={`mailto:${content.brand.email}?subject=Atenci%C3%B3n%20y%20reclamos`}><Copy value={"Atención y reclamos"}/></a></nav></div></div></footer>;
}

export default function PublicPages({ content, page, liveReady=false, videoId }: { content: SiteContent; page: PageId; liveReady?:boolean; videoId?:string }) {
  const whatsapp = whatsappLink(content.brand.whatsapp, "¡Hola, Sinteria Producciones! Quiero cotizar un show para mi evento.");
  const landing = getCelebrationPage(page);
  return <CopyContext.Provider value={content}><div className={`sp-site sp-page-${page} ${liveReady?"sp-data-ready":"sp-data-pending"}`} data-theme="neon"><a className="sp-skip-link" href="#contenido"><Copy value={"Ir al contenido"}/></a><Header page={page==="video"?"galeria":page} whatsapp={whatsapp} /><main id="contenido">{activePromotions(content).map(p=><aside className="sp-promotion" key={p.id}><Sparkles size={22}/><div><strong>{p.title}</strong><p>{p.description}</p></div><span>{p.kind==="percentage"?`${p.amount}% de descuento`:`${money(p.amount)} de descuento`}</span></aside>)}{landing ? <CelebrationLanding page={landing} content={content} /> : page === "video"?<WatchPage content={content} videoId={videoId}/>:page === "inicio" ? <Home content={content} whatsapp={whatsapp} /> : page === "servicios" ? <Services content={content} whatsapp={whatsapp} /> : page === "catalogo" ? <Catalog content={content} whatsapp={whatsapp} /> : page === "galeria" ? <><PageIntro page="galeria" eyebrow="AQUÍ SE SIENTE LA ENERGÍA" title="Momentos reales." accent="Recuerdos increíbles." text="Asómate a nuestras celebraciones. Explora las fotos, reproduce los videos y encuentra la inspiración para tu próximo evento." /><section className="sp-section sp-container"><Gallery content={content} /></section><CallToParty whatsapp={whatsapp} /></> : page === "nosotros" ? <About content={content} whatsapp={whatsapp} /> : page === "contacto" ? <Contact content={content} whatsapp={whatsapp} /> : <><PageIntro page={page as "condiciones" | "privacidad"} eyebrow="INFORMACIÓN PARA CELEBRAR CON CLARIDAD" title={page === "condiciones" ? "Términos y condiciones." : "Política de privacidad."} text={page === "condiciones" ? "Conoce cómo coordinamos tu reserva, el adelanto y las solicitudes de cambio o cancelación." : "Conoce cómo se utiliza la información que decides compartir al consultar por nuestros servicios."} /><section className="sp-container sp-section sp-legal"><LegalContent type={page === "condiciones" ? "terms" : "privacy"} content={content} hasAdmin={false} /><a className="sp-button sp-outline" href={pageHref("contacto")}><Copy value={"Consultar con Sinteria "}/><ArrowUpRight size={18} /></a></section></>}</main><Footer content={content} whatsapp={whatsapp} /><a className="sp-floating-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Hablar con Sinteria por WhatsApp"><MessageCircle size={24} /><span><Copy value={"¡Armemos tu fiesta!"}/></span></a></div></CopyContext.Provider>;
}
