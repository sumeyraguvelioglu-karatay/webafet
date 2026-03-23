# SWOT Analizi - Afet Sonrası İzleme Sistemi

## Güçlü Yönler

- Harita tabanlı arayüz ile saha bilgisinin hızlı yorumlanması sağlanır.
- Çok kullanıcılı yapı sayesinde eş zamanlı veri girişi yapılabilir.
- Açık kaynak teknolojiler kullanıldığı için lisans maliyeti düşüktür.
- PostGIS ve GeoServer sayesinde standart CBS altyapısı ile uyumludur.
- WFS/WMS desteği sayesinde farklı sistemlerle veri paylaşımı yapılabilir.

## Zayıf Yönler

- Demo sürümünde ileri düzey yetkilendirme ve audit log mekanizması sınırlıdır.
- Offline senkronizasyon mantığı temel seviyededir.
- Veri doğruluğu, kullanıcıların saha girişi kalitesine bağlıdır.
- Yüksek eşzamanlı kullanım için performans testi yapılmamıştır.

## Fırsatlar

- Mobil uygulama ile saha ekiplerine genişletilebilir.
- Drone görüntüleri ve otomatik hasar tespiti ile entegre edilebilir.
- Belediyeler, AFAD benzeri kurumlar ve üniversiteler için uyarlanabilir.
- Karar destek sistemleri ve raporlama panelleri eklenebilir.

## Tehditler

- İnternet veya enerji kesintileri veri akışını etkileyebilir.
- Yanlış veya kötü niyetli veri girişi analiz sonuçlarını bozabilir.
- Harita servislerinin dış bağımlılığı erişim sorunlarına neden olabilir.
- Üretim ortamında siber güvenlik riskleri mutlaka ayrıca ele alınmalıdır.
