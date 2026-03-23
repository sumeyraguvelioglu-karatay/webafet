# GeoServer Kurulum ve Entegrasyon Notları

## 1. GeoServer'a giriş

- Adres: `http://localhost:8080/geoserver`
- Kullanıcı: `admin`
- Şifre: `geoserver`

## 2. Workspace oluştur

- Name: `afet`
- Namespace URI: `http://localhost/afet`

## 3. PostGIS datastore ekle

### Connection bilgileri
- host: `db`
- port: `5432`
- database: `afetdb`
- schema: `public`
- user: `postgres`
- password: `postgres`
- dbtype: `postgis`

## 4. Publish edilecek katmanlar

- `observations_points`
- `observations_lines`
- `observations_polygons`

Her katmanda `Compute from data` ve `Compute from native bounds` işlemlerini çalıştır.

## 5. Test endpoint’leri

### WMS GetCapabilities
```text
http://localhost:8080/geoserver/afet/wms?service=WMS&request=GetCapabilities
```

### WFS GetCapabilities
```text
http://localhost:8080/geoserver/afet/wfs?service=WFS&request=GetCapabilities
```

### Nokta katmanı GeoJSON
```text
http://localhost:8080/geoserver/afet/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=afet:observations_points&outputFormat=application/json
```

## 6. Uygulamaya WFS katmanı ekleme

İstersen frontend içinde ayrıca doğrudan GeoServer WFS çağrısı yapan bir katman daha ekleyebilirsin. Bu teslimde backend üzerinden veri gösterimi hazırdır; GeoServer entegrasyonu ise servis katmanı olarak ayrıca ayağa kalkmaktadır.
