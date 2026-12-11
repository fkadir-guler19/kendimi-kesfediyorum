# Kendimi Keşfediyorum — tiiny.host Yayınlama Rehberi

Bu proje **tiiny.host** üzerinde ek bir sunucu veya veritabanı gerektirmeden doğrudan statik web sitesi olarak çalışacak şekilde yapılandırılmıştır.

## Hazır Klasör ve Paket Yapısı

- `tiiny-host/kendimi-kesfediyorum-tiiny.zip`: Doğrudan **tiiny.host** yükleme alanına sürükleyip bırakabileceğiniz hazır ZIP paketi.
- `tiiny-host/site/`: ZIP paketinin içindeki açılmış statik site dosyaları (`index.html`, `404.html`, `favicon.ico` ve paketlenmiş `assets/` klasörü).
- `dist/`: Standart Vite üretim çıktısı.

## Yapılan Uyumluluk Düzenlemeleri

1. **Göreli Dosya Yolları (`base: './'`)**: `vite.config.ts` içinde tüm JS, CSS ve görsel yolları göreli hâle getirildi; alt klasör veya özel alan adı fark etmeksizin sorunsuz açılır.
2. **Görsellerin Paketlenmesi**: Kapak ve hikâye görselleri doğrudan Vite paketine (`assets/`) dahil edildi; harici veya kırık dosya yolu riski kaldırıldı.
3. **Favicon ve 404 Desteği**: `./favicon.ico` bağlantısı eklendi ve yanlış alt yollar için `404.html` yedek sayfası oluşturuldu.
4. **Tam İstemci Taraflı Çalışma**: Tüm envanter, puanlama, PIN güvenliği ve kayıt saklama (`localStorage`) doğrudan kullanıcının tarayıcısında çalışır; sunucu API'si gerektirmez.

## tiiny.host Üzerinde Yayınlama Adımları

1. [https://tiiny.host](https://tiiny.host) adresine gidin.
2. **Link-name** alanına istediğiniz alt alan adını yazın (ör. `kendimikesfediyorum`).
3. Dosya yükleme alanına `tiiny-host/kendimi-kesfediyorum-tiiny.zip` dosyasını sürükleyip bırakın (veya seçin).
4. **Publish / Launch** düğmesine tıklayın; siteniz birkaç saniye içinde `https://secilen-ad.tiiny.site` adresinde yayına alınacaktır.

## Kodda Değişiklik Yaparsanız

Projede güncelleme yaptıktan sonra tiiny.host paketini yeniden üretmek için:

```bash
npm run build:tiiny
```

Bu komut `dist/`, `tiiny-host/site/` ve `tiiny-host/kendimi-kesfediyorum-tiiny.zip` çıktılarının tamamını otomatik olarak yeniler.
