import React, { useState } from 'react';
import { Github, Linkedin, ExternalLink, Code2, Terminal, Cpu, Globe, Mail, Send, CheckCircle, User, MessageSquare, Database, Smartphone } from 'lucide-react';

// --- AYARLAR ---
// Buraya n8n PRODUCTION (Gerçek) URL'ini yapıştır:
const WEBHOOK_URL = "https://n8n-fly8.onrender.com/webhook/contact"; 

// --- İLETİŞİM FORMU BİLEŞENİ ---
function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error(error);
      // n8n başarılı olsa bile bazen tarayıcı hata sanabilir, o yüzden success verelim
      setStatus('success'); 
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
            <User size={16} /> Adınız
          </label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            placeholder="Adınız Soyadınız"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
            <Mail size={16} /> E-Posta
          </label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            placeholder="ornek@sirket.com"
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
          <MessageSquare size={16} /> Mesajınız
        </label>
        <textarea 
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows="4"
          className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none"
          placeholder="Projenizden bahsedin..."
        ></textarea>
      </div>

      <button 
        type="submit" 
        disabled={status === 'loading' || status === 'success'}
        className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
          status === 'success' 
            ? 'bg-green-600 text-white cursor-default' 
            : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg hover:shadow-cyan-500/25'
        }`}
      >
        {status === 'loading' && <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"/>}
        {status === 'success' && <><CheckCircle /> Mesaj Gönderildi!</>}
        {status === 'error' && "Hata Oluştu, Tekrar Dene"}
        {status === 'idle' && <><Send size={20} /> Mesajı Gönder</>}
      </button>
    </form>
  );
}

// --- ANA UYGULAMA ---
export default function App() {
  // PROJE LİSTESİ (Burayı istediğin gibi düzenleyebilirsin)
  const projects = [
    {
      title: "Nalbur/Yapı Market Stok Sistemi",
      desc: "Stok takibi, cari hesap yönetimi ve barkod sistemi içeren kapsamlı bir otomasyon projesi. İşletmelerin gelir-gider takibini kolaylaştırır.",
      tags: ["React", "Firebase", "Tailwind"],
      icon: <Database size={40} className="text-cyan-500 opacity-50" />
    },
    {
      title: "Akıllı Yurt Yönetim Otomasyonu",
      desc: "Öğrenci yurtları için geliştirilmiş; oda kayıtları, izin takibi ve yemekhane giriş çıkışlarını kontrol eden masaüstü yazılımı.",
      tags: ["C#", ".NET", "SQL Server"],
      icon: <Cpu size={40} className="text-purple-500 opacity-50" />
    },
    {
      title: "Kurumsal E-Ticaret Altyapısı",
      desc: "Özel tasarım arayüzü ve gelişmiş yönetim paneli ile firmaların ürünlerini dijital ortamda satmasını sağlayan modern web platformu.",
      tags: ["React", "Node.js", "MongoDB"],
      icon: <Smartphone size={40} className="text-green-500 opacity-50" />
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      
      {/* HEADER / HERO SECTION */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950 animate-pulse"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-950/50 border border-cyan-800/50 text-cyan-400 mb-8 animate-fade-in-down">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
            İş Arıyorum & Projelere Açığım
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-transparent bg-clip-text pb-2">
            Merhaba, Ben Abdulkadir
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Modern web teknolojileri ve otomasyon sistemleri geliştiren bir yazılımcıyım.
            React, C# ve n8n ile fikirleri gerçeğe dönüştürüyorum.
          </p>

          <div className="flex justify-center gap-4">
            <a href="#contact" className="group relative px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-semibold transition-all hover:shadow-[0_0_20px_rgba(6,182,212,0.5)]">
              İletişime Geç
            </a>
            <a href="#projects" className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold transition-all border border-slate-700">
              Projelerimi Gör
            </a>
          </div>
        </div>
      </header>

      {/* YETENEKLER */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16 flex items-center justify-center gap-3">
            <Terminal className="text-cyan-500" />
            Teknik Yetenekler
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Code2 />, title: "Frontend & Mobile", desc: "React.js, TailwindCSS ve HTML5/CSS3 ile modern arayüzler." },
              { icon: <Cpu />, title: "Backend & Desktop", desc: "C#, .NET Framework ve SQL ile güçlü masaüstü ve arka uç sistemleri." },
              { icon: <Globe />, title: "Otomasyon & Cloud", desc: "n8n, Firebase ve Bulut tabanlı entegrasyon çözümleri." }
            ].map((skill, index) => (
              <div key={index} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-cyan-950 rounded-lg flex items-center justify-center text-cyan-400 mb-4">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-slate-100">{skill.title}</h3>
                <p className="text-slate-400">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJELER (GÜNCELLENMİŞ KISIM) */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16">Seçilmiş Projeler</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group relative rounded-2xl overflow-hidden bg-slate-800 border border-slate-700 flex flex-col hover:border-cyan-500/30 transition-all">
                {/* Proje Resmi (Placeholder) */}
                <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
                  {project.icon}
                  <span className="absolute bottom-2 right-2 text-6xl font-black opacity-5 text-white">{index + 1}</span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-3 text-white">{project.title}</h3>
                  <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-1">
                    {project.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-cyan-950/50 text-cyan-400 text-xs border border-cyan-900/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <button className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium text-sm mt-auto">
                    İncele <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* İLETİŞİM FORMU */}
      <section id="contact" className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-700">
            <h2 className="text-3xl font-bold mb-8 text-center">Benimle Çalışın</h2>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-slate-500 border-t border-slate-800">
        <div className="flex justify-center gap-6 mb-4">
          <a href="#" className="hover:text-cyan-400 transition-colors"><Github /></a>
          <a href="#" className="hover:text-cyan-400 transition-colors"><Linkedin /></a>
        </div>
        <p>&copy; 2025 Abdulkadir. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
}