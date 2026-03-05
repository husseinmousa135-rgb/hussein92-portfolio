import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Mail,
  MapPin,
  Link as LinkIcon,
  Sparkles,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
  Video,
  BadgeCheck,
  Download,
  Play,
  Star,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

/**
 * Premium Creator Portfolio (Svenska)
 * - Byggt för att konvertera brands: tydlig positionering, tydliga paket, social proof, CTA.
 * - Byt ut placeholders (views, exempel, logos, testimonials) när du vill.
 */
export default function HusseinPremiumPortfolio() {
  const [copied, setCopied] = useState(false);

  const profile = useMemo(
    () => ({
      name: "Hussein Mousa",
      tagline: "Health • Skincare • Wellness Creator",
      handle: "@hussein_m92",
      location: "Sverige",
      email: "milexe@milexe.com",
      links: {
        tiktok: "https://www.tiktok.com/@hussein_m92",
        // instagram: "https://instagram.com/",
        // youtube: "https://youtube.com/",
      },
      // Uppdatera gärna med riktiga siffror när du vill
      stats: [
        { label: "Följare", value: "60 000+" },
        { label: "Språk", value: "SV • EN • AR" },
        { label: "Nisch", value: "Hälsa / Hudvård" },
        { label: "Publik", value: "Sverige & EU" },
      ],
      performance: [
        { label: "Typiska visningar", value: "10k – 150k+" },
        { label: "Styrka", value: "Hög retention & sparningar" },
        { label: "Format", value: "Hook-first, pedagogiskt" },
        { label: "Ton", value: "Trovärdig, enkel, rak" },
      ],
      pillars: [
        {
          icon: Stethoscope,
          title: "Medicinsk trovärdighet",
          desc: "Apotekserfarenhet + sjuksköterskestudier ger hög tillit.",
        },
        {
          icon: ShieldCheck,
          title: "Brand-safe & compliance",
          desc: "Tydliga claims, försiktig ton, fokus på evidens & säkerhet.",
        },
        {
          icon: TrendingUp,
          title: "Konverterande storytelling",
          desc: "Hook → proof → enkel CTA. Byggt för köpintention.",
        },
      ],
      services: [
        {
          icon: Video,
          title: "Sponsrade TikTok-videos",
          points: [
            "Edukativt + underhållande",
            "Tydlig CTA & brand voice",
            "1–2 revisionsrundor (enligt avtal)",
          ],
        },
        {
          icon: Sparkles,
          title: "Produktrecensioner",
          points: [
            "Ingrediensfokus + användartips",
            "Problem → lösning → resultat",
            "Passar hud, hår och kosttillskott",
          ],
        },
        {
          icon: BadgeCheck,
          title: "UGC för annonser",
          points: [
            "Ad-ready hooks (3–5 varianter)",
            "Raw + polerad version",
            "Leverans i vertikalt format (9:16)",
          ],
        },
      ],
      packages: [
        {
          title: "Starter",
          price: "Från 4 500 SEK",
          desc: "1 video (sponsrad/recension)",
          bullets: ["1 koncept", "1 video", "Grundläggande CTA"],
        },
        {
          title: "Growth Campaign",
          price: "Från 12 000 SEK",
          desc: "3 videos + hooks för ads",
          bullets: [
            "3 koncept",
            "3 videos",
            "Cutdowns/varianter för annonser",
          ],
          featured: true,
        },
        {
          title: "UGC Pack",
          price: "Från 6 000 SEK",
          desc: "2–4 UGC videos för brandets kanaler",
          bullets: ["2–4 videos", "Ad-ready hooks", "Usage rights enligt avtal"],
        },
      ],
      // Lägg in riktiga exempel senare. Du kan också länka till TikTok-videos.
      examples: [
        {
          title: "Ingrediensförklaring (hudvård)",
          metric: "Stark watch time",
          desc: "Kort, tydlig breakdown av aktiva ingredienser + hur man använder dem säkert.",
          tags: ["Education", "Ingredients", "Trust"],
          url: "",
        },
        {
          title: "Myth busting (hår)",
          metric: "Många kommentarer",
          desc: "Avlivar vanliga myter om håravfall med enkla, praktiska råd.",
          tags: ["Haircare", "Myths", "Engagement"],
          url: "",
        },
        {
          title: "Kosttillskott – timing & kombination",
          metric: "Hög retention",
          desc: "Förklarar vad man inte bör blanda + enkla timing-tips för bättre effekt.",
          tags: ["Supplements", "Safety", "Timing"],
          url: "",
        },
      ],
      socialProof: {
        brands: [
          // Lägg in riktiga logos/namn senare
          "Your Brand",
          "Next Brand",
          "Skincare Brand",
          "Wellness App",
        ],
        testimonials: [
          {
            name: "Brand Manager",
            role: "Skincare",
            quote:
              "Hussein levererade ett tydligt, pedagogiskt innehåll som var helt i linje med vår ton – och med stark retention.",
          },
          {
            name: "Performance Marketer",
            role: "Wellness",
            quote:
              "UGC-klippen fungerade direkt i ads. Bra hooks och hög trovärdighet.",
          },
        ],
      },
      faq: [
        {
          q: "Vad behöver du från oss för att starta?",
          a: "Brief (mål, USP, målgrupp), key claims, deadlines, och önskade deliverables. Om det finns regler (claims/compliance) – skicka dem.",
        },
        {
          q: "Kan vi godkänna manus innan du filmar?",
          a: "Ja. Jag skickar hook + outline först. Sedan ett kort manus för snabb feedback.",
        },
        {
          q: "Gör du innehåll på svenska/arabiska?",
          a: "Ja – svenska, engelska och arabiska beroende på målgrupp.",
        },
      ],
    }),
    []
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky header */}
      <header className="sticky top-0 z-40 border-b bg-background/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl border flex items-center justify-center shadow-sm">
              <span className="text-sm font-semibold">HM</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">{profile.name}</div>
              <div className="text-xs text-muted-foreground">{profile.tagline}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="secondary" className="rounded-2xl" onClick={() => scrollTo("kontakt")}>
              Kontakt
            </Button>
            <Button className="rounded-2xl" onClick={() => scrollTo("paket")}>Arbeta med mig</Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="rounded-2xl">{profile.handle}</Badge>
              <Badge variant="outline" className="rounded-2xl">60k+ följare</Badge>
              <Badge variant="outline" className="rounded-2xl">{profile.location}</Badge>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Trovärdigt, hook-first innehåll som konverterar.
            </h1>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              Jag skapar TikTok-videos om hudvård, hår, kosttillskott och välmående.
              Perfekt för varumärken som vill utbilda, bygga tillit och sälja – utan att kännas "säljiga".
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl" onClick={() => window.open(profile.links.tiktok, "_blank")}> 
                <LinkIcon className="mr-2 h-4 w-4" /> Se TikTok
              </Button>
              <Button variant="secondary" className="rounded-2xl" onClick={copyEmail}>
                <Mail className="mr-2 h-4 w-4" /> {copied ? "Kopierat" : "Kopiera mejl"}
              </Button>
              <Button variant="outline" className="rounded-2xl" onClick={() => scrollTo("exempel")}> 
                <Play className="mr-2 h-4 w-4" /> Exempel
              </Button>
              <Button variant="outline" className="rounded-2xl" onClick={() => scrollTo("media-kit")}> 
                <Download className="mr-2 h-4 w-4" /> Media Kit
              </Button>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {profile.pillars.map((h) => (
                <Card key={h.title} className="rounded-2xl shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 rounded-2xl border p-2">
                        <h.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{h.title}</div>
                        <div className="text-xs text-muted-foreground">{h.desc}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">Snabba siffror</div>
                    <div className="text-xs text-muted-foreground">För brand managers & performance teams</div>
                  </div>
                  <Badge variant="secondary" className="rounded-2xl">Portfolio</Badge>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {profile.stats.map((s) => (
                    <div key={s.label} className="rounded-2xl border p-3">
                      <div className="text-xs text-muted-foreground">{s.label}</div>
                      <div className="text-sm font-semibold mt-0.5">{s.value}</div>
                    </div>
                  ))}
                </div>

                <Separator className="my-5" />

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4" /> {profile.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4" /> {profile.email}
                  </div>
                </div>

                <div className="mt-5">
                  <div className="text-sm font-semibold flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" /> Performance
                  </div>
                  <div className="mt-3 grid gap-2">
                    {profile.performance.map((p) => (
                      <div key={p.label} className="rounded-2xl border px-3 py-2">
                        <div className="text-xs text-muted-foreground">{p.label}</div>
                        <div className="text-sm font-medium">{p.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* MEDIA KIT */}
      <section id="media-kit" className="mx-auto max-w-6xl px-4 pb-10">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">Media Kit (Download)</h2>
                <p className="mt-1 text-muted-foreground">
                  Lägg in din PDF-länk här när du vill (t.ex. Google Drive / Dropbox).
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  className="rounded-2xl"
                  onClick={() => {
                    // Byt ut till din riktiga länk
                    window.open("#", "_blank");
                  }}
                >
                  <Download className="mr-2 h-4 w-4" /> Ladda ner
                </Button>
                <Button variant="secondary" className="rounded-2xl" onClick={() => scrollTo("kontakt")}>
                  Få offert
                </Button>
              </div>
            </div>
            <Separator className="my-6" />
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border p-4">
                <div className="text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Snabb leverans
                </div>
                <div className="mt-1 text-sm text-muted-foreground">Hook + manus inom 24–48h (kampanjberoende).</div>
              </div>
              <div className="rounded-2xl border p-4">
                <div className="text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Brand-safe claims
                </div>
                <div className="mt-1 text-sm text-muted-foreground">Jag håller mig till säkra, rimliga påståenden.</div>
              </div>
              <div className="rounded-2xl border p-4">
                <div className="text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Ad-ready varianter
                </div>
                <div className="mt-1 text-sm text-muted-foreground">Perfekt för performance marketing & whitelisting.</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* SERVICES */}
      <section id="tjanster" className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Tjänster</h2>
            <p className="mt-1 text-muted-foreground">Du väljer format – jag sköter hook, manus, inspelning & edit.</p>
          </div>
          <Badge variant="outline" className="rounded-2xl">Edukativt • Konverterande</Badge>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {profile.services.map((s) => (
            <Card key={s.title} className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl border p-2">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-base font-semibold">{s.title}</div>
                    <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                      {s.points.map((p) => (
                        <div key={p}>• {p}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section id="paket" className="mx-auto max-w-6xl px-4 pb-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Paket</h2>
            <p className="mt-1 text-muted-foreground">Enkel struktur. Slutpris beror på deliverables & usage rights.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {profile.packages.map((p) => (
            <Card key={p.title} className={"rounded-2xl shadow-sm " + (p.featured ? "border-2" : "")}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-base font-semibold">{p.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{p.desc}</div>
                  </div>
                  {p.featured ? (
                    <Badge className="rounded-2xl">Populärast</Badge>
                  ) : (
                    <Badge variant="outline" className="rounded-2xl">Val</Badge>
                  )}
                </div>

                <div className="mt-5 text-3xl font-semibold tracking-tight">{p.price}</div>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {p.bullets.map((b) => (
                    <div key={b}>• {b}</div>
                  ))}
                </div>

                <Button className="mt-6 w-full rounded-2xl" variant={p.featured ? "default" : "secondary"} onClick={() => scrollTo("kontakt")}>
                  Begär offert
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Obs: Usage rights, whitelisting och exklusivitet påverkar pris.
        </p>
      </section>

      {/* EXAMPLES */}
      <section id="exempel" className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Exempel & format</h2>
            <p className="mt-1 text-muted-foreground">Byt ut placeholders med dina bästa videos när du vill.</p>
          </div>
          <Badge variant="secondary" className="rounded-2xl">Hook-first</Badge>
        </div>

        <Tabs defaultValue="exempel" className="mt-6">
          <TabsList className="rounded-2xl">
            <TabsTrigger value="exempel" className="rounded-2xl">Exempel</TabsTrigger>
            <TabsTrigger value="script" className="rounded-2xl">Video-struktur</TabsTrigger>
            <TabsTrigger value="claims" className="rounded-2xl">Claims & säkerhet</TabsTrigger>
          </TabsList>

          <TabsContent value="exempel" className="mt-4">
            <div className="grid gap-4 md:grid-cols-3">
              {profile.examples.map((c) => (
                <Card key={c.title} className="rounded-2xl shadow-sm">
                  <CardContent className="p-6">
                    <div className="text-base font-semibold">{c.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{c.desc}</div>

                    <div className="mt-4 text-sm">
                      <span className="text-muted-foreground">Resultat: </span>
                      <span className="font-medium">{c.metric}</span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {c.tags.map((t) => (
                        <Badge key={t} variant="outline" className="rounded-2xl">{t}</Badge>
                      ))}
                    </div>

                    <Button
                      className="mt-5 w-full rounded-2xl"
                      variant="outline"
                      onClick={() => {
                        if (c.url) window.open(c.url, "_blank");
                      }}
                    >
                      <Play className="mr-2 h-4 w-4" /> Öppna video
                    </Button>

                    {!c.url ? (
                      <p className="mt-2 text-xs text-muted-foreground">
                        Lägg in en TikTok-länk i <code>url</code> för att aktivera knappen.
                      </p>
                    ) : null}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="script" className="mt-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <div className="text-base font-semibold">Min videoformel (för hög retention)</div>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl border p-4">
                    <div className="text-sm font-semibold">1) Hook (0–2s)</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      "De flesta gör detta fel…" / "3 saker du måste veta…"
                    </div>
                  </div>
                  <div className="rounded-2xl border p-4">
                    <div className="text-sm font-semibold">2) Proof (2–10s)</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      Kort förklaring + visuellt stöd (produkt, text overlay, exempel).
                    </div>
                  </div>
                  <div className="rounded-2xl border p-4">
                    <div className="text-sm font-semibold">3) Action (10–20s)</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      "Gör så här istället" + enkel rutin.
                    </div>
                  </div>
                  <div className="rounded-2xl border p-4">
                    <div className="text-sm font-semibold">4) CTA (sista 2s)</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      "Spara videon" / "Länken finns i bio" / "Kommentera din hudtyp".
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="claims" className="mt-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <div className="text-base font-semibold">Claims & säkerhet (brand-safe)</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Jag undviker överdrivna medicinska påståenden. Fokus på generella råd, korrekt användning och tydliga disclaimers.
                </p>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl border p-4">
                    <div className="text-sm font-semibold flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Rimliga claims</div>
                    <div className="mt-1 text-sm text-muted-foreground">"Kan hjälpa" / "För många" / "Ofta"</div>
                  </div>
                  <div className="rounded-2xl border p-4">
                    <div className="text-sm font-semibold flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Disclaimers</div>
                    <div className="mt-1 text-sm text-muted-foreground">"Vid sjukdom – kontakta vården"</div>
                  </div>
                  <div className="rounded-2xl border p-4">
                    <div className="text-sm font-semibold flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Transparens</div>
                    <div className="mt-1 text-sm text-muted-foreground">Tydlig märkning: annons/samarbete</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* SOCIAL PROOF */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Social proof</h2>
            <p className="mt-1 text-muted-foreground">Lägg in riktiga brandlogos & citat när du vill.</p>
          </div>
          <Badge variant="outline" className="rounded-2xl">Trust builder</Badge>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-12">
          <Card className="rounded-2xl shadow-sm md:col-span-5">
            <CardContent className="p-6">
              <div className="text-base font-semibold">Brands</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.socialProof.brands.map((b) => (
                  <Badge key={b} variant="secondary" className="rounded-2xl">{b}</Badge>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Tips: Lägg in 3–8 riktiga brands här (även om det bara är gifting/PR).
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm md:col-span-7">
            <CardContent className="p-6">
              <div className="text-base font-semibold">Testimonials</div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {profile.socialProof.testimonials.map((t) => (
                  <div key={t.name} className="rounded-2xl border p-4">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4" />
                      <div className="text-sm font-semibold">{t.name}</div>
                    </div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                    <p className="mt-2 text-sm text-muted-foreground">“{t.quote}”</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {profile.faq.map((f) => (
            <Card key={f.q} className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <div className="text-base font-semibold">{f.q}</div>
                <div className="mt-2 text-sm text-muted-foreground">{f.a}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontakt" className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight">Samarbete?</h2>
              <p className="mt-2 text-muted-foreground">
                Skicka deliverables, tidslinje och budgetspann. Jag svarar med en konkret plan (hooks + upplägg).
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4" /> {profile.email}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4" /> {profile.location}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <LinkIcon className="h-4 w-4" /> {profile.handle}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border p-4">
                <div className="text-sm font-semibold">Snabbt sätt att starta</div>
                <div className="mt-2 text-sm text-muted-foreground">
                  Mejla: produkt + mål + antal videos + deadline + budgetspann.
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Card className="rounded-2xl shadow-sm">
                <CardContent className="p-6">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <div className="text-sm font-medium">Namn</div>
                      <Input placeholder="Företag / Kontaktperson" className="mt-1 rounded-2xl" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">E-post</div>
                      <Input placeholder="namn@foretag.se" className="mt-1 rounded-2xl" />
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="text-sm font-medium">Meddelande</div>
                    <Textarea
                      placeholder="Vad vill ni marknadsföra? Antal videos, tidslinje och budgetspann…"
                      className="mt-1 min-h-[120px] rounded-2xl"
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge variant="secondary" className="rounded-2xl">Sponsrat</Badge>
                    <Badge variant="secondary" className="rounded-2xl">UGC</Badge>
                    <Badge variant="secondary" className="rounded-2xl">Recension</Badge>
                    <Badge variant="secondary" className="rounded-2xl">Kampanj</Badge>
                  </div>

                  <Button
                    className="mt-5 w-full rounded-2xl"
                    onClick={() => {
                      alert("Mall: koppla formuläret till din mejl/back-end om du vill ta emot riktiga förfrågningar.");
                    }}
                  >
                    Skicka förfrågan
                  </Button>

                  <p className="mt-3 text-xs text-muted-foreground">
                    Vill du? Jag kan göra detta till en Next.js site och en deploy-ready version för Vercel.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} {profile.name}</div>
          <div className="flex gap-4">
            <button className="hover:underline" onClick={() => window.open(profile.links.tiktok, "_blank")}>TikTok</button>
            <button className="hover:underline" onClick={copyEmail}>E-post</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
