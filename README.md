# 💧 Su Sipariş — Su Bayisi Sipariş ve Muhasebe Uygulaması

Bir su bayisinin günlük siparişlerini, teslimatlarını, müşterilerini ve kasasını tek ekrandan yönetmesi için tasarlanmış mobil uygulama.
Web teknolojileriyle yazıldı ve Capacitor ile Android uygulamasına dönüştürüldü.

> 📱 APK / demo: _[link ekle]_ · 📸 Ekran görüntüleri aşağıda

## Özellikler

- **Aktif siparişler:** müşteri, adres, saat ve ürün bilgisiyle sipariş kartları
- **Toplu sipariş ekleme:** tek müşteri veya aynı anda birden çok sipariş
- **Ödeme onayı ve teslim edilenler listesi**
- **Kasa ekranı:** günlük / haftalık / aylık ciro, nakit / kart dağılımı ve veresiye listesi
- **Müşteri rehberi**
- **Ayarlar:** ürün fiyatlarını düzenleme ve tek dokunuşla toplu zam (+₺5 / +₺10 / +₺15)
- Siparişler cihazda saklanır (localStorage), internet gerekmez

> Durum: sipariş akışı çalışıyor; kasa ve müşteri ekranları şimdilik örnek veriyle. Sıradaki adım bu ekranları gerçek sipariş verisine bağlamak.

## Kullanılan teknolojiler

React · TypeScript · Vite · Tailwind CSS · shadcn/ui · React Router · Capacitor (Android)

## Ekran görüntüleri

| Siparişler | Kasa | Ayarlar |
| --- | --- | --- |
| ![](docs/siparisler.png) | ![](docs/kasa.png) | ![](docs/ayarlar.png) |

## Kurulum

```bash
npm install
npm run dev            # tarayıcıda çalıştır
npm run build
npx cap sync android   # Android projesini güncelle
npx cap open android   # Android Studio'da aç
```

## Süreç

Arayüzün ilk taslağını Figma'da hazırladım, ardından sipariş, ödeme, muhasebe ve ayarlar mantığını TypeScript ile yazdım.
Arayüz bileşenleri [shadcn/ui](https://ui.shadcn.com/) (MIT) kullanır.

---

Geliştiren: **Recep Can Uygun** · [rcuygun.art](https://rcuygun.art)
