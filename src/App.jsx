import React, { useMemo, useState } from "react";
import {
  MapPin,
  Navigation,
  Calendar,
  IndianRupee,
  RefreshCcw,
  Sparkles,
  Shield,
  Download,
  BookOpen,
  Landmark,
  ImagePlus,
  Route,
  Trees,
  Utensils,
  MountainSnow,
} from "lucide-react";

// --------------------
// Utility Components
// --------------------
const Section = ({ id, title, icon: Icon, children, desc }) => (
  <section id={id} className="py-10 md:py-14">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex items-start gap-3 mb-6">
        {Icon && (
          <div className="p-2 rounded-2xl bg-gray-100 shadow-sm">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
          {desc && <p className="text-sm text-gray-600 mt-1 max-w-3xl">{desc}</p>}
        </div>
      </div>
      {children}
    </div>
  </section>
);

const Card = ({ className = "", children }) => (
  <div className={'rounded-2xl border border-gray-200 bg-white shadow-sm ${className}'}>{children}</div>
);

const CardBody = ({ className = "", children }) => (
  <div className={'p-4 md:p-6 ${className}'}>{children}</div>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-yellow-100 border border-yellow-200">
    {children}
  </span>
);

// --------------------
// Monastery Data
// --------------------
const MONASTERIES = [
  {
    id: "rumtek",
    name: "Rumtek Monastery",
    district: "Gangtok",
    founded: "16th c., rebuilt 1960s",
    short: "Seat of the Karmapa, vibrant Kagyu rituals and relics.",
    rituals: ["Mahakala Puja", "Kagyed Dance (Dec)", "Daily chanting"],
    festivals: ["Losar (Tibetan New Year)", "Saga Dawa", "Tse Chu"],
    coords: { lat: 27.3323, lng: 88.6167 },
    tags: ["Kagyu", "Iconic", "Museum"],
  },
  {
    id: "pemayangtse",
    name: "Pemayangtse Monastery",
    district: "Pelling",
    founded: "1705",
    short: "Nyingma lineage; famed for the wooden Zangdok Palri model.",
    rituals: ["Guru Rinpoche prayers", "Mask dances"],
    festivals: ["Cham dances (Jan–Feb)", "Losar"],
    coords: { lat: 27.2988, lng: 88.2417 },
    tags: ["Nyingma", "Heritage"],
  },
  {
    id: "tashiding",
    name: "Tashiding Monastery",
    district: "West Sikkim",
    founded: "1641",
    short: "Pilgrimage site; sacred chortens and Bumchu holy water ritual.",
    rituals: ["Bumchu (Feb–Mar)", "Butter lamp offerings"],
    festivals: ["Losar", "Bumchu festival"],
    coords: { lat: 27.2504, lng: 88.2899 },
    tags: ["Pilgrimage", "Scenic"],
  },
  {
    id: "enchey",
    name: "Enchey Monastery",
    district: "Gangtok",
    founded: "1909",
    short: "Gompa on a ridge; Chaam mask dance and panoramic views.",
    rituals: ["Chaam (Dec)", "Morning prayers"],
    festivals: ["Detor Chaam", "Losar"],
    coords: { lat: 27.3469, lng: 88.6165 },
    tags: ["Views", "Dance"],
  },
  {
    id: "phodong",
    name: "Phodong Monastery",
    district: "North Sikkim",
    founded: "18th c.",
    short: "Kagyu monastery with renowned cham dances.",
    rituals: ["Cham dances", "Monlam prayers"],
    festivals: ["Losoong (Dec)", "Losar"],
    coords: { lat: 27.4157, lng: 88.5886 },
    tags: ["Kagyu", "North"],
  },
  {
    id: "tendong",
    name: "Tendong Monastery",
    district: "South Sikkim",
    founded: "17th c.",
    short: "Nestled near Tendong Hill, with serene meditation areas.",
    rituals: ["Daily puja", "Special festival offerings"],
    festivals: ["Losar", "Tendong Yatra"],
    coords: { lat: 27.2100, lng: 88.4900 },
    tags: ["Scenic", "Meditation"],
  },
  {
    id: "rinchenpong",
    name: "Rinchenpong Monastery",
    district: "West Sikkim",
    founded: "1790",
    short: "Overlooking Teesta valley, known for morning prayers.",
    rituals: ["Morning prayers", "Butter lamp ceremony"],
    festivals: ["Losar", "Cham dance"],
    coords: { lat: 27.2300, lng: 88.2400 },
    tags: ["Views", "Pilgrimage"],
  },
];

// --------------------
// Itinerary Generator
// --------------------
const BASE_SUGGESTIONS = {
  monasteries: {
    morning: "Monastery visit + attend morning prayers",
    afternoon: "Local museum & monastery art walk",
    evening: "Sunset viewpoint, quiet reflection",
  },
  nature: {
    morning: "Short nature trail or tea garden walk",
    afternoon: "Waterfall / lake visit",
    evening: "Café with valley view",
  },
  festivals: {
    morning: "Festival ground reconnaissance / local market",
    afternoon: "Cultural performance / monastery cham",
    evening: "Community food stalls",
  },
  food: {
    morning: "Sikkimese breakfast (gundruk, sel roti)",
    afternoon: "Thakali/Sikkimese thali tasting",
    evening: "Momos & thukpa crawl",
  },
  adventure: {
    morning: "Beginner hike / ridge walk",
    afternoon: "Ropeway / paragliding (if available)",
    evening: "Hot tea & rest",
  },
};

function generateItinerary({ days, budget, interests }) {
  const plan = [];
  const selected = Object.keys(interests).filter((k) => interests[k]);
  for (let d = 1; d <= days; d++) {
    const focus = selected[(d - 1) % Math.max(1, selected.length)] || "monasteries";
    const pick = BASE_SUGGESTIONS[focus];
    const m = MONASTERIES[(d - 1) % MONASTERIES.length];
    plan.push({
      day: d,
      focus,
      monastery: m.name,
      location: m.district,
      morning: pick.morning,
      afternoon: pick.afternoon,
      evening: pick.evening,
      estCost: Math.max(800, Math.min(3500, Math.round(budget / days))),
    });
  }
  return plan;
}

// --------------------
// JSON Download Helper
// --------------------
function downloadJSON(obj, filename = "sikkim-itinerary.json") {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// --------------------
// Main App
// --------------------
export default function App() {
  const [search, setSearch] = useState("");
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState(12000);
  const [interests, setInterests] = useState({
    monasteries: true,
    nature: true,
    festivals: false,
    food: true,
    adventure: false,
  });
  const [plan, setPlan] = useState([]);
  const [activeMonastery, setActiveMonastery] = useState(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return MONASTERIES;
    const q = search.toLowerCase();
    return MONASTERIES.filter((m) =>
      [m.name, m.district, ...(m.tags || [])].join(" ").toLowerCase().includes(q)
    );
  }, [search]);

  const handleGenerate = () => {
    const p = generateItinerary({ days: Number(days) || 1, budget: Number(budget) || 0, interests });
    setPlan(p);
  };

  const handleLoadSaved = () => {
    const mockSavedData = generateItinerary({ days, budget, interests });
    setPlan(mockSavedData);
  };

  const focusBadges = (arr) => (
    <div className="flex flex-wrap gap-2 mt-2">{arr.map((t) => <Badge key={t}>{t}</Badge>)}</div>
  );

  return (
    <div
      className="min-h-screen bg-yellow-50 bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581515280939-8fc0424c3d7b?auto=format&fit=crop&w=1950&q=80')" }}
    >
      {/* Header */}
      <header className="bg-yellow-400 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold flex items-center gap-2">
            🕌 MonasteryMap Sikkim
          </h1>
          <nav className="space-x-6 hidden md:block">
            <a href="#itinerary" className="hover:underline">Trips</a>
            <a href="#map" className="hover:underline">Map</a>
            <a href="#culture" className="hover:underline">Culture</a>
            <a href="#safety" className="hover:underline">Safety</a>
          </nav>
        </div>
      </header>

      {/* Hero + Search */}
      <div className="max-w-7xl mx-auto px-4 pt-8 md:pt-12">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight">
              Explore <span className="text-yellow-700">Sikkim Monasteries</span>
            </h2>
            <p className="text-gray-700 mt-3 max-w-prose">
              Plan culturally rich trips with AI-generated itineraries, interactive maps, and a living archive of monastery heritage, rituals, and festivals.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a href="#itinerary" className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-yellow-700 text-white">
                <Sparkles className="w-4 h-4" /> Build my itinerary
              </a>
              <a href="#culture" className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-yellow-700 text-yellow-700">
                <BookOpen className="w-4 h-4" /> Cultural showcase
              </a>
            </div>
          </div>

          {/* Quick Search Card */}
          <Card className="overflow-hidden">
            <CardBody>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4" />
                <p className="text-sm text-gray-600">Quick search</p>
              </div>
              <input
                aria-label="Search monasteries"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, district, or tag (e.g., Kagyu, festival)"
                className="w-full rounded-xl border px-3 py-2"
              />
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filtered.slice(0, 6).map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setActiveMonastery(m)}
                    className="text-left p-3 rounded-xl border border-yellow-200 bg-yellow-50 hover:shadow-md hover:scale-[1.01] transition"
                  >
                    <div className="font-medium">{m.name}</div>
                    <div className="text-xs text-gray-600">{m.district} · founded {m.founded}</div>
                    {focusBadges(m.tags)}
                  </button>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* AI Trip Planner */}
      <Section
        id="itinerary"
        title="AI Trip Planner"
        icon={Navigation}
        desc="Get a personalized plan by days, budget, and interests. Runs directly in your browser."
      >
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Planner Form */}
          <Card className="lg:col-span-1">
            <CardBody className="grid gap-4">
              <label className="grid gap-1">
                <span className="text-sm text-gray-700 flex items-center gap-2"><Calendar className="w-4 h-4" /> Trip duration (days)</span>
                <input type="number" min={1} max={14} value={days} onChange={(e) => setDays(e.target.value)} className="rounded-xl border px-3 py-2" />
              </label>
              <label className="grid gap-1">
                <span className="text-sm text-gray-700 flex items-center gap-2"><IndianRupee className="w-4 h-4" /> Approx. budget (₹) total</span>
                <input type="number" min={1000} step={500} value={budget} onChange={(e) => setBudget(e.target.value)} className="rounded-xl border px-3 py-2" />
              </label>
              <fieldset className="grid gap-2">
                <legend className="text-sm text-gray-700">Interests</legend>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {[

                    { key: "monasteries", label: "Monasteries", icon: Landmark },
                    { key: "nature", label: "Nature", icon: Trees },
                    { key: "festivals", label: "Festivals", icon: Sparkles },
                    { key: "food", label: "Food", icon: Utensils },
                    { key: "adventure", label: "Adventure", icon: MountainSnow },
                  ].map(({ key, label, icon: I }) => (
                    <label key={key} className="flex items-center gap-2 p-2 border rounded-xl">
                      <input type="checkbox" checked={interests[key]} onChange={(e) => setInterests((s) => ({ ...s, [key]: e.target.checked }))} />
                      <I className="w-4 h-4" /> {label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="flex items-center gap-2">
                <button onClick={handleGenerate} className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-yellow-700 text-white">
                  <Sparkles className="w-4 h-4" /> Generate itinerary
                </button>
                <button onClick={handleLoadSaved} className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl border border-yellow-700 text-yellow-700">
                  <RefreshCcw className="w-4 h-4" /> Load saved
                </button>
              </div>
            </CardBody>
          </Card>

          {/* Generated Plan */}
          <div className="lg:col-span-2">
            {plan.length === 0 ? (
              <Card>
                <CardBody>
                  <p className="text-gray-700 text-sm">No plan yet. Fill the form and click Generate itinerary.</p>
                </CardBody>
              </Card>
            ) : (
              <div className="grid gap-4">
                {plan.map((d) => (
                  <Card key={d.day} className="overflow-hidden">
                    <CardBody>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold">Day {d.day}: Focus on {d.focus}</h3>
                          <p className="text-sm text-gray-600">{d.monastery} · {d.location}</p>
                          <div className="mt-2 grid md:grid-cols-3 gap-2 text-sm">
                            <p><strong>Morning:</strong> {d.morning}</p>
                            <p><strong>Afternoon:</strong> {d.afternoon}</p>
                            <p><strong>Evening:</strong> {d.evening}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge>~₹{d.estCost} / day</Badge>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <a
                          className="text-sm inline-flex items-center gap-1 underline"
                          href={'https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.monastery + ", " + d.location + ", Sikkim")}'}
                          target="_blank" rel="noreferrer"
                        >
                          <Route className="w-4 h-4" /> Open in Maps
                        </a>
                        <button onClick={() => downloadJSON(plan)} className="text-sm inline-flex items-center gap-1 underline">
                          <Download className="w-4 h-4" /> Download plan (JSON)
                        </button>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Map Section */}
      <Section id="map" title="Map & Nearby" icon={MapPin} desc="Explore routes, nearby stays and attractions.">
        <Card>
          <div className="aspect-[16/9]">
            <iframe
              title="Sikkim monasteries map"
              className="w-full h-full rounded-2xl"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Sikkim%20monasteries&output=embed"
            />
          </div>
        </Card>
      </Section>

      {/* Cultural Showcase */}
      <Section id="culture" title="Cultural Showcase" icon={BookOpen} desc="Monastery history, rituals, festivals, and story cards.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((m) => (
            <Card key={m.id} className="hover:shadow-md transition-shadow">
              <CardBody>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold">{m.name}</h3>
                    <p className="text-xs text-gray-600">{m.district} · founded {m.founded}</p>
                  </div>
                  <Badge>Heritage</Badge>
                </div>
                <p className="text-sm text-gray-700 mt-2">{m.short}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {m.tags.map((t) => <Badge key={t}>{t}</Badge>)}
                </div>
                <div className="mt-3 flex items-center gap-2 flex-wrap text-sm">
                  <button onClick={() => setActiveMonastery(m)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border">
                    <BookOpen className="w-4 h-4" /> View story
                  </button>
                  <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border">
                    <ImagePlus className="w-4 h-4" /> 360° (mock)
                  </a>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* Safety Section */}
      <Section id="safety" title="Travel Safety" icon={Shield} desc="Tips & emergency contacts while exploring Sikkim monasteries.">
        <Card>
          <CardBody>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-2">
              <li>Carry ID and local permits if required.</li>
              <li>Check weather and road conditions before travel.</li>
              <li>Respect monastery rules and photography restrictions.</li>
              <li>Keep emergency contacts handy.</li>
              <li>Use local guides for remote monasteries.</li>
            </ul>
          </CardBody>
        </Card>
      </Section>
    </div>
  );
}