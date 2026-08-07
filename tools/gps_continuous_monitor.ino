// ============================================================
// 🛰️ MONITOR DE GPS EN TIEMPO REAL - TTGO T-Call v1.4
// Muestra continuamente el estado de recepción, satélites,
// coordenadas, altitud, precisión (HDOP) y horario UTC.
// ============================================================

#include <TinyGPS++.h>

// --- Pines GPS TTGO T-Call v1.4 ---
#define GPS_RX   32
#define GPS_TX   33
#define GPS_BAUD 9600    // Baudrate estándar para NEO-6M / GPS UART
#define LED_GPS  13      // LED indicador de estado GPS

HardwareSerial SerialGPS(2);
TinyGPSPlus gps;

unsigned long lastPrint = 0;
const unsigned long PRINT_INTERVAL = 2000; // Muestra datos cada 2 segundos

unsigned long totalCharsReceived = 0;
bool everReceivedBytes = false;

void setup() {
  Serial.begin(115200);
  delay(500);

  pinMode(LED_GPS, OUTPUT);
  digitalWrite(LED_GPS, LOW);

  Serial.println();
  Serial.println("╔══════════════════════════════════════════════════════════╗");
  Serial.println("║   🛰️ MONITOR DE GPS EN TIEMPO REAL                       ║");
  Serial.println("║   Sube este programa y coloca el dispositivo al aire libre  ║");
  Serial.println("╚══════════════════════════════════════════════════════════╝");
  Serial.println();

  Serial.printf("[INIT] Inicializando puerto SerialGPS en pines RX=%d, TX=%d a %d baud...\n", GPS_RX, GPS_TX, GPS_BAUD);
  SerialGPS.begin(GPS_BAUD, SERIAL_8N1, GPS_RX, GPS_TX);
  delay(1000);

  Serial.println("[INIT] Esperando comunicación del módulo GPS...\n");
  Serial.println("───────────────────────────────────────────────────────────────────────────────────────────────────");
  Serial.println(" TIEMPO  │ MÓDULO UART │ SATS │   HDOP  │ ESTADO FIX │    LATITUD    │   LONGITUD    │ HORA UTC ");
  Serial.println("───────────────────────────────────────────────────────────────────────────────────────────────────");
}

void loop() {
  // 1. Leer datos del puerto serie del GPS
  while (SerialGPS.available()) {
    char c = SerialGPS.read();
    gps.encode(c);
    totalCharsReceived++;
    if (!everReceivedBytes) {
      everReceivedBytes = true;
    }
  }

  // 2. Imprimir diagnóstico cada 2 segundos
  if (millis() - lastPrint >= PRINT_INTERVAL) {
    lastPrint = millis();

    unsigned long seg = millis() / 1000;
    String tiempoStr;
    char tBuffer[12];
    snprintf(tBuffer, sizeof(tBuffer), "%02lu:%02lu:%02lu", (seg / 3600) % 24, (seg / 60) % 60, seg % 60);
    tiempoStr = String(tBuffer);

    // Estado UART
    String uartStatus = everReceivedBytes ? "✅ Recibiendo" : "❌ Sin Datos ";

    // Satélites y HDOP
    int sats = gps.satellites.value();
    double hdop = gps.hdop.hdop();

    // Estado del FIX
    bool tieneFix = gps.location.isValid() && gps.location.age() < 2500;
    String fixStatus;
    if (tieneFix) {
      fixStatus = "🟢 FIX VÁLIDO ";
    } else if (sats > 0) {
      fixStatus = "🟡 Enlazando..";
    } else {
      fixStatus = "🔴 Buscando... ";
    }

    // Coordenadas
    char latBuf[16] = "---.──────";
    char lngBuf[16] = "---.──────";
    if (tieneFix) {
      snprintf(latBuf, sizeof(latBuf), "%.6f", gps.location.lat());
      snprintf(lngBuf, sizeof(lngBuf), "%.6f", gps.location.lng());
    }

    // Hora UTC
    char timeBuf[12] = "--:--:--";
    if (gps.time.isValid()) {
      snprintf(timeBuf, sizeof(timeBuf), "%02d:%02d:%02d", gps.time.hour(), gps.time.minute(), gps.time.second());
    }

    // Imprimir fila estilizada
    Serial.printf(" %s │ %s │  %2d  │ %7.2f │ %s │ %13s │ %13s │ %s\n",
                  tiempoStr.c_str(),
                  uartStatus.c_str(),
                  sats,
                  hdop,
                  fixStatus.c_str(),
                  latBuf,
                  lngBuf,
                  timeBuf);

    // 3. Indicador LED visual (Pin 13)
    if (tieneFix) {
      digitalWrite(LED_GPS, HIGH); // Encendido fijo = FIX GPS VÁLIDO ✅
    } else if (everReceivedBytes) {
      digitalWrite(LED_GPS, (millis() / 500) % 2); // Parpadeo lento = Recibe datos, buscando FIX
    } else {
      digitalWrite(LED_GPS, (millis() / 150) % 2); // Parpadeo rápido = Error, sin bytes del módulo
    }
  }
}
