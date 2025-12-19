# 🎨 React Portföy ve İletişim Otomasyonu Projesi

Bu proje, modern web teknolojileri ile geliştirilmiş kişisel bir portföy sitesidir. Ancak sadece görünür yüzüyle değil, arka planda çalışan **"Akıllı İletişim Sistemi"** ile fark yaratır.

Site üzerinden gönderilen mesajlar, kurduğum otomasyon sistemi sayesinde anında cebime **Telegram bildirimi** olarak düşer ve aynı zamanda **resmi E-Posta** olarak iletilir.

---

## 🛠️ Kullanılan Teknolojiler

`React.js` `Tailwind CSS` `Firebase Hosting` `n8n` `Render` `Telegram API` `Google Cloud Console`

---

## 🚀 Adım Adım Geliştirme Süreci

Bu projeyi hayata geçirirken izlediğim yol haritası ve kurduğum yapılar:

### 1. Modern Arayüz Tasarımı (Frontend)
* **React.js** kullanarak komponent tabanlı, hızlı bir yapı kurdum.
* **Tailwind CSS** ile tamamen responsive (mobil uyumlu) ve şık bir tasarım oluşturdum.
* Siteye; yeteneklerimi, projelerimi ve iletişim formumu ekledim.

### 2. Dünyaya Açılma (Hosting)
* Projenin kodlarını derleyerek (`npm run build`) yayına hazır hale getirdim.
* **Google Firebase** altyapısını kullanarak siteyi canlıya aldım ve tüm dünyaya erişilebilir hale getirdim.

### 3. Otomasyonun Beyni (Backend & Logic)
* İletişim formunun arkasında sunucu yönetmek yerine, modern bir yaklaşım olan **Low-Code** otomasyon aracı **n8n**'i kullandım.
* n8n sunucusunu **Render** platformu üzerinde Docker tabanlı olarak ayağa kaldırdım.

### 4. Telegram Entegrasyonu
* `BotFather` kullanarak kendime özel bir Telegram botu oluşturdum.
* Web sitesinden gelen form verilerini (İsim, Mail, Mesaj) n8n üzerinden yakalayıp, bu bot sayesinde anlık olarak telefonuma bildirim düşmesini sağladım.

### 5. Gelişmiş Mail Sistemi (Gmail OAuth2)
* Standart SMTP yerine, Google'ın en güvenli protokolü olan **OAuth2** kimlik doğrulamasını kullandım.
* **Google Cloud Console** üzerinden API anahtarları oluşturup n8n ile Gmail hesabımı birbirine bağladım.
* Bu sayede mesajlar "Spam" kutusuna düşmeden, resmi ve güvenilir bir şekilde mail kutuma iletiliyor.

---

## 📸 Projeden Kareler

**(Buraya ekran görüntüleri gelecek)**

| Otomasyon | Telegram Bildirimi | Gmail Bildirimi |
|:---:|:---:|:---:|
| ![Site](./images/site-screenshot.png) | ![Telegram](./images/telegram-screenshot.jpg) | ![Mail](./images/mail-screenshot.jpg) |

---

## 🌍 Canlı Proje Linki

Web sitesinin çalışan son halini (Production) aşağıdaki linkten inceleyebilirsiniz:

👉 **[Portföy Sitesine Git](https://abdulkadir-portfoy-2025.web.app)**


---

### 👨‍💻 Geliştirici
**Abdulkadir** - *Full Stack Developer Adayı*