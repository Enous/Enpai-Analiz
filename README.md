# Açık Kaynak Analiz Uygulaması

<p align="center">
  <img src="assets/showcase.png" width="100%" alt="Showcase" />
</p>

**Enpai-Dev Analiz**, bilgisayardaki dağınık dosyaları (indirilenler, masaüstü vb.) tek tıkla toparlayan bir dosya düzenleyici. Kendi işimi kolaylaştırmak için yaptım, arayüzü sade ve kullanımı oldukça basit.

## ✨ Ne İşe Yarıyor?

- 🌌 **Sade Tasarım:** Koyu renkli, göz yormayan basit bir arayüzü var. Arka planda da ufak bir kar efekti ekledim.
- 📂 **Hızlı Düzenleme:** İstediğin klasörü seçiyorsun, içindeki dosyaları (oyun, kod, medya vb. diye) otomatik ayırıyor.
- 🚀 **Taşıma ve Kopyalama:** Dosyaları ister tamamen başka bir yere taşıyabiliyor, istersen de sadece kopyalarını alabiliyorsun.

## 🚧 Nasıl Yaptım? (Geliştirme Aşamaları)

1. İlk başta dosyaları taşımak için ufak bir **Python** scripti yazarak mantığı kurdum.
2. Sadece terminalden kullanmak sıkıcı gelince bunu **Electron.js** ile masaüstü uygulamasına çevirdim.
3. Arayüzü tasarlarken koyu renkler kullanıp arka plana hoşuma giden basit animasyonlar ekledim.
4. Ön yüz ile arka planın sorunsuz haberleşmesi için IPC (Electron haberleşme kanalları) bağlantılarını kurdum.
5. Kodları biraz daha toparlayıp açık kaynak olarak buraya yükledim.

## 🛠️ Kurulum

1. Depoyu klonlayın:
   ```bash
   git clone https://github.com/Enous/Enpai-Analiz.git
   ```
2. Proje klasörüne girip bağımlılıkları kurun:
   ```bash
   cd Enpai-Analiz
   npm install
   ```
3. Uygulamayı başlatın:
   ```bash
   npm start
   ```

## Kullanım

Windows’ta **`run.bat`** dosyasına çift tıklayın. Node.js ve npm gerekir. Gerekli paketler ilk açılışta kurulur ve sonraki açılışlarda kullanılır. Paketleri elle kurmak veya onarmak için `kurulum.bat` dosyasını çalıştırabilirsiniz.

1. **Kaynak → Seç** ile düzenleyeceğiniz klasörü seçin. Uygulama bu klasörün doğrudan içindeki dosyaları tarar.
2. **Hedef → Seç** ile çıktı klasörünü seçin. Örneğin hedef Masaüstü ise PDF dosyaları `Masaüstü/Enpai-Dev Analiz/Belgeler` altına gider.
3. **Kopyala** dosyaların birer kopyasını çıkarır. **Taşı** başarılı işlemlerde dosyaları kaynaktan hedefe alır.
4. **Dosyaları Analiz Et** ile kategorileri görün, ardından **Onayla ve Başlat** düğmesine basın.

Hedefte aynı adlı bir dosya varsa mevcut dosya korunur. İşlem sonunda tamamlanan ve işlenemeyen dosyaların sayısı gösterilir.

[Kullanım kılavuzu](Kullanim_Kilavuzu.txt) · [Gereksinimler](Gereksinimler.txt) · [Arayüz ekran görüntüsü](assets/showcase.png) · [Tanıtım videosu](kucukvideo.mp4)

---

Developed with 💜 by [Enous](https://github.com/Enous)
