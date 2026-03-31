import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Dumbbell,
  Facebook,
  FlaskConical,
  GraduationCap,
  Instagram,
  Languages,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Microscope,
  Music,
  Phone,
  School,
  Twitter,
  X,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useGetAnnouncements, useSubmitContactForm } from "./hooks/useQueries";

// ─── Types ────────────────────────────────────────────────────────────────────
interface AnnouncementType {
  id: string;
  title: string;
  date: bigint;
  hasImage: boolean;
  excerpt: string;
  category: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Admissions", href: "#contact" },
  { label: "Announcements", href: "#announcements" },
  { label: "Contact", href: "#contact" },
];

const FALLBACK_ANNOUNCEMENTS: AnnouncementType[] = [
  {
    id: "1",
    title: "Welcome to the 2024–2025 School Year!",
    date: BigInt(Date.now()),
    hasImage: false,
    excerpt:
      "We are thrilled to welcome students back for another year of learning, growth, and discovery. This year brings exciting new programs and opportunities.",
    category: "CLASSROOM",
  },
  {
    id: "2",
    title: "Annual Science Fair Registration Now Open",
    date: BigInt(Date.now()),
    hasImage: true,
    excerpt:
      "Students grades 6–12 are invited to participate in this year's Science Fair. Registration closes October 15th.",
    category: "SCIENCE",
  },
  {
    id: "3",
    title: "Fall Sports Day — Save the Date!",
    date: BigInt(Date.now()),
    hasImage: true,
    excerpt:
      "Mark your calendars for our annual Fall Sports Day on November 2nd. All families are welcome to cheer on our athletes.",
    category: "SPORTS",
  },
];

const PROGRAMS = [
  {
    icon: <GraduationCap size={28} />,
    name: "Early Childhood Education",
    desc: "Nurturing curiosity and social skills in our youngest learners through play-based learning.",
  },
  {
    icon: <BookOpen size={28} />,
    name: "Elementary School",
    desc: "Building strong foundational skills in literacy, numeracy, and critical thinking for grades K–5.",
  },
  {
    icon: <School size={28} />,
    name: "Middle School Academics",
    desc: "Preparing students for high school through rigorous academics and character development.",
  },
  {
    icon: <Microscope size={28} />,
    name: "STEM Programs",
    desc: "Hands-on science, technology, engineering, and math programs for the innovators of tomorrow.",
  },
  {
    icon: <Music size={28} />,
    name: "Arts & Music",
    desc: "Cultivating creativity and self-expression through visual arts, band, orchestra, and choir.",
  },
  {
    icon: <Dumbbell size={28} />,
    name: "Physical Education",
    desc: "Developing healthy habits, teamwork, and athletic skills through a dynamic PE curriculum.",
  },
  {
    icon: <Languages size={28} />,
    name: "Language Arts",
    desc: "Expanding communication skills through reading, writing, debate, and world languages.",
  },
  {
    icon: <Award size={28} />,
    name: "Advanced Placement",
    desc: "College-level coursework for high-achieving students seeking academic challenge and rigor.",
  },
];

const ANNOUNCEMENT_GRADIENTS = [
  "from-blue-600 to-blue-400",
  "from-emerald-600 to-teal-400",
  "from-violet-600 to-purple-400",
];

// ─── Header ───────────────────────────────────────────────────────────────────
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-xs">
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center">
            <GraduationCap className="text-white" size={20} />
          </div>
          <span className="font-bold text-navy text-base tracking-wide leading-tight">
            OAKWOOD
            <br />
            <span className="font-normal text-xs tracking-widest text-muted-foreground">
              ACADEMY
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}.link`}
              className="text-sm font-medium text-foreground hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Button
            data-ocid="nav.parent_portal.button"
            className="hidden md:inline-flex bg-gold hover:opacity-90 text-white rounded-full px-5 text-sm"
            style={{ backgroundColor: "oklch(0.62 0.10 78)" }}
          >
            Parent Portal
          </Button>
          <button
            className="md:hidden p-2 rounded-md"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            type="button"
            data-ocid="nav.menu.toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-border"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-gold"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="self-start rounded-full px-5 text-sm text-white"
                style={{ backgroundColor: "oklch(0.62 0.10 78)" }}
              >
                Parent Portal
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[520px] md:min-h-[580px] flex items-center"
      style={{
        backgroundImage: `url('/assets/generated/hero-school-campus.dim_1600x700.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-[580px]"
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            OAKWOOD ACADEMY
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-[52px] font-bold text-white leading-tight mb-6">
            Nurturing Minds,
            <br />
            Building Futures.
          </h1>
          <p className="text-white/80 text-base md:text-lg mb-8 leading-relaxed">
            Empowering students from early childhood through high school to
            reach their fullest academic and personal potential.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              data-ocid="hero.learn_more.button"
              className="rounded-sm px-7 py-3 text-sm font-semibold text-white"
              style={{ backgroundColor: "oklch(0.62 0.10 78)" }}
              asChild
            >
              <a href="#programs">LEARN MORE</a>
            </Button>
            <Button
              data-ocid="hero.request_info.button"
              variant="outline"
              className="rounded-sm px-7 py-3 text-sm font-semibold border-white text-white hover:bg-white/10 bg-transparent"
              asChild
            >
              <a href="#contact">REQUEST INFO</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Announcements ────────────────────────────────────────────────────────────
function AnnouncementCard({
  announcement,
  index,
}: {
  announcement: AnnouncementType;
  index: number;
}) {
  const gradient =
    ANNOUNCEMENT_GRADIENTS[index % ANNOUNCEMENT_GRADIENTS.length];
  const date = new Date(Number(announcement.date)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.div
      data-ocid={`announcements.item.${index + 1}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Card className="h-full shadow-card hover:shadow-card-hover transition-shadow rounded-lg overflow-hidden">
        {announcement.hasImage && (
          <div
            className={`h-32 bg-gradient-to-br ${gradient} flex items-center justify-center`}
          >
            <FlaskConical className="text-white/60" size={40} />
          </div>
        )}
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <Badge
              className="text-[10px] font-bold tracking-wider rounded-sm px-2 py-0.5 text-white"
              style={{ backgroundColor: "oklch(0.62 0.10 78)" }}
            >
              {announcement.category}
            </Badge>
            <span className="text-xs text-muted-foreground">{date}</span>
          </div>
          <h3 className="font-semibold text-foreground text-base leading-snug mb-2">
            {announcement.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
            {announcement.excerpt}
          </p>
          <a
            href="#announcements"
            className="text-sm font-semibold text-gold hover:underline inline-flex items-center gap-1"
          >
            Read More <ChevronRight size={14} />
          </a>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function Announcements() {
  const { data: backendAnnouncements, isLoading } = useGetAnnouncements();
  const announcements =
    backendAnnouncements && backendAnnouncements.length > 0
      ? backendAnnouncements
      : FALLBACK_ANNOUNCEMENTS;

  return (
    <section id="announcements" className="py-16 md:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Announcements
          </h2>
          <p className="text-muted-foreground text-sm">Latest School News</p>
        </div>

        {isLoading ? (
          <div
            data-ocid="announcements.loading_state"
            className="flex justify-center py-16"
          >
            <Loader2 className="animate-spin text-gold" size={32} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {announcements.slice(0, 3).map((ann, i) => (
              <AnnouncementCard key={ann.id} announcement={ann} index={i} />
            ))}
          </div>
        )}

        {/* Carousel dots */}
        <div className="flex justify-center gap-2 mt-8">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full ${
                i === 0 ? "bg-gold" : "bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Programs ─────────────────────────────────────────────────────────────────
function Programs() {
  return (
    <section id="programs" className="py-16 md:py-20 section-alt">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Programs &amp; Courses
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            A comprehensive curriculum designed to inspire every student's
            unique potential.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROGRAMS.map((program, i) => (
            <motion.div
              key={program.name}
              data-ocid={`programs.item.${i + 1}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
            >
              <Card className="bg-white shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 rounded-lg h-full">
                <CardContent className="p-5">
                  <div className="w-12 h-12 rounded-md bg-accent flex items-center justify-center mb-4 text-gold">
                    {program.icon}
                  </div>
                  <h3 className="font-semibold text-sm text-foreground mb-2 leading-snug">
                    {program.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {program.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden shadow-card-hover"
          >
            <img
              src="/assets/generated/about-library.dim_700x500.jpg"
              alt="Oakwood Academy Library"
              className="w-full h-[320px] md:h-[400px] object-cover"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">
              Mission Statement
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-5 leading-tight">
              About Oakwood Academy
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
              At Oakwood Academy, we believe every child deserves an education
              that inspires curiosity, builds resilience, and fosters a lifelong
              love of learning. Founded on principles of academic excellence and
              community values, our school has been shaping future leaders since
              1989.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
              Our dedicated faculty, state-of-the-art facilities, and diverse
              program offerings create an environment where students from early
              childhood through high school can discover their passions and
              achieve their fullest potential.
            </p>
            <Button
              data-ocid="about.learn_more.button"
              className="rounded-sm px-7 text-white"
              style={{ backgroundColor: "oklch(0.62 0.10 78)" }}
            >
              Learn More
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { mutateAsync, isPending } = useSubmitContactForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutateAsync(form);
      setSubmitted(true);
      toast.success("Message sent! We'll be in touch soon.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-16 md:py-20 section-alt">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Contact Us
          </h2>
          <p className="text-muted-foreground text-sm">
            We'd love to hear from you. Reach out with any questions about
            admissions or programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Form */}
          <div data-ocid="contact.panel">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  data-ocid="contact.success_state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full min-h-[300px] text-center gap-4"
                >
                  <CheckCircle2 className="text-gold" size={52} />
                  <h3 className="font-bold text-xl text-foreground">
                    Thank You!
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-xs">
                    Your message has been received. A member of our team will
                    contact you within 2 business days.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                    className="mt-2"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-medium text-foreground mb-1.5 block"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </label>
                    <Input
                      id="contact-name"
                      data-ocid="contact.name.input"
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="text-sm font-medium text-foreground mb-1.5 block"
                    >
                      Phone Number
                    </label>
                    <Input
                      id="contact-phone"
                      data-ocid="contact.phone.input"
                      placeholder="(555) 123-4567"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      autoComplete="tel"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-sm font-medium text-foreground mb-1.5 block"
                    >
                      Email Address <span className="text-destructive">*</span>
                    </label>
                    <Input
                      id="contact-email"
                      data-ocid="contact.email.input"
                      placeholder="jane@example.com"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      required
                      autoComplete="email"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="text-sm font-medium text-foreground mb-1.5 block"
                    >
                      Message <span className="text-destructive">*</span>
                    </label>
                    <Textarea
                      id="contact-message"
                      data-ocid="contact.message.textarea"
                      placeholder="How can we help you?"
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    data-ocid="contact.submit.button"
                    disabled={isPending}
                    className="w-full rounded-sm text-white font-semibold"
                    style={{ backgroundColor: "oklch(0.62 0.10 78)" }}
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Map Placeholder */}
          <div className="rounded-xl overflow-hidden shadow-card min-h-[400px] relative bg-muted flex flex-col">
            <div
              className="flex-1 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center relative"
              style={{ minHeight: 300 }}
            >
              {/* Simulated map grid */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg,transparent,transparent 30px,#a0aec0 30px,#a0aec0 31px),repeating-linear-gradient(90deg,transparent,transparent 30px,#a0aec0 30px,#a0aec0 31px)",
                }}
              />
              <div className="relative z-10 bg-white rounded-lg shadow-card p-4 text-center">
                <MapPin className="text-gold mx-auto mb-2" size={28} />
                <p className="font-bold text-sm text-foreground">
                  Oakwood Academy
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  123 Academy Drive
                </p>
                <p className="text-xs text-muted-foreground">
                  Springfield, IL 62701
                </p>
              </div>
            </div>
            <div className="bg-white p-5 border-t border-border">
              <div className="flex items-start gap-3 mb-3">
                <MapPin className="text-gold mt-0.5 shrink-0" size={16} />
                <p className="text-sm text-muted-foreground">
                  123 Academy Drive, Springfield, IL 62701
                </p>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <Phone className="text-gold shrink-0" size={16} />
                <p className="text-sm text-muted-foreground">(555) 867-5309</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-gold shrink-0" size={16} />
                <p className="text-sm text-muted-foreground">
                  info@oakwoodacademy.edu
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Admissions", href: "#contact" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <GraduationCap className="text-white" size={20} />
              </div>
              <span className="font-bold text-base tracking-wide leading-tight">
                OAKWOOD
                <br />
                <span className="font-normal text-xs tracking-widest text-white/60">
                  ACADEMY
                </span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Nurturing minds, building futures, and empowering the next
              generation of leaders.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider mb-4 uppercase text-gold">
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 text-gold shrink-0" />
                123 Academy Drive, Springfield, IL 62701
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-gold shrink-0" />
                (555) 867-5309
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-gold shrink-0" />
                info@oakwoodacademy.edu
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider mb-4 uppercase text-gold">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-ocid={`footer.${link.label.toLowerCase().replace(" ", "_")}.link`}
                    className="text-sm text-white/70 hover:text-gold transition-colors inline-flex items-center gap-1"
                  >
                    <ChevronRight size={12} /> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider mb-4 uppercase text-gold">
              Follow Us
            </h4>
            <div className="flex gap-3 flex-wrap">
              {[
                {
                  icon: <Facebook size={18} />,
                  label: "Facebook",
                  ocid: "footer.facebook.link",
                },
                {
                  icon: <Twitter size={18} />,
                  label: "Twitter",
                  ocid: "footer.twitter.link",
                },
                {
                  icon: <Instagram size={18} />,
                  label: "Instagram",
                  ocid: "footer.instagram.link",
                },
                {
                  icon: <Youtube size={18} />,
                  label: "YouTube",
                  ocid: "footer.youtube.link",
                },
              ].map(({ icon, label, ocid }) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  data-ocid={ocid}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-gold hover:border-gold hover:text-white transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
            <p className="text-white/50 text-xs mt-6 leading-relaxed">
              Stay connected for the latest news, events, and updates from
              Oakwood Academy.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-white/50 text-xs">
            &copy; {year} Oakwood Academy. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-right" richColors />
      <Header />
      <main className="flex-1">
        <Hero />
        <Announcements />
        <Programs />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
