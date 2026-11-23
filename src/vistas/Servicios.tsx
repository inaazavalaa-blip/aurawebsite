import Link from "next/link";
import Acordeon from "@/components/Acordeon";
import Reveal from "@/components/Reveal";
import { MarcoArco } from "@/components/ornamentos/Marcos";
import { contenedor, LlamadoFinal } from "@/components/secciones/Comunes";
import { Encabezado, Flecha, IconoWhatsApp } from "@/components/ui";
import { pasosProceso, whatsappUrl, type Categoria, type Paquete } from "@/content/categorias";
import { ruta, type Lang } from "@/i18n/config";
import { dic } from "@/i18n/diccionarios";

export default function Servicios({ lang, cat }: { lang: Lang; cat: Categoria }) {
  const d = dic(lang);
  const t = d.servicios;

  return (
    <>
      <section className="bg-hero text-hero-fg">
        <div className={`${contenedor} py-16 md:py-24`}>
          <Reveal>
            <p className="versalitas">{t.eyebrow}</p>
            <h1 className="titulo mt-6 text-[clamp(3rem,7vw,6.2rem)]">
              {t.titulo} <em className={cat.slug === "mujer" ? "" : "texto-dorado"}>{t.enfasis}</em>
            </h1>
            <p className="mt-8 max-w-lg text-[1.02rem] leading-[1.8] opacity-85">{t.texto}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-papel">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 md:grid-cols-[1fr_1.25fr] md:items-start md:px-10 md:py-32">
          {cat.paquetes.map((p, i) => (
            <Reveal key={p.id} delay={i * 120}>
              {p.premium ? (
                <TarjetaPremium p={p} lang={lang} cat={cat} />
              ) : (
                <TarjetaPaquete p={p} lang={lang} cat={cat} />
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-flora">
        <div className={`${contenedor} py-20 md:py-28`}>
          <Reveal>
            <Encabezado eyebrow={t.procesoEyebrow} centrado>
              {t.procesoTitulo} <em>{t.procesoEnfasis}</em>
            </Encabezado>
          </Reveal>
          <ol className="mt-16 grid gap-10 md:grid-cols-4">
            {pasosProceso[lang].map((p, i) => (
              <Reveal as="li" key={p.titulo} delay={i * 110} className="border-t border-tinta/25 pt-6">
                <span className="titulo text-5xl italic">{p.numeral}</span>
                <h3 className="titulo mt-4 text-2xl">{p.titulo}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-tinta/75">{p.texto}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-papel-2">
        <div className={`${contenedor} py-20 md:py-28`}>
          <Reveal>
            <Encabezado eyebrow={t.compEyebrow} centrado>
              {t.compTitulo} <em className="text-oro">{t.compEnfasis}</em>
            </Encabezado>
          </Reveal>
          <Reveal delay={120} className="mt-14 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-tinta/30">
                  <th className="py-4 font-normal" />
                  {cat.paquetes.map((p) => (
                    <th
                      key={p.nombre}
                      className={`titulo px-4 py-4 text-center text-xl font-normal ${p.premium ? "rounded-t-2xl bg-laca text-champan" : ""}`}
                    >
                      {p.corto}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.comparativa.map((fila) => (
                  <tr key={fila.rasgo} className="border-b border-linea">
                    <th className="py-4 pr-4 text-[0.92rem] font-normal">{fila.rasgo}</th>
                    {fila.valores.map((v, i) => (
                      <td
                        key={i}
                        className={`px-4 py-4 text-center text-[0.9rem] ${v === "✓" ? "text-oro" : v === "—" ? "text-suave/50" : ""} ${
                          cat.paquetes[i]?.premium ? "bg-laca/[0.04]" : ""
                        }`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="bg-papel">
        <div className={`${contenedor} py-20 md:py-28`}>
          <Reveal>
            <Encabezado eyebrow={t.extrasEyebrow} centrado>
              {t.extrasTitulo} <em className="text-oro">{t.extrasEnfasis}</em>
            </Encabezado>
            <p className="mx-auto mt-6 max-w-xl text-center leading-[1.8] text-suave">{t.extrasTexto}</p>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.extras.map((extra, i) => (
              <Reveal key={extra.nombre} delay={i * 100} className="flex flex-col rounded-[2rem] border border-oro/40 bg-papel-2 p-7">
                <h3 className="titulo text-2xl">{extra.nombre}</h3>
                <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-suave">{extra.texto}</p>
                <a
                  href={whatsappUrl(d.wa.extra(extra.nombre, cat.label))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 border-b border-tinta/30 pb-1 text-[0.72rem] tracking-[0.14em] uppercase hover:border-tinta"
                >
                  <IconoWhatsApp className="h-4 w-4" /> {t.extrasBoton}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-papel-2">
        <div className={`${contenedor} grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]`}>
          <Reveal>
            <Encabezado eyebrow={t.faqEyebrow}>
              {t.faqTitulo} <em className="text-oro">{t.faqEnfasis}</em>
            </Encabezado>
          </Reveal>
          <Reveal delay={120}>
            <Acordeon items={t.preguntas} />
          </Reveal>
        </div>
      </section>

      <LlamadoFinal lang={lang} cat={cat} />
    </>
  );
}

type PropsTarjeta = { p: Paquete; lang: Lang; cat: Categoria };

/** Paquete clásico: arco dorado sobre papel, con su lista completa. */
function TarjetaPaquete({ p, lang, cat }: PropsTarjeta) {
  const d = dic(lang);
  const t = d.servicios;
  return (
    <MarcoArco className="h-full">
      <div className="flex h-full flex-col bg-papel px-8 pb-10 pt-24 text-center">
        <p className="versalitas text-[0.6rem] text-oro">{p.etiqueta}</p>
        <h2 className="titulo mt-4 text-[2.1rem]">{p.nombre}</h2>
        <p className="mt-4 text-[0.9rem] leading-relaxed text-suave">{p.descripcion}</p>
        <p className="titulo mt-8 text-4xl">{p.usd}</p>
        <p className="text-[0.75rem] opacity-60">{p.mxn}</p>
        <ul className="mt-8 flex-1 space-y-3 border-t border-current/15 pt-6 text-left text-[0.88rem]">
          {p.incluye.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="shrink-0 text-oro" aria-hidden>
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
        <Link
          href={`${ruta(lang, cat.slug, "contratar")}?paquete=${p.id}`}
          className="mt-10 inline-flex items-center justify-center gap-3 rounded-full bg-laca px-6 py-4 text-[0.72rem] tracking-[0.16em] text-papel uppercase transition hover:bg-tinta"
        >
          {t.quiero} <Flecha />
        </Link>
        <a
          href={whatsappUrl(d.wa.paquete(p.nombre, cat.label))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center gap-2 text-[0.72rem] tracking-[0.12em] uppercase opacity-70 hover:opacity-100"
        >
          <IconoWhatsApp className="h-4 w-4" /> {t.preguntar}
        </a>
      </div>
    </MarcoArco>
  );
}

const romanos = ["I", "II", "III", "IV", "V", "VI"];

/** Experiencia premium: arco champán sobre laca, con sus beneficios exclusivos numerados. */
function TarjetaPremium({ p, lang, cat }: PropsTarjeta) {
  const d = dic(lang);
  const t = d.servicios;
  const [marca, nombre] = p.nombre.includes(" · ") ? p.nombre.split(" · ") : [null, p.nombre];
  return (
    <MarcoArco champan className="h-full">
      <div className="relative flex h-full flex-col bg-laca px-7 pb-10 pt-28 text-papel sm:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgb(214_195_157/0.2),transparent_70%)]"
        />

        <div className="relative text-center">
          <p className="versalitas text-[0.6rem] text-champan">
            <span aria-hidden>✦ </span>
            {p.etiqueta}
            <span aria-hidden> ✦</span>
          </p>
          <h2 className="mt-7">
            {marca && <span className="versalitas block text-[0.72rem] tracking-[0.55em] text-champan/80">{marca}</span>}
            <span className="titulo texto-champan mt-3 block text-[2.5rem] leading-[1.05] sm:text-[3.1rem]">{nombre}</span>
          </h2>
          <p className="titulo mx-auto mt-6 max-w-md text-[1.15rem] text-papel/85 italic" style={{ lineHeight: 1.45 }}>
            {p.descripcion}
          </p>
          <div aria-hidden className="champan mx-auto mt-9 h-px w-24" />
          <p className="titulo mt-9 text-5xl">{p.usd}</p>
          <p className="mt-1 text-[0.75rem] opacity-60">{p.mxn}</p>
        </div>

        <ul className="relative mt-10 space-y-2 text-center text-[0.86rem]">
          {p.incluye.map((item) => (
            <li key={item} className="mx-auto w-fit rounded-full border border-champan/40 px-5 py-2.5">
              <span className="text-champan" aria-hidden>
                ✓{" "}
              </span>
              {item}
            </li>
          ))}
        </ul>

        {p.exclusivos && (
          <>
            <p className="versalitas relative mt-10 text-center text-[0.6rem] text-champan">{t.ademas}</p>
            <ol className="relative mt-5 flex-1 divide-y divide-champan/20 border-y border-champan/20 text-left">
              {p.exclusivos.map((b, i) => (
                <li key={b.titulo} className="grid grid-cols-[2.75rem_1fr] gap-4 py-6">
                  <span className="titulo pt-0.5 text-[1.7rem] text-champan italic" aria-hidden>
                    {romanos[i]}
                  </span>
                  <div>
                    <h3 className="titulo text-[1.35rem] leading-tight">{b.titulo}</h3>
                    <p className="mt-2 text-[0.87rem] leading-relaxed text-papel/70">{b.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}

        {p.entrega && <p className="relative mt-7 text-center text-[0.82rem] text-champan">{p.entrega}</p>}

        <Link
          href={`${ruta(lang, cat.slug, "contratar")}?paquete=${p.id}`}
          className="champan relative mt-8 inline-flex items-center justify-center gap-3 rounded-full px-6 py-4 text-[0.72rem] font-medium tracking-[0.16em] text-laca uppercase transition hover:brightness-110"
        >
          {t.quiero} <Flecha />
        </Link>
        <a
          href={whatsappUrl(d.wa.paquete(p.nombre, cat.label))}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-4 inline-flex items-center justify-center gap-2 text-[0.72rem] tracking-[0.12em] uppercase opacity-70 hover:opacity-100"
        >
          <IconoWhatsApp className="h-4 w-4" /> {t.preguntar}
        </a>

        {p.condiciones && (
          <details className="group relative mt-8 border-t border-champan/20 pt-5 text-[0.8rem] text-papel/65">
            <summary className="versalitas flex cursor-pointer list-none items-center justify-center gap-2 text-[0.58rem] text-champan">
              {t.detalles}
              <span aria-hidden className="transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-champan">
              {p.condiciones.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </MarcoArco>
  );
}
