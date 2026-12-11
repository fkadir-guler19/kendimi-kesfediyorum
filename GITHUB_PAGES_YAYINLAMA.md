# Kendimi Keşfediyorum — GitHub Pages ile Ücretsiz Yayınlama Rehberi

Bu ortamda kişisel GitHub hesabınıza doğrudan erişim ve gönderim (`git push`) yetkisi bulunmadığı için siteniz otomatik olarak yayınlanamadı; ancak deponuzu GitHub'a yüklediğiniz anda ücretsiz yayınlayacak **GitHub Actions** kurulumu hazırlandı (`.github/workflows/deploy-pages.yml`).

## Adım Adım Ücretsiz Yayınlama

1. **Projeyi İndirin ve GitHub'a Yükleyin**
   - AI Studio sağ üst menüsünden projeyi indirin (**Download**) veya GitHub'a aktarın (**Export to GitHub**).
   - Manuel yüklüyorsanız GitHub'da yeni bir depo oluşturup dosyaları `main` dalına gönderin:
     ```bash
     git init
     git add .
     git commit -m "Ilk yayin"
     git branch -M main
     git remote add origin https://github.com/KULLANICI_ADINIZ/DEPO_ADINIZ.git
     git push -u origin main
     ```

2. **GitHub Pages Ayarını Açın**
   - GitHub deponuzda **Settings → Pages** bölümüne gidin.
   - **Build and deployment → Source** seçeneğini **GitHub Actions** olarak değiştirin.

3. **Canlı Bağlantıyı Açın**
   - **Actions** sekmesinde **GitHub Pages Yayinla** iş akışının yeşil onay almasını bekleyin (yaklaşık 1 dakika).
   - Siteniz ücretsiz olarak `https://KULLANICI_ADINIZ.github.io/DEPO_ADINIZ/` adresinde yayına alınacaktır.
