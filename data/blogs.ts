export interface BlogTranslation {
  title: string;
  summary: string;
  content: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string; // HTML or Markdown formatted content
  category: string;
  date: string;
  readTime: string;
  coverImage?: string;
  author: string;
  tags?: string[];
  // Missing status means "published" so posts created before drafts existed stay visible.
  status?: "draft" | "published";
  tr?: BlogTranslation;
  linkedinPost?: string;
  linkedinPostUrn?: string;
  linkedinSharedAt?: string;
}

export const initialBlogs: BlogPost[] = [
  {
    id: "old-ipad-led-desk-display",
    slug: "old-ipad-led-desk-display",
    title: "My old iPad shows a city that grows with my workday",
    summary: "Every job I finish with Claude Code adds a floor to a pixel Ankara on a 2014 iPad mini. By evening the skyline is what I did that day.",
    category: "Side project",
    date: "December 29, 2026",
    readTime: "4 min read",
    coverImage: "/projects/ipad-led-cover.png",
    author: "Tahsin Elmas",
    status: "draft",
    tags: ["ipad", "pixelart", "javascript", "claudecode"],
    content: `
<p><img src="/projects/ipad-led-cover.png" alt="A pixel Ankara at night: lit windows, purple northern lights, and a small robot in a red hat at a desk on a roof terrace" width="1632" height="1224" /></p>
<p>I had an iPad mini 3 in a drawer. It came out in 2014 and its last system is iOS 12, so most apps no longer install. The screen is still good, though. Now it stands on my desk and shows a small city.</p>

<h2>The city is my day</h2>
<p>Every morning the houses are two floors high. When Claude Code finishes a job, a crane sets down one more floor. Every tenth job gets a few seconds of fireworks. By evening I look at the skyline and see how much got done, without opening anything.</p>
<p><img src="/projects/ipad-led-day.png" alt="The same city twice: low houses at nine in the morning, tall buildings at half past five" width="2060" height="765" /></p>
<p>The rest of the picture means something too:</p>
<ul>
<li>The robot types while Claude Code works, waves when it needs an answer from me, and sleeps at night.</li>
<li>The balloon flies as high as gold stands that day. When the price falls, it sinks behind the houses.</li>
<li>When I play music at night, northern lights appear. Their colours are computed from the song's name, so each song has its own.</li>
<li>Sunrise, sunset, the moon's phase, rain, snow and fog follow the real ones in Ankara.</li>
</ul>

<h2>Where the idea came from</h2>
<p>It started with <a href="https://devpixel.app">DevPixel</a> by <a href="https://iltekin.com">Sezer İltekin</a>, a handmade 64×16 LED panel for the desk with small community modules in JavaScript. I first rebuilt that look on the iPad, box by box, and that view is still there. Then I noticed that a tablet can do something a small panel can't: show a whole place instead of numbers.</p>

<h2>A web page instead of an app</h2>
<p>Building a native app for iOS 12 with a current Xcode was not practical, so it is a web page on the home screen. It draws 204×153 round dots, eight times a second, in a Web Worker. There is no framework and no build step. I built it in one day with Claude Code, which also happens to be its best customer.</p>

<h2>Getting data out of the Mac</h2>
<p>The iPad never reached a server on my Mac over the local network. So the song and the status go through <a href="https://ntfy.sh">ntfy.sh</a>, a free message service. A small browser extension sends the song, a Claude Code hook sends the status and the number of finished jobs, and the iPad listens on a connection that stays open. News arrives in about half a second.</p>
<p>Anyone who knows a topic's name on ntfy.sh can read it, so everything is encrypted with AES-GCM before it leaves the Mac. The service sees when a message was sent and from which IP address, but not what it says. My prompts, file names and project names are never sent at all.</p>

<h2>What went wrong</h2>
<ul>
<li><strong>A live stream used up messages.</strong> Its length kept growing, and my extension reported every change, one message every 20 seconds. ntfy.sh allows 250 a day. Now it sends two for the whole stream.</li>
<li><strong>Letters three dots wide are pretty and unreadable.</strong> Making the dots three times smaller and drawing proper letters fixed it.</li>
<li><strong>Moving text draws the eye.</strong> The first version had a news ticker at the bottom. On a desk that is distracting. Now one line stands still and changes every ten seconds.</li>
</ul>

<h2>Try it</h2>
<p>Open <a href="https://elmastahsin.github.io/ipad-led/">the live page</a> on any tablet, tap the clock and choose “Canlı manzara”. It works without any setup, but the texts are in Turkish and the place is Ankara. The <a href="https://github.com/elmastahsin/ipad-led">code</a> shows how to change that and how to connect a Mac so that the city grows.</p>
<p>If you'd rather have real LEDs on your desk, look at DevPixel. This project is not affiliated with it.</p>
<p><em>The pictures here are rendered by the same code with sample data.</em></p>
`,
    tr: {
      title: "Eski iPad'imde iş günümle büyüyen bir şehir var",
      summary: "Claude Code'la bitirdiğim her iş, 2014 model bir iPad mini'deki piksel Ankara'ya bir kat ekliyor. Akşamki silüet, o gün yaptıklarım.",
      content: `
<p><img src="/projects/ipad-led-cover.png" alt="Gece piksel Ankara: ışıklı pencereler, mor kuzey ışıkları ve çatı terasındaki masada kırmızı şapkalı küçük bir robot" width="1632" height="1224" /></p>
<p>Çekmecede bir iPad mini 3 duruyordu. 2014'te çıktı, son sistemi iOS 12, bu yüzden çoğu uygulama artık kurulmuyor. Ama ekranı hâlâ iyi. Şimdi masamda duruyor ve küçük bir şehir gösteriyor.</p>

<h2>Şehir, benim günüm</h2>
<p>Her sabah evler iki katlı. Claude Code bir işi bitirince vinç bir kat daha indiriyor. Her onuncu işte birkaç saniye havai fişek patlıyor. Akşam silüete bakınca, hiçbir şey açmadan o gün ne kadar iş çıktığını görüyorum.</p>
<p><img src="/projects/ipad-led-day.png" alt="Aynı şehir iki kez: sabah dokuzda alçak evler, akşam beş buçukta yüksek binalar" width="2060" height="765" /></p>
<p>Resmin geri kalanının da bir anlamı var:</p>
<ul>
<li>Robot, Claude Code çalışırken yazıyor, benden cevap beklerken el sallıyor, gece uyuyor.</li>
<li>Balon, altının o günkü durumu kadar yüksekte. Fiyat düşünce evlerin arkasına iniyor.</li>
<li>Gece müzik açınca kuzey ışıkları çıkıyor. Renkleri şarkının adından hesaplanıyor, yani her şarkının kendi ışığı var.</li>
<li>Gün doğumu, gün batımı, ayın evresi, yağmur, kar ve sis Ankara'daki gerçek duruma uyuyor.</li>
</ul>

<h2>Fikir nereden çıktı</h2>
<p>Her şey <a href="https://iltekin.com">Sezer İltekin</a>'in <a href="https://devpixel.app">DevPixel</a>'iyle başladı: masada duran, el yapımı 64×16 bir LED panel ve topluluğun JavaScript'le yazdığı küçük modüller. Önce o görünümü iPad'de kutu kutu kurdum, o ekran hâlâ duruyor. Sonra fark ettim ki tablet, küçük bir panelin yapamadığı bir şeyi yapabiliyor: sayılar yerine koca bir yer göstermek.</p>

<h2>Uygulama yerine web sayfası</h2>
<p>Güncel Xcode ile iOS 12'ye uygulama yazmak pratik değildi, bu yüzden ana ekrana eklenen bir web sayfası yaptım. Bir Web Worker saniyede sekiz kez 204×153 yuvarlak nokta çiziyor. Framework yok, build adımı yok. Bir günde Claude Code'la yaptım, zaten ekranın en iyi müşterisi de o.</p>

<h2>Mac'ten veri çıkarmak</h2>
<p>iPad, yerel ağda Mac'teki sunucuya hiç ulaşamadı. Bu yüzden şarkı ve durum, ücretsiz bir mesaj servisi olan <a href="https://ntfy.sh">ntfy.sh</a> üzerinden geçiyor. Şarkıyı küçük bir tarayıcı eklentisi, durumu ve biten iş sayısını bir Claude Code hook'u gönderiyor. iPad açık kalan bir bağlantıdan dinliyor, haber yaklaşık yarım saniyede geliyor.</p>
<p>ntfy.sh'de bir kanalın adını bilen herkes onu okuyabilir. Bu yüzden her şey Mac'ten çıkmadan AES-GCM ile şifreleniyor. Servis mesajın ne zaman ve hangi IP adresinden gönderildiğini görüyor, ne yazdığını görmüyor. Yazdıklarım, dosya ve proje adları ise hiç gönderilmiyor.</p>

<h2>Neler ters gitti</h2>
<ul>
<li><strong>Bir canlı yayın mesajları tüketti.</strong> Süresi sürekli uzuyordu, eklentim de her değişikliği bildiriyordu: 20 saniyede bir mesaj. ntfy.sh günde 250 mesaja izin veriyor. Şimdi bütün yayın için iki mesaj gidiyor.</li>
<li><strong>Üç nokta genişliğindeki harfler güzel ama okunmuyor.</strong> Noktaları üç kat küçültüp düzgün harfler çizince düzeldi.</li>
<li><strong>Kayan yazı göz alıyor.</strong> İlk sürümde altta haber bandı gibi akan bir yazı vardı ve dikkat dağıtıyordu. Şimdi tek satır sabit duruyor, on saniyede bir değişiyor.</li>
</ul>

<h2>Dene</h2>
<p><a href="https://elmastahsin.github.io/ipad-led/">Canlı sayfayı</a> herhangi bir tablette aç, saate dokun ve “Canlı manzara”yı seç. Kurulum istemiyor, konum Ankara. Konumu değiştirmek ve şehrin büyümesi için Mac bağlamak <a href="https://github.com/elmastahsin/ipad-led">kodda</a> anlatılıyor.</p>
<p>Masanda gerçek LED istersen DevPixel'e bak. Bu projenin DevPixel'le resmî bir bağı yok.</p>
<p><em>Buradaki görselleri aynı kod, örnek veriyle çizdi.</em></p>
`,
    },
  },
];

export function isPublished(post: BlogPost): boolean {
  return post.status !== "draft";
}

export function localizePost(post: BlogPost, language: "en" | "tr"): BlogPost {
  if (language === "tr" && post.tr) {
    return { ...post, ...post.tr };
  }
  return post;
}
