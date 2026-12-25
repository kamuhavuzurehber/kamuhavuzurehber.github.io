# KamuHavuzu Rehber

Kamu mesleklerine yönelik bağımsız bilgilendirme ve kariyer rehberi.

## Site yapısı
- `index.html`: Ana sayfa, meslek keşif alanı ve site içi arama
- `stil.css`: Mobil öncelikli tasarım sistemi; ana sayfa ve içerik sayfalarının ortak stilleri
- `uygulama.js`: Mobil menü, tema tercihi, site içi arama ve kişisel yol haritası işlevleri
- `arama.json`: Rehber sayfalarının aranabilir içerik dizini
- `polis/`: Polislik, PMYO, POMEM, sınava hazırlık ve sık sorulan sorular
- `yol-haritasi/`: Kullanıcının kendi cihazında saklanan kontrol listesi

## Yayın
GitHub Pages üzerinden statik site olarak yayımlanır. Repository Settings → Pages bölümünde `main` dalı ve `/ (root)` seçili olmalıdır.

## İçerik ilkeleri
- Site resmî kurum değildir; başvuru almaz ve işe giriş garantisi vermez.
- Başvuru şartları, tarihler, puanlar ve kontenjanlar dönemsel olarak değişebilir.
- Başvuru öncesinde ilgili kurumun güncel duyurusu ve kılavuzu esas alınmalıdır.
- Geçmiş dönem verileri güncel koşul gibi sunulmamalıdır.
- Her yeni meslek rehberi ilgili kurumun güncel mevzuatı ve resmî kaynakları kontrol edilerek hazırlanmalıdır.

## Güvenlik sınırı
Bu depo yalnızca tarayıcıda sunulması gereken statik dosyaları içerir. Gizli anahtarlar, parolalar, kişisel veriler veya sunucu tarafı yetkili kod burada tutulmamalıdır. Backend ve özel otomasyonlar ayrı özel depoda geliştirilmelidir.
