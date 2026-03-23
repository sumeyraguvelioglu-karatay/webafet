# Teslim Notları

Bu paket, proje dokümanındaki maddeleri karşılayacak şekilde hazırlanmıştır.

## Gereksinim eşleştirmesi

1. **Afet olayı seçimi**
   - Sistem deprem sonrası saha izleme senaryosu ile yapılandırılmıştır.

2. **Drone/uydu görüntüsü ve çizgi-poligon katmanları**
   - Harita üzerinde uydu altlığı vardır.
   - Seed veri içinde çizgi ve poligon katmanları mevcuttur.
   - Kullanıcı çizim araçları ile yeni çizgi/poligon ekleyebilir.

3. **Yerel sunucuda ayağa kaldırma**
   - Docker Compose ile local ortamda çalışır.
   - İstenirse AWS’ye taşınabilir.

4. **Kullanıcılar**
   - 1 süpervizör, 3 uzman seed olarak eklenmiştir.

5. **Veri girişi**
   - Süpervizör olay türü ekleyebilir.
   - Her uzman için en az 5 nokta veri seed içinde hazırlanmıştır.

6. **GeoServer ve WFS**
   - GeoServer servisi docker-compose içinde vardır.
   - PostGIS datastore bağlanıp WFS yayını açılabilir.

7. **SWOT analizi**
   - `docs/swot_analizi.md` dosyası hazırlanmıştır.

8. **Ek çalışma - offline senkronizasyon**
   - Frontend tarafında temel offline kuyruk mantığı bulunmaktadır.
