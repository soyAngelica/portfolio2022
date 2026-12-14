import { useEffect, useState } from "react";
import Footer from "../Footer";
import Header from "../Header";

type Lang = "es" | "en";

type Demo = {
  slug: string;
  palette: string[];
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  tags: Record<Lang, string[]>;
};

const copy = {
  es: {
    title: "Plantillas web para gimnasios",
    intro:
      "Demos en vivo, diseñadas y programadas desde cero con HTML, CSS y JavaScript.",
    custom:
      "Todas las plantillas son 100% personalizables: colores, tipografías, fotografías y textos se adaptan a la identidad de tu gym, y podemos agregar, quitar o reordenar secciones según lo que necesites.",
    tryIt: "Abre cualquier demo y usa el botón",
    tryIt2: "para probar el modo claro u oscuro y el color de tu marca.",
    cta: "Ver demo en vivo →",
    switchLabel: "Idioma",
  },
  en: {
    title: "Gym website templates",
    intro:
      "Live demos, designed and coded from scratch with HTML, CSS and JavaScript.",
    custom:
      "Every template is 100% customizable: colors, fonts, photos and copy adapt to your gym's brand, and sections can be added, removed or rearranged to fit what you need.",
    tryIt: "Open any demo and use the",
    tryIt2: "button to try light or dark mode and your own brand color.",
    cta: "View live demo →",
    switchLabel: "Language",
  },
};

const demos: Demo[] = [
  {
    slug: "gym-01",
    palette: ["#1E1E1E", "#F0F0F0", "#EE3224"],
    name: { es: "Iron • Clásica y potente", en: "Iron • Bold & classic" },
    description: {
      es: "Tipografía fuerte, íconos animados, horario semanal y calculadora de IMC.",
      en: "Strong typography, animated line icons, weekly schedule and a BMI calculator.",
    },
    tags: {
      es: ["Modo claro / oscuro", "IMC", "Horarios"],
      en: ["Dark / Light", "BMI", "Schedule"],
    },
  },
  {
    slug: "gym-02",
    palette: ["#FFFFFF", "#FFE2D1", "#FF8139"],
    name: {
      es: "Shape • Enérgica y diagonal",
      en: "Shape • Energetic & diagonal",
    },
    description: {
      es: "Formas diagonales, puntos interactivos en la portada, emojis 3D y carrusel de clases.",
      en: "Diagonal shapes, interactive hotspots on the hero, 3D emojis and a classes carousel.",
    },
    tags: {
      es: ["Puntos interactivos", "Carrusel", "Efectos al scroll"],
      en: ["Hotspots", "Carousel", "Scroll effects"],
    },
  },
  {
    slug: "gym-03",
    palette: ["#12131A", "#201C3F", "#20AD96"],
    name: { es: "Coach • Oscura y moderna", en: "Coach • Dark & modern" },
    description: {
      es: "Slider a pantalla completa, clases con filtros y una sección estilo app para reservar.",
      en: "Full-screen hero slider, filterable classes grid and an app-style booking section.",
    },
    tags: {
      es: ["Slider", "Filtros", "Mockup de app"],
      en: ["Slider", "Filters", "App mockup"],
    },
  },
];

const demoUrl = (slug: string) => `/templates/${slug}/index.html`;

// Spanish by default (the demos are aimed at gyms in Mexico); ?lang=en or a saved choice overrides it
const initialLang = (): Lang => {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "en" || param === "es") return param;
  try {
    const saved = localStorage.getItem("demosLang");
    if (saved === "en" || saved === "es") return saved;
  } catch {
    /* storage unavailable */
  }
  return "es";
};

const LangSwitch = ({
  lang,
  onChange,
  label,
}: {
  lang: Lang;
  onChange: (lang: Lang) => void;
  label: string;
}) => (
  <div
    role="group"
    aria-label={label}
    className="flex h-10 items-center rounded-full border border-gray-300 p-1 text-sm font-semibold"
  >
    {(["es", "en"] as Lang[]).map((code) => (
      <button
        key={code}
        type="button"
        aria-pressed={lang === code}
        onClick={() => onChange(code)}
        className={`!rounded-full !border-0 !px-3 !py-1 uppercase transition-colors ${
          lang === code
            ? "!bg-teal text-white"
            : "!bg-transparent text-slate-500 hover:text-teal"
        }`}
      >
        {code}
      </button>
    ))}
  </div>
);

const Demos = () => {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("demosLang", lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  return (
    <div>
      <Header
        showResume={false}
        actions={
          <LangSwitch lang={lang} onChange={setLang} label={t.switchLabel} />
        }
      />
      <div className="pt-8 pb-12 border-t-2 border-t-zinc-200">
        <h1 className="text-left text-2xl md:text-5xl font-bold md:font-normal mb-4 text-teal">
          {t.title}
        </h1>
        <div className="text-lg text-left max-w-3xl space-y-3">
          <p>{t.intro}</p>
          <p>{t.custom}</p>
          <p>
            {t.tryIt} <strong>Personalízame</strong> {t.tryIt2}
          </p>
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 pb-20">
        {demos.map((demo) => (
          <a
            key={demo.slug}
            href={demoUrl(demo.slug)}
            target="_blank"
            rel="noopener noreferrer"
            className="group block text-left"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-md shadow-lg bg-zinc-100 transition-transform duration-300 group-hover:-translate-y-1">
              {/* Live, scaled-down preview of the template */}
              <iframe
                src={`${demoUrl(demo.slug)}?preview`}
                title={demo.name[lang]}
                loading="lazy"
                tabIndex={-1}
                aria-hidden="true"
                className="absolute top-0 left-0 w-[400%] h-[400%] origin-top-left scale-[0.25] pointer-events-none border-0"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#213547]/0 transition-colors duration-300 group-hover:bg-[#213547]/60">
                <span className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#213547] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  {t.cta}
                </span>
              </div>
            </div>
            <div className="py-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xl text-slate-400 group-hover:text-teal">
                  {demo.name[lang]}
                </p>
                <div className="flex shrink-0 -space-x-1" aria-hidden="true">
                  {demo.palette.map((color) => (
                    <span
                      key={color}
                      className="h-4 w-4 rounded-full border border-zinc-200 shadow"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <p className="text-lg">{demo.description[lang]}</p>
              <ul className="flex flex-wrap gap-2 mt-3">
                {demo.tags[lang].map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-zinc-300 px-3 py-0.5 text-sm text-zinc-600"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </a>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Demos;
