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

## 🇬🇧 English

**Water Orders** is a mobile app for a water distributor to manage daily orders, deliveries, customers and the cash register from one screen.
Built with web technologies and packaged as an Android app with Capacitor.

**Features:** active order cards with customer, address, time and items · single or bulk order entry · payment confirmation and delivered list · cash screen with daily/weekly/monthly revenue, cash/card split and credit list · customer directory · price settings with one-tap bulk price increase · offline storage (localStorage).

**Status:** the order flow works end to end; cash and customer screens currently use sample data and will be wired to real order data next.

**Tech:** React · TypeScript · Vite · Tailwind CSS · shadcn/ui · React Router · Capacitor (Android)

---

Geliştiren: **Recep Can Uygun** · [rcuygun.art](https://rcuygun.art)
