"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { 
  ArrowRight, Check, Phone, Star
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// --- WOW ANIMATION COMPONENTS ---

const customEase = [0.76, 0, 0.24, 1] as const;

function AnimatedText({ text, className = "" }: { text: string, className?: string }) {
  return (
    <motion.div 
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: true, margin: "-10%" }}
      className={`flex flex-wrap ${className}`}
    >
      {text.split(" ").map((word, i) => (
        <span key={i} className="overflow-hidden inline-flex mr-[0.25em] pb-1">
          <motion.span
            variants={{
              hidden: { y: "120%", rotate: 2 },
              visible: { y: 0, rotate: 0, transition: { duration: 1, delay: i * 0.05, ease: customEase } }
            }}
            className="inline-block origin-bottom-left"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}

function ClipReveal({ children, className = "", direction = "up", delay = 0 }: { children: React.ReactNode, className?: string, direction?: "up" | "down" | "left" | "right", delay?: number }) {
  const clipPaths = {
    up: "inset(100% 0 0 0)",
    down: "inset(0 0 100% 0)",
    left: "inset(0 0 0 100%)",
    right: "inset(0 100% 0 0)",
    none: "inset(0 0 0 0)"
  };
  
  return (
    <motion.div
      initial={{ clipPath: clipPaths[direction] }}
      whileInView={{ clipPath: clipPaths.none }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.2, delay, ease: customEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ParallaxImage({ src, alt, className = "" }: { src: string, alt: string, className?: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-[-15%] w-[130%] h-[130%]">
        <Image src={src} alt={alt} fill className="object-cover" referrerPolicy="no-referrer" />
      </motion.div>
    </div>
  );
}

function WowButton({ children, type = "button", className = "", onClick }: any) {
  return (
    <button type={type} onClick={onClick} className={`group relative overflow-hidden bg-zinc-900 text-white px-10 py-6 uppercase tracking-[0.2em] text-base font-bold ${className}`}>
      <span className="absolute inset-0 bg-blue-700 origin-bottom transform scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100"></span>
      <span className="relative z-10 flex items-center justify-center gap-3">
        {children}
      </span>
    </button>
  );
}

// --- PAGE COMPONENTS ---

function LeadForm({ title = "ENQUIRE NOW", subtitle = "Our advisors will contact you within 30 minutes." }) {
  return (
    <div className="bg-white border border-zinc-200 p-8 lg:p-12 relative overflow-hidden shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-1 bg-blue-700 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
      
      <div className="mb-10">
        <h3 className="text-3xl md:text-4xl font-heading font-black text-zinc-900 uppercase tracking-tight mb-2">{title}</h3>
        <p className="text-zinc-600 text-lg">{subtitle}</p>
      </div>
      
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-4">
          <div className="relative overflow-hidden group/input">
            <input type="text" placeholder="YOUR NAME" required className="w-full bg-transparent border-b border-zinc-300 px-0 py-4 text-zinc-900 placeholder:text-zinc-500 focus:outline-none transition-colors rounded-none text-base uppercase tracking-wider relative z-10" />
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-700 transform origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-focus-within/input:scale-x-100 z-20"></span>
          </div>
          <div className="relative overflow-hidden group/input">
            <input type="tel" placeholder="PHONE NUMBER (+91)" required className="w-full bg-transparent border-b border-zinc-300 px-0 py-4 text-zinc-900 placeholder:text-zinc-500 focus:outline-none transition-colors rounded-none text-base uppercase tracking-wider relative z-10" />
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-700 transform origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-focus-within/input:scale-x-100 z-20"></span>
          </div>
          <div className="relative overflow-hidden group/input">
            <input type="email" placeholder="EMAIL ADDRESS" required className="w-full bg-transparent border-b border-zinc-300 px-0 py-4 text-zinc-900 placeholder:text-zinc-500 focus:outline-none transition-colors rounded-none text-base uppercase tracking-wider relative z-10" />
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-700 transform origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-focus-within/input:scale-x-100 z-20"></span>
          </div>
          <div className="relative overflow-hidden group/input">
            <input type="text" placeholder="CITY" required className="w-full bg-transparent border-b border-zinc-300 px-0 py-4 text-zinc-900 placeholder:text-zinc-500 focus:outline-none transition-colors rounded-none text-base uppercase tracking-wider relative z-10" />
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-700 transform origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-focus-within/input:scale-x-100 z-20"></span>
          </div>
        </div>
        
        <WowButton type="submit" className="w-full mt-8">
          <span>Submit Application</span>
          <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-500" />
        </WowButton>
      </form>
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: customEase }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-xl border-b border-zinc-200 py-4" : "bg-transparent py-6"}`}
    >
      <div className="w-full px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="relative w-40 h-12">
            <Image src="https://saptrainingpgderp.nextgenedu.in/wp-content/uploads/2026/01/NEF_logo_horizontal-removebg-preview-768x277.png" alt="NextGen" fill className="object-contain" referrerPolicy="no-referrer" />
          </Link>
          <div className="hidden md:block w-px h-8 bg-zinc-300"></div>
          <div className="hidden md:block relative w-24 h-8">
            <Image src="https://saptrainingpgderp.nextgenedu.in/wp-content/uploads/2025/02/SAP-Partnership.png" alt="SAP Partner" fill className="object-contain opacity-80" referrerPolicy="no-referrer" />
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-10">
          {["Advantage", "Curriculum", "About"].map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} className="text-base font-bold uppercase tracking-[0.2em] text-zinc-600 hover:text-blue-700 transition-colors relative group">
              {item}
              <span className="absolute -bottom-2 left-0 w-full h-px bg-blue-700 transform origin-right scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left"></span>
            </Link>
          ))}
        </nav>

        <a href="tel:+919209401600" className="hidden md:inline-flex items-center justify-center gap-3 bg-blue-700 text-white font-bold py-4 px-8 transition-colors hover:bg-zinc-900 rounded-none uppercase tracking-widest text-base">
          <Phone className="w-4 h-4" /> Call Now
        </a>
      </div>
    </motion.header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen bg-zinc-50 flex items-center pt-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white clip-diagonal z-0"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)] z-0"></div>
      
      <div className="w-full px-6 lg:px-12 relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="max-w-3xl">
            <ClipReveal direction="left">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-16 bg-blue-700"></div>
                <span className="text-blue-700 text-base font-bold uppercase tracking-[0.3em]">100% Job Guaranteed</span>
              </div>
            </ClipReveal>
            
            <AnimatedText 
              text="DIPLOMA PROGRAM IN ERP-SAP" 
              className="text-5xl sm:text-6xl lg:text-7xl font-heading font-black text-zinc-900 uppercase leading-[1.1] tracking-tighter mb-8" 
            />
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: customEase }}
              className="text-xl md:text-2xl text-zinc-700 font-medium leading-relaxed mb-12 max-w-2xl"
            >
              Day-1 Preplacement Offer Letter with Guaranteed <strong className="text-blue-700 font-bold">₹3.5 to ₹4 LPA</strong>.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-l-2 border-zinc-300 pl-8 relative overflow-hidden">
              <motion.div 
                initial={{ height: 0 }} 
                animate={{ height: "100%" }} 
                transition={{ duration: 1.5, delay: 0.8, ease: customEase }}
                className="absolute left-[-2px] top-0 w-[2px] bg-blue-700"
              ></motion.div>
              
              {[
                { label: "Experience", value: "Industry-Paid Internship" },
                { label: "Credential", value: "SAP Global Certification" }
              ].map((stat, idx) => (
                <ClipReveal key={idx} direction="up" delay={0.8 + (idx * 0.1)}>
                  <p className="text-zinc-500 text-base uppercase tracking-widest mb-2">{stat.label}</p>
                  <p className="text-zinc-900 font-bold text-lg uppercase tracking-wider">{stat.value}</p>
                </ClipReveal>
              ))}
            </div>
          </div>

          <div className="relative">
            <ClipReveal direction="up" delay={0.4}>
              <LeadForm />
            </ClipReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const partners = [
    { name: "Colgate Palmolive", logo: "https://saptrainingpgderp.nextgenedu.in/wp-content/uploads/2026/01/NEF_logo_horizontal-removebg-preview-768x277.png" }, // Placeholder for Colgate
    { name: "Deloitte", logo: "https://saptrainingpgderp.nextgenedu.in/wp-content/uploads/2025/02/Deloitte-300x65.png" },
    { name: "Infosys", logo: "https://saptrainingpgderp.nextgenedu.in/wp-content/uploads/2025/02/infosys-300x157.png" },
    { name: "TCS", logo: "https://saptrainingpgderp.nextgenedu.in/wp-content/uploads/2025/02/tcs-300x121.png" },
    { name: "Yash", logo: "https://saptrainingpgderp.nextgenedu.in/wp-content/uploads/2025/02/Yashtechnologies-300x195.png" },
    { name: "PRIMUS", logo: "https://saptrainingpgderp.nextgenedu.in/wp-content/uploads/2025/02/PRIMUS_Techsystems-300x171.png" },
  ];

  return (
    <section className="border-y border-zinc-200 bg-white py-16 overflow-hidden">
      <div className="w-full px-6 lg:px-12 mb-10 text-center">
        <h3 className="text-base font-bold text-zinc-500 uppercase tracking-[0.3em]">Industry & Recruitment Partners</h3>
      </div>
      <div className="flex w-full">
        <motion.div 
          className="flex whitespace-nowrap gap-24 items-center px-12"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        >
          {[...partners, ...partners, ...partners].map((partner, idx) => (
            <div key={idx} className="relative h-12 w-40 shrink-0 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500 flex items-center justify-center">
              {partner.name === "Colgate Palmolive" ? (
                <span className="text-2xl font-black text-zinc-800 tracking-tighter uppercase">Colgate</span>
              ) : (
                <Image src={partner.logo} alt={partner.name} fill className="object-contain" referrerPolicy="no-referrer" />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Advantage() {
  const features = [
    { num: "01", title: "Guaranteed Job Placement", desc: "Secure your Job with a preplacement offer between the range of ₹3.5 to ₹4 LPA" },
    { num: "02", title: "SAP Learning Hub Access", desc: "Anytime / anywhere access to e-Learning / e-Books, SAP's live Practice server and access to assessments." },
    { num: "03", title: "Paid Industry Internship", desc: "On-the-Job Training Stipend: ₹12,500.00 per month" },
    { num: "04", title: "SAP Global Certification", desc: "Internationally recognized certification to validate your expertise." }
  ];

  return (
    <section className="bg-zinc-50 text-zinc-900" id="advantage">
      <div className="grid md:grid-cols-2 border-b border-zinc-200">
        <div className="p-12 lg:p-24 border-r border-zinc-200 flex flex-col justify-center bg-white relative overflow-hidden">
          <ClipReveal direction="left">
            <h2 className="text-base font-bold text-blue-700 uppercase tracking-[0.3em] mb-6">Why Choose NextGen?</h2>
          </ClipReveal>
          <AnimatedText text="ENGINEERED FOR SUCCESS." className="text-5xl lg:text-6xl font-heading font-black uppercase leading-none tracking-tighter mb-8" />
        </div>
        
        <div className="p-12 lg:p-24 flex flex-col justify-between group relative overflow-hidden bg-white hover:text-white transition-colors duration-700">
          <span className="absolute inset-0 bg-zinc-900 origin-bottom transform scale-y-0 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 z-0"></span>
          <div className="relative z-10 text-7xl font-heading font-black text-zinc-200 group-hover:text-blue-600 transition-colors duration-700">{features[0].num}</div>
          <div className="relative z-10 mt-12">
            <h4 className="text-3xl font-bold uppercase tracking-tight mb-4">{features[0].title}</h4>
            <p className="text-lg text-zinc-500 group-hover:text-zinc-300 transition-colors duration-700 leading-relaxed">{features[0].desc}</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 border-b border-zinc-200">
        {features.slice(1).map((feat, idx) => (
          <div key={idx} className="p-12 lg:p-16 border-r border-zinc-200 last:border-r-0 flex flex-col justify-between group relative overflow-hidden bg-white hover:text-white transition-colors duration-700">
            <span className="absolute inset-0 bg-zinc-900 origin-bottom transform scale-y-0 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 z-0"></span>
            <div className="relative z-10 text-6xl font-heading font-black text-zinc-200 group-hover:text-blue-600 transition-colors duration-700 mb-12">{feat.num}</div>
            <div className="relative z-10">
              <h4 className="text-2xl font-bold uppercase tracking-tight mb-4">{feat.title}</h4>
              <p className="text-lg text-zinc-500 group-hover:text-zinc-300 transition-colors duration-700 leading-relaxed">{feat.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Eligibility() {
  return (
    <section className="bg-blue-700 text-white border-b border-zinc-200">
      <div className="grid md:grid-cols-2">
        <div className="p-12 lg:p-24 border-r border-blue-800 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
          <div className="relative z-10">
            <ClipReveal direction="up">
              <h3 className="text-4xl font-heading font-black uppercase tracking-tight mb-6">Eligibility Criteria</h3>
            </ClipReveal>
            <ClipReveal direction="up" delay={0.2}>
              <p className="text-xl text-blue-100 leading-relaxed">
                Any Graduate with or without prior work experience can apply. Those appearing for their final year, last semester degree examination may also apply.
              </p>
            </ClipReveal>
          </div>
        </div>
        <div className="p-12 lg:p-24 flex flex-col justify-center bg-zinc-900">
          <ClipReveal direction="up">
            <h3 className="text-4xl font-heading font-black uppercase tracking-tight mb-6">Selection Criteria</h3>
          </ClipReveal>
          <ClipReveal direction="up" delay={0.2}>
            <p className="text-xl text-zinc-400 leading-relaxed">
              Final admissions will be granted to eligible applicants based upon technical and personal interviews.
            </p>
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}

function Curriculum() {
  const trimesters = [
    {
      title: "Trimester 1",
      duration: "15 Weeks",
      core: ["Introduction to Enterprise Resource Planning and SAP", "Integrated Business Processes in SAP S/4HANA", "Master Data Governance - Part 1", "SAP Security Authorizations", "Communication and Personality Development"],
      elective: "Choose Any ONE Elective from: SAP SuccessFactor (Employee Central), SAP Project Systems, Advanced Business Application Programming (ABAP) on SAP HANA"
    },
    {
      title: "Trimester 2",
      duration: "18 Weeks",
      core: ["ERP Implementation", "FI Integration", "Master Data Governance - Part 2", "Personality Development"],
      elective: "Choose 3: MM, SD, SCM, ABAP on Cloud, CO, SuccessFactors"
    },
    {
      title: "Trimester 3",
      duration: "19 Weeks",
      core: ["Industry Project (Paid Internship)", "Business Ethics"],
      elective: "Choose 1 for Global Cert: FI, MM, SD, SCM, ABAP, CO"
    }
  ];

  return (
    <section className="bg-white text-zinc-900 py-24 lg:py-32" id="curriculum">
      <div className="w-full px-6 lg:px-12 mb-20 text-center max-w-5xl mx-auto">
        <ClipReveal direction="up">
          <h2 className="text-base font-bold text-blue-700 uppercase tracking-[0.3em] mb-6">PDP-ERP Program Structure</h2>
        </ClipReveal>
        <div className="flex justify-center mb-8">
          <AnimatedText text="TRIMESTER PATTERN" className="text-5xl lg:text-6xl font-heading font-black uppercase leading-none tracking-tighter" />
        </div>
        <ClipReveal direction="up" delay={0.2}>
          <p className="text-xl text-zinc-600 leading-relaxed mb-8">
            Transform your career with our meticulously designed SAP ERP program. Spread across three semesters, this comprehensive Programme combines core modules with specialized electives, preparing you for real-world implementation challenges.
          </p>
          <div className="inline-block bg-zinc-100 px-6 py-4 border-l-4 border-blue-700">
            <p className="text-lg font-medium text-zinc-800">
              <span className="text-blue-700 mr-2">★</span> 
              SAP Global Certification will be awarded by SAP on successfully passing SAP Germany Global Certification Exam
            </p>
          </div>
        </ClipReveal>
      </div>

      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
          {trimesters.map((tri, idx) => (
            <ClipReveal key={idx} direction="up" delay={idx * 0.2} className="bg-zinc-50 p-10 lg:p-16 flex flex-col h-full group hover:bg-white transition-colors duration-500 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-700 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
              
              <div className="mb-12">
                <span className="text-blue-700 text-base font-bold uppercase tracking-widest block mb-2">{tri.duration}</span>
                <h4 className="text-4xl font-heading font-black uppercase tracking-tight">{tri.title}</h4>
              </div>
              
              <div className="flex-grow">
                <h5 className="text-base text-zinc-500 font-bold uppercase tracking-widest mb-6 border-b border-zinc-200 pb-4">Core Modules</h5>
                <ul className="space-y-4 mb-10">
                  {tri.core.map((item, i) => (
                    <li key={i} className="text-lg text-zinc-700 flex items-start gap-4">
                      <span className="text-blue-700 mt-1">■</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-8 border-t border-zinc-200">
                <h5 className="text-base text-zinc-500 font-bold uppercase tracking-widest mb-4">Electives</h5>
                <p className="text-lg text-zinc-600 leading-relaxed">{tri.elective}</p>
              </div>
            </ClipReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const features = [
    "Industry-Associated 11-Month Professional Diploma Program. With SAP Certificate.",
    "Training with industry-specific examples.",
    "Various training modes including In-class, E-learning, and On-Job training.",
    "Educational/Students Loan options available.",
    "Training on multiple SAP modules for a Cross-Functional and Techno-Functional understanding of the software.",
    "SAP Learning Hub Access – Anytime/anywhere access to e-Learning/e-Books, SAP's live Practice server and access to assessments.",
    "SAP Global Certification Attempts.",
    "100% Job Guarantee with assured Package of ₹3.5–4.0 LPA",
    "Paid Industry Internship opportunities with MNCs."
  ];

  return (
    <section className="bg-zinc-50 text-zinc-900 border-t border-zinc-200" id="about">
      <div className="grid lg:grid-cols-2">
        <div className="p-12 lg:p-24 flex flex-col justify-center bg-white border-r border-zinc-200">
          <ClipReveal direction="up">
            <h2 className="text-base font-bold text-blue-700 uppercase tracking-[0.3em] mb-6">About Us</h2>
          </ClipReveal>
          <AnimatedText text="NEXTGEN EDUCATION FOUNDATION." className="text-5xl lg:text-6xl font-heading font-black uppercase leading-none tracking-tighter mb-10" />
          
          <ClipReveal direction="up" delay={0.2}>
            <div className="space-y-6 text-xl text-zinc-600 leading-relaxed">
              <p>
                NextGen Education Foundation in Association with college, is offering One Year Post Graduate Diploma in ERP – SAP, a unique program that helps industries to implement their digital transformation strategies by introducing knowledge on the digitized best industry practices, using SAP Solution and Software tools that are inculcated during this programme.
              </p>
              <p>
                Building expertise on these best practices in configuring the business processes and technical development will help in bridging the gap in the information and technology market and foster co-development. This program is specifically tailored to the needs of the industries and to make candidates more employable through early in-study completion of SAP Global Certification.
              </p>
              <p>
                SAP, or Systems, Applications, and Products, is one of the world's leading enterprise software providers. It is used by businesses of all sizes and industries to manage their operations, finances, and customer relationships.
              </p>
            </div>
          </ClipReveal>
        </div>

        <div className="p-12 lg:p-24 flex flex-col justify-center bg-zinc-50">
          <ClipReveal direction="up">
            <h3 className="text-3xl font-heading font-black uppercase tracking-tight mb-10">Key Features</h3>
          </ClipReveal>
          
          <div className="space-y-6">
            {features.map((item, i) => (
              <ClipReveal key={i} direction="up" delay={0.1 * i} className="flex items-start gap-4">
                <div className="w-2 h-2 bg-blue-700 mt-2.5 shrink-0"></div>
                <span className="text-lg text-zinc-800">{item}</span>
              </ClipReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote: "The internship program was the highlight of my training. Working on live projects under industry experts transformed my learning into practical expertise. This exposure prepared me for my role at Bosch.",
      name: "Mr. Rohan Kasurde",
      role: "Bosch",
    },
    {
      quote: "The training went beyond theoretical knowledge - we worked on real SAP projects with hands-on system access. The expert mentors and practical approach made me industry-ready.",
      name: "Ms. Snehal Shingate",
      role: "Deloitte",
    },
    {
      quote: "NextGen Education truly delivered on their promise - I received my offer letter from Primus on the first day of the program! The teaching quality and mentorship exceeded my expectations throughout the course.",
      name: "Mr. Ajay Yadav",
      role: "PRIMUS Techsystems",
    }
  ];

  return (
    <section className="bg-white text-zinc-900 py-24 lg:py-32 border-t border-zinc-200">
      <div className="w-full px-6 lg:px-12 mb-20 text-center">
        <ClipReveal direction="up">
          <h2 className="text-base font-bold text-blue-700 uppercase tracking-[0.3em] mb-6">Hear From Our Alumni</h2>
        </ClipReveal>
        <div className="flex justify-center">
          <AnimatedText text="START YOUR SAP JOURNEY TODAY" className="text-4xl lg:text-6xl font-heading font-black uppercase leading-none tracking-tighter" />
        </div>
      </div>

      <div className="w-full px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
          {testimonials.map((testi, idx) => (
            <ClipReveal key={idx} direction="up" delay={idx * 0.2} className="bg-zinc-50 p-10 lg:p-16 flex flex-col hover:bg-zinc-900 hover:text-white transition-colors duration-500 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-700 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-blue-700 text-blue-700" />
                ))}
              </div>
              <p className="text-xl font-medium leading-relaxed mb-12 flex-grow text-zinc-700 group-hover:text-zinc-300 transition-colors duration-500">"{testi.quote}"</p>
              <div className="pt-8 border-t border-zinc-200 group-hover:border-zinc-800 transition-colors duration-500">
                <h4 className="font-bold text-lg uppercase tracking-wider">{testi.name}</h4>
                <p className="text-base text-zinc-500 mt-2 uppercase tracking-widest">{testi.role}</p>
              </div>
            </ClipReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="bg-blue-700 text-white" id="enquire">
      <div className="grid lg:grid-cols-2">
        <div className="p-12 lg:p-24 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
          
          <div className="relative z-10">
            <ClipReveal direction="up">
              <h2 className="text-base font-bold text-zinc-900 uppercase tracking-[0.3em] mb-6">Final Step</h2>
            </ClipReveal>
            <AnimatedText text="READY TO ELEVATE YOUR ERP-SAP SKILLS?" className="text-5xl lg:text-6xl font-heading font-black uppercase leading-none tracking-tighter mb-8 text-white" />
            
            <ClipReveal direction="up" delay={0.2}>
              <p className="text-blue-100 text-2xl mb-12 max-w-lg leading-relaxed">
                Get started with our best SAP Training Programme trusted by MNC's.
              </p>
            </ClipReveal>
            
            <div className="space-y-6">
              {[
                "100% Job Guarantee (Day-1 Offer)",
                "SAP Global Certification",
                "Paid Industry Internship"
              ].map((item, i) => (
                <ClipReveal key={i} direction="up" delay={0.4 + (i * 0.1)} className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-zinc-900 text-white flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <span className="font-bold uppercase tracking-wider text-lg">{item}</span>
                </ClipReveal>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-zinc-50 p-12 lg:p-24 flex flex-col justify-center border-l border-zinc-200">
          <ClipReveal direction="left">
            <LeadForm title="Enquire Now" subtitle="Secure your position in the upcoming batch." />
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white text-zinc-900 border-t border-zinc-200">
      <div className="w-full px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="lg:col-span-2">
            <div className="relative w-48 h-16 mb-8">
              <Image src="https://saptrainingpgderp.nextgenedu.in/wp-content/uploads/2026/01/NEF_logo_horizontal-removebg-preview-768x277.png" alt="Logo" fill className="object-contain" referrerPolicy="no-referrer" />
            </div>
            <p className="text-zinc-600 text-lg leading-relaxed max-w-md mb-8">
              Pune's premier SAP training institute. Transforming graduates into elite SAP consultants with 100% guaranteed outcomes.
            </p>
          </div>
          
          <div>
            <h4 className="text-base font-bold uppercase tracking-[0.2em] mb-8 text-zinc-900">Directory</h4>
            <ul className="space-y-4">
              {["Advantage", "Curriculum", "About"].map((link, i) => (
                <li key={i}>
                  <Link href={`#${link.toLowerCase()}`} className="text-lg text-zinc-600 hover:text-blue-700 transition-colors uppercase tracking-wider">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold uppercase tracking-[0.2em] mb-8 text-zinc-900">Contact Us</h4>
            <div className="text-lg text-zinc-600 leading-relaxed mb-8">
              <p>3rd Floor, Business Square,</p>
              <p>Plot No. 57, Next to Jog High School,</p>
              <p>Mayur Colony, Kothrud, Pune, Maharashtra 411038</p>
            </div>
            <div className="flex flex-col gap-4">
              <a href="tel:+919209401600" className="inline-flex items-center gap-3 text-zinc-900 hover:text-blue-700 transition-colors text-lg font-bold tracking-widest uppercase">
                <Phone className="w-5 h-5" /> +91 92094 01600
              </a>
              <a href="tel:+917888034000" className="inline-flex items-center gap-3 text-zinc-900 hover:text-blue-700 transition-colors text-lg font-bold tracking-widest uppercase">
                <Phone className="w-5 h-5" /> +91 78880 34000
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-200 px-6 lg:px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-4 bg-zinc-50">
        <p className="text-base text-zinc-500 uppercase tracking-[0.2em]">© 2026 NextGen Education Foundation.</p>
        <div className="flex gap-6">
          <a href="mailto:info@nextgenedu.in" className="text-base text-zinc-500 hover:text-blue-700 uppercase tracking-[0.2em]">info@nextgenedu.in</a>
          <a href="mailto:admissions.erp@nextgenedu.in" className="text-base text-zinc-500 hover:text-blue-700 uppercase tracking-[0.2em]">admissions.erp@nextgenedu.in</a>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-blue-700 selection:text-white">
      <Header />
      <Hero />
      <Partners />
      <Advantage />
      <Eligibility />
      <Curriculum />
      <About />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
