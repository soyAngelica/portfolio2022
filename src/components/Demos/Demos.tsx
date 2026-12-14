import Footer from "../Footer";
import Header from "../Header";

type Demo = {
  slug: string;
  name: string;
  description: string;
  palette: string[];
  tags: string[];
};

const demos: Demo[] = [
  {
    slug: "gym-01",
    name: "Iron • Bold & classic",
    description:
      "Strong typography, animated line icons, weekly schedule and a BMI calculator.",
    palette: ["#1E1E1E", "#F0F0F0", "#EE3224"],
    tags: ["Dark / Light", "BMI", "Schedule"],
  },
  {
    slug: "gym-02",
    name: "Shape • Energetic & diagonal",
    description:
      "Diagonal shapes, interactive hotspots on the hero, 3D emojis and a classes carousel.",
    palette: ["#FFFFFF", "#FFF3EC", "#FF8139"],
    tags: ["Hotspots", "Carousel", "Scroll effects"],
  },
  {
    slug: "gym-03",
    name: "Coach • Dark & modern",
    description:
      "Full-screen hero slider, filterable classes grid and an app-style booking section.",
    palette: ["#12131A", "#201C3F", "#20AD96"],
    tags: ["Slider", "Filters", "App mockup"],
  },
];

const demoUrl = (slug: string) => `/templates/${slug}/index.html`;

const Demos = () => {
  return (
    <div>
      <Header />
      <div className="pt-8 pb-12 border-t-2 border-t-zinc-200">
        <h1 className="text-left text-2xl md:text-5xl font-bold md:font-normal mb-3 text-teal">
          Gym website templates
        </h1>
        <p className="text-lg text-left max-w-2xl">
          Live demos built from scratch with HTML, CSS and JavaScript. Open any
          template and use the <strong>Personalízame</strong> button to switch
          between dark and light mode or try your own brand color.
        </p>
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
                title={`${demo.name} preview`}
                loading="lazy"
                tabIndex={-1}
                aria-hidden="true"
                className="absolute top-0 left-0 w-[400%] h-[400%] origin-top-left scale-[0.25] pointer-events-none border-0"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#213547]/0 transition-colors duration-300 group-hover:bg-[#213547]/60">
                <span className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#213547] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  View live demo →
                </span>
              </div>
            </div>
            <div className="py-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xl text-slate-400 group-hover:text-teal">
                  {demo.name}
                </p>
                <div className="flex shrink-0 -space-x-1" aria-hidden="true">
                  {demo.palette.map((color) => (
                    <span
                      key={color}
                      className="h-4 w-4 rounded-full border border-white shadow"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <p className="text-lg">{demo.description}</p>
              <ul className="flex flex-wrap gap-2 mt-3">
                {demo.tags.map((tag) => (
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
