// ============================================================
// 🛰️ DIAGNÓSTICO GPS - TTGO T-Call v1.4
// Solo prueba el módulo GPS. Sin SIM, sin MQTT, sin nada más.
// Sube este sketch y abre Serial Monitor a 115200 baud.
// Lleva el dispositivo afuera o cerca de una ventana.
// ============================================================

#include <TinyGPS++.h>

// --- Pines GPS (ajusta si tu módulo usa otros) ---
#define GPS_RX  32
#define GPS_TX  33
#define GPS_BAUD 38400

// --- LED para indicar estado visual ---
#define LED_PIN 13  // LED_GPS en tu placa

HardwareSerial SerialGPS(2);
TinyGPSPlus gps;

unsigned long startTime;
unsigned long lastStatusTime = 0;
unsigned long totalChars = 0;
unsigned long lastCharCount = 0;
bool everGotData = false;
bool everGotFix = false;

void setup() {
  Serial.begin(115200);
  delay(500);

  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, LOW);

  Serial.println();
  Serial.println("╔══════════════════════════════════════════╗");
  Serial.println("║   🛰️  DIAGNÓSTICO GPS - RUTA LIMPIA     ║");
  Serial.println("║   Solo GPS. Sin GSM, sin MQTT.           ║");
  Serial.println("║   Lleva el dispositivo AFUERA.            ║");
  Serial.println("╚══════════════════════════════════════════╝");
  Serial.println();

  Serial.printf("[INIT] Abriendo GPS en pines RX=%d TX=%d a %d baud\n", GPS_RX, GPS_TX, GPS_BAUD);
  SerialGPS.begin(GPS_BAUD, SERIAL_8N1, GPS_RX, GPS_TX);
  delay(1000);

  startTime = millis();

  // Intentar diferentes bauds si no recibimos datos
  Serial.println("[INIT] Esperando datos del módulo GPS...\n");
}

void loop() {
  // Leer todos los caracteres disponibles del GPS
  while (SerialGPS.available()) {
    char c = SerialGPS.read();
    gps.encode(c);
    totalChars++;

    if (!everGotData) {
      everGotData = true;
      Serial.println("✅ [GPS] ¡Se recibieron datos del módulo! El GPS NO está quemado.");
      Serial.println("[GPS] Esperando fix de satélites (puede tomar 1-3 min afuera)...\n");
    }
  }

  // Mostrar estado cada 3 segundos
  if (millis() - lastStatusTime >= 3000) {
    lastStatusTime = millis();
    unsigned long elapsed = (millis() - startTime) / 1000;
    unsigned long newChars = totalChars - lastCharCount;
    lastCharCount = totalChars;

    Serial.println("─────────────────────────────────────────");
    Serial.printf("⏱️  Tiempo: %lu seg | Chars recibidos: %lu (+%lu)\n", elapsed, totalChars, newChars);

    if (!everGotData) {
      // No se ha recibido ni un solo carácter
      Serial.println("❌ [GPS] Sin datos del módulo GPS");
      
      if (elapsed > 10) {
        Serial.println("");
        Serial.println("⚠️  ============ POSIBLES PROBLEMAS ============");
        Serial.println("⚠️  1. Verifica que los pines RX/TX son correctos");
        Serial.println("⚠️  2. Prueba cambiar el baud rate (9600, 38400, 115200)");
        Serial.println("⚠️  3. Revisa la conexión física del módulo GPS");
        if (elapsed > 30) {
          Serial.println("");
          Serial.println("🔴 ========================================");
          Serial.println("🔴  30 seg sin datos. El módulo GPS");
          Serial.println("🔴  probablemente está DAÑADO o");
          Serial.println("🔴  desconectado.");
          Serial.println("🔴 ========================================");
        }
      }

      // Parpadeo rápido = sin datos
      digitalWrite(LED_PIN, (millis() / 200) % 2);

    } else if (!gps.location.isValid()) {
      // Recibe datos pero no tiene fix
      Serial.printf("🟡 [GPS] Buscando satélites... sats=%d | hdop=%.2f\n", 
                     gps.satellites.value(), gps.hdop.hdop());
      Serial.printf("   Sentencias procesadas: %lu | Con checksum OK: %lu | Fallidas: %lu\n",
                     gps.sentencesWithFix(), gps.passedChecksum(), gps.failedChecksum());
      
      if (gps.satellites.value() > 0) {
        Serial.printf("   🟢 ¡Detectó %d satélites! Solo falta un poco más para el fix.\n", gps.satellites.value());
      } else if (elapsed > 120) {
        Serial.println("   ⚠️  2 min sin satélites. ¿Estás afuera? ¿Cielo despejado?");
      }

      // Parpadeo lento = buscando
      digitalWrite(LED_PIN, (millis() / 500) % 2);

    } else {
      // ¡Tiene fix!
      if (!everGotFix) {
        everGotFix = true;
        Serial.println("");
        Serial.println("🟢 ════════════════════════════════════════");
        Serial.println("🟢  ¡¡¡ GPS FUNCIONANDO PERFECTAMENTE !!!");
        Serial.println("🟢  El módulo NO está quemado. ✅");
        Serial.println("🟢 ════════════════════════════════════════");
        Serial.println("");
      }

      Serial.printf("🟢 [GPS] FIX OK\n");
      Serial.printf("   📍 Lat: %.6f\n", gps.location.lat());
      Serial.printf("   📍 Lng: %.6f\n", gps.location.lng());
      Serial.printf("   🛰️  Satélites: %d\n", gps.satellites.value());
      Serial.printf("   📏 HDOP: %.2f\n", gps.hdop.hdop());
      Serial.printf("   📐 Altitud: %.1f m\n", gps.altitude.meters());
      Serial.printf("   🏎️  Velocidad: %.1f km/h\n", gps.speed.kmph());
      Serial.printf("   🧭 Curso: %.1f°\n", gps.course.deg());
      Serial.printf("   🕐 Hora UTC: %02d:%02d:%02d\n", gps.time.hour(), gps.time.minute(), gps.time.second());
      Serial.printf("   📅 Fecha: %02d/%02d/%04d\n", gps.date.day(), gps.date.month(), gps.date.year());
      Serial.printf("   ⏳ Age: %lu ms\n", gps.location.age());

      // LED fijo = fix OK
      digitalWrite(LED_PIN, HIGH);
    }

    // Resumen del veredicto
    Serial.println("");
    if (elapsed >= 10) {
      if (!everGotData) {
        Serial.println("📋 VEREDICTO: ❌ Sin comunicación con GPS");
      } else if (!gps.location.isValid() && gps.satellites.value() == 0 && elapsed > 180) {
        Serial.println("📋 VEREDICTO: ⚠️  GPS responde pero no detecta satélites (¿antena dañada?)");
      } else if (!gps.location.isValid()) {
        Serial.println("📋 VEREDICTO: 🟡 GPS vivo, buscando fix... (espera afuera)");
      } else {
        Serial.println("📋 VEREDICTO: ✅ GPS 100% FUNCIONAL");
      }
    }
    Serial.println("─────────────────────────────────────────\n");
  }

  // Cada 30 seg, mostrar datos crudos NMEA para debug
  static unsigned long lastRawTime = 0;
  if (millis() - lastRawTime >= 30000 && everGotData) {
    lastRawTime = millis();
    Serial.println("[RAW] Mostrando 2 seg de datos NMEA crudos:");
    unsigned long rawStart = millis();
    while (millis() - rawStart < 2000) {
      if (SerialGPS.available()) {
        Serial.write(SerialGPS.read());
      }
    }
    Serial.println("\n[RAW] Fin de datos crudos.\n");
  }
}
