# Afet Sonrası İzleme Sistemi - Web CBS Projesi

Bu proje, Web CBS Sertifika Programı kapsamındaki proje maddelerini karşılamak için hazırlanmış **uçtan uca bir demo uygulamadır**. Amaç, seçilen afet olayı için çok kullanıcılı bir harita tabanlı izleme sistemi sunmaktır.

## Karşılanan gereksinimler

- Afet olayı bazlı çalışma alanı
- Drone/uydu görüntüsü kullanımı için altlık desteği
- Nokta, çizgi ve poligon veri girişi
- PostGIS üzerinde geometrik veri saklama
- GeoServer entegrasyonu
- WFS/WMS ile coğrafi veri yayını
- Süpervizör ve uzman kullanıcı rolleri
- En az 3 uzman ve 1 süpervizör seed verisi
- Süpervizör için olay türü yönetimi
- Her uzman için örnek 5 nokta veri
- SWOT analizi dokümanı
- Bonus: offline kuyruk ve senkronizasyon mantığı

## Senaryo

Bu örnek uygulama için afet olayı olarak **deprem sonrası saha izleme** seçilmiştir.

### Örnek olay türleri
- Faydalı: Açık Toplanma Alanı, Acil Yardım Noktası
- Faydasız: Yıkık Bina, Kapalı Yol, Enkaz

## Mimari

- **Frontend:** React + Vite + Leaflet
- **Backend:** Node.js + Express
- **Veritabanı:** PostgreSQL + PostGIS
- **Harita Servisi:** GeoServer
- **Kimlik Doğrulama:** JWT
- **Orkestrasyon:** Docker Compose

## Klasör yapısı

```text
afet-izleme-projesi/
  backend/                  # REST API
  frontend/                 # React web uygulaması
  db/                       # SQL şema ve örnek veriler
  docs/                     # SWOT, teslim notları, geoserver rehberi
  docker-compose.yml        # Tüm servisler
  .env.example              # Ortam değişkenleri örneği
```

## Hızlı başlatma

### 1) Ortam değişkenlerini hazırla

Kök dizinde `.env` oluştur:

```env
POSTGRES_DB=afetdb
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
JWT_SECRET=super-secret-key
VITE_API_URL=http://localhost:3001/api
```

### 2) Sistemi ayağa kaldır

```bash
docker compose up --build
```

### 3) Uygulama adresleri

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001/api
- GeoServer: http://localhost:8080/geoserver
- Postgres: localhost:5432

## Örnek kullanıcılar

### Süpervizör
- e-posta: `supervisor@hacettepe.edu.tr`
- şifre: `123456`

### Uzmanlar
- `uzman1@example.com` / `123456`
- `uzman2@example.com` / `123456`
- `uzman3@example.com` / `123456`

## GeoServer entegrasyonu

Ayrıntılı adımlar `docs/geoserver_kurulum.md` içindedir. Kısa akış:

1. GeoServer'a giriş yap
2. PostGIS veri kaynağı ekle
3. `public` şemasındaki tabloları publish et:
   - observations_points
   - observations_lines
   - observations_polygons
4. WMS ve WFS endpoint’lerini kullan

### Örnek WFS çağrısı

```text
http://localhost:8080/geoserver/afet/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=afet:observations_points&outputFormat=application/json
```

## Offline çalışma mantığı

Frontend tarafında çevrimdışı veri girişi için basit bir IndexedDB/localStorage kuyruk mekanizması eklenmiştir.

- bağlantı yoksa veri `offlineQueue` içinde tutulur
- bağlantı geldiğinde `syncPendingItems()` ile API’ye gönderilir

Bu kısım demo seviyesindedir ve ek çalışma maddesini göstermek için yeterlidir.

## Proje sunumunda gösterebileceğin akış

1. Süpervizör giriş yapar
2. Olay türü ekler
3. Uzman kullanıcılarla giriş yapılır
4. Harita üzerinde nokta eklenir
5. Çizgi ve poligon oluşturulur
6. Katmanlar görüntülenir
7. GeoServer WFS çağrısı gösterilir
8. SWOT analizi sunulur

## Notlar

- Çizim aracı olarak Leaflet Draw kullanılmıştır.
- PostGIS tarafında geometri kolonları EPSG:4326 olarak tutulur.
- Bu proje eğitim/demonstrasyon odaklıdır; üretim ortamı için ek güvenlik ve yetkilendirme sertleştirmeleri gerekir.
