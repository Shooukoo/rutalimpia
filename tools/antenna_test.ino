// ============================================================
// 📡 TEST DE ANTENA GPS - TTGO T-Call v1.4
// Muestra CADA satélite detectado y su señal (SNR).
// Si la antena funciona, verás satélites con señal > 0.
// Si está quemada/desconectada, verás 0 satélites.
//
// ⚠️ HAZLO AFUERA o junto a ventana con vista al cielo.
// ============================================================

#include <TinyGPS++.h>

#define GPS_RX   32
#define GPS_TX   33
#define GPS_BAUD 38400
#define LED_PIN  13

HardwareSerial SerialGPS(2);
TinyGPSPlus gps;

unsigned long startTime;
unsigned long lastPrintTime = 0;
unsigned long totalChars = 0;

// Almacenar info de satélites manualmente desde GPGSV
// TinyGPS++ no da SNR, así que parseamos GPGSV nosotros
struct SatInfo {
  int prn;      // ID del satélite
  int elevation;
  int azimuth;
  int snr;      // Señal (0 = no captado, >30 = buena)
  bool active;
};

#define MAX_SATS 32
SatInfo sats[MAX_SATS];
int satCount = 0;

// Buffer para parsear NMEA manualmente
char nmeaBuf[256];
int nmeaIdx = 0;
bool inSentence = false;

void parseGPGSV(const char* sentence);
void printAntennaReport();

void setup() {
  Serial.begin(115200);
  delay(500);

  pinMode(LED_PIN, OUTPUT);

  Serial.println();
  Serial.println("╔══════════════════════════════════════════╗");
  Serial.println("║   📡 TEST DE ANTENA GPS                  ║");
  Serial.println("║   Muestra satélites y señal (SNR)        ║");
  Serial.println("║   Lleva el dispositivo AFUERA             ║");
  Serial.println("╚══════════════════════════════════════════╝");
  Serial.println();

  SerialGPS.begin(GPS_BAUD, SERIAL_8N1, GPS_RX, GPS_TX);
  startTime = millis();

  // Limpiar array de satélites
  memset(sats, 0, sizeof(sats));

  Serial.println("[INIT] Esperando datos del GPS...\n");
}

void loop() {
  // Leer datos del GPS
  while (SerialGPS.available()) {
    char c = SerialGPS.read();
    totalChars++;

    // Alimentar TinyGPS++ para fix
    gps.encode(c);

    // Parsear NMEA manualmente para extraer GPGSV (info de satélites con SNR)
    if (c == '$') {
      inSentence = true;
      nmeaIdx = 0;
    }
    if (inSentence) {
      if (nmeaIdx < 255) {
        nmeaBuf[nmeaIdx++] = c;
      }
      if (c == '\n' || c == '\r') {
        nmeaBuf[nmeaIdx] = '\0';
        inSentence = false;

        // Buscar sentencias GPGSV o GNGSV (info de satélites)
        if (strstr(nmeaBuf, "GSV,") != NULL) {
          parseGPGSV(nmeaBuf);
        }
      }
    }
  }

  // Imprimir reporte cada 5 segundos
  if (millis() - lastPrintTime >= 5000) {
    lastPrintTime = millis();
    printAntennaReport();
  }
}

// Parsear sentencia $GPGSV para extraer satélites y SNR
void parseGPGSV(const char* sentence) {
  // Formato: $GPGSV,numMsg,msgNum,totalSats, [prn,elev,azim,snr], [...], ...*cs
  // Ejemplo: $GPGSV,3,1,12,01,45,090,38,03,20,180,30,06,70,310,42,09,15,045,25*7A

  char buf[256];
  strncpy(buf, sentence, 255);
  buf[255] = '\0';

  char* fields[25];
  int fieldCount = 0;
  char* p = buf;

  // Separar por comas
  fields[fieldCount++] = p;
  while (*p && fieldCount < 25) {
    if (*p == ',' || *p == '*') {
      *p = '\0';
      p++;
      fields[fieldCount++] = p;
    } else {
      p++;
    }
  }

  if (fieldCount < 4) return;

  int msgNum = atoi(fields[2]);

  // Si es el primer mensaje, limpiar la lista
  if (msgNum == 1) {
    satCount = 0;
    memset(sats, 0, sizeof(sats));
  }

  // Cada satélite usa 4 campos: PRN, elevación, azimut, SNR
  // Empiezan en el campo 4 (índice 4)
  for (int i = 4; i + 3 < fieldCount && satCount < MAX_SATS; i += 4) {
    int prn = atoi(fields[i]);
    if (prn == 0) continue;

    sats[satCount].prn = prn;
    sats[satCount].elevation = atoi(fields[i + 1]);
    sats[satCount].azimuth = atoi(fields[i + 2]);
    sats[satCount].snr = (strlen(fields[i + 3]) > 0) ? atoi(fields[i + 3]) : 0;
    sats[satCount].active = true;
    satCount++;
  }
}

void printAntennaReport() {
  unsigned long elapsed = (millis() - startTime) / 1000;

  Serial.println("══════════════════════════════════════════════════");
  Serial.printf("📡 REPORTE DE ANTENA | Tiempo: %lu seg | Bytes: %lu\n", elapsed, totalChars);
  Serial.println("══════════════════════════════════════════════════");

  if (totalChars == 0) {
    Serial.println("❌ No se reciben datos del módulo GPS");
    Serial.println("   → Revisa conexiones de pines RX/TX");
    Serial.println("   → El módulo puede estar quemado o sin alimentación");
    digitalWrite(LED_PIN, (millis() / 150) % 2);  // Parpadeo rápido
    Serial.println("══════════════════════════════════════════════════\n");
    return;
  }

  // Contar satélites con señal
  int satsConSignal = 0;
  int satsDetectados = 0;
  int mejorSNR = 0;
  int sumaSNR = 0;

  for (int i = 0; i < satCount; i++) {
    if (sats[i].active) {
      satsDetectados++;
      if (sats[i].snr > 0) {
        satsConSignal++;
        sumaSNR += sats[i].snr;
        if (sats[i].snr > mejorSNR) {
          mejorSNR = sats[i].snr;
        }
      }
    }
  }

  Serial.printf("🛰️  Satélites detectados: %d | Con señal: %d\n", satsDetectados, satsConSignal);
  Serial.println();

  if (satCount > 0) {
    // Tabla de satélites
    Serial.println("  SAT  │ ELEV │ AZIM │  SNR  │ SEÑAL");
    Serial.println("───────┼──────┼──────┼───────┼────────────────────");

    for (int i = 0; i < satCount; i++) {
      if (!sats[i].active) continue;

      // Barra visual de señal
      char barra[21] = "";
      int barLen = sats[i].snr / 3;  // Max ~15 bloques
      if (barLen > 20) barLen = 20;
      for (int b = 0; b < barLen; b++) barra[b] = '#';
      barra[barLen] = '\0';

      const char* calidad;
      if (sats[i].snr == 0)       calidad = "---";
      else if (sats[i].snr < 15)  calidad = "Débil";
      else if (sats[i].snr < 25)  calidad = "Regular";
      else if (sats[i].snr < 35)  calidad = "Buena";
      else                        calidad = "Excelente";

      Serial.printf("  #%02d  │ %3d° │ %3d° │  %3d  │ %s %s\n",
                     sats[i].prn, sats[i].elevation, sats[i].azimuth,
                     sats[i].snr, barra, calidad);
    }
    Serial.println();
  }

  // Fix status de TinyGPS++
  if (gps.location.isValid()) {
    Serial.printf("📍 FIX: lat=%.6f lng=%.6f sats=%d hdop=%.2f\n",
                   gps.location.lat(), gps.location.lng(),
                   gps.satellites.value(), gps.hdop.hdop());
  }

  // ============ VEREDICTO DE LA ANTENA ============
  Serial.println();
  Serial.println("┌──────────────────────────────────────────┐");

  if (satsConSignal == 0 && elapsed < 30) {
    Serial.println("│ 🟡 VEREDICTO: Esperando... (< 30 seg)   │");
    Serial.println("│    Lleva el dispositivo AFUERA           │");
    digitalWrite(LED_PIN, (millis() / 500) % 2);

  } else if (satsConSignal == 0 && elapsed >= 30 && elapsed < 120) {
    Serial.println("│ 🟠 VEREDICTO: Sin satélites aún          │");
    Serial.println("│    ¿Estás afuera con vista al cielo?     │");
    Serial.println("│    Revisa conexión del cable de antena    │");
    digitalWrite(LED_PIN, (millis() / 300) % 2);

  } else if (satsConSignal == 0 && elapsed >= 120) {
    Serial.println("│ 🔴 VEREDICTO: ANTENA PROBABLE DAÑADA     │");
    Serial.println("│    2+ min afuera y 0 satélites con SNR   │");
    Serial.println("│    → Cable de antena desconectado         │");
    Serial.println("│    → Antena quemada / rota                │");
    Serial.println("│    → Conector U.FL suelto                 │");
    digitalWrite(LED_PIN, LOW);

  } else if (satsConSignal > 0 && mejorSNR < 20) {
    Serial.printf("│ 🟡 VEREDICTO: ANTENA DÉBIL (SNR max %d)   \n", mejorSNR);
    Serial.println("│    Capta satélites pero con señal baja   │");
    Serial.println("│    → Antena parcialmente dañada           │");
    Serial.println("│    → Mala ubicación / obstrucciones       │");
    Serial.println("│    → Conector U.FL mal asentado           │");
    digitalWrite(LED_PIN, (millis() / 1000) % 2);

  } else if (satsConSignal >= 1 && mejorSNR >= 20) {
    Serial.println("│ 🟢 VEREDICTO: ANTENA FUNCIONANDO ✅      │");
    Serial.printf("│    %d sats con señal | Mejor SNR: %d      \n", satsConSignal, mejorSNR);
    if (mejorSNR >= 35) {
      Serial.println("│    📶 Señal EXCELENTE                    │");
    } else if (mejorSNR >= 25) {
      Serial.println("│    📶 Señal BUENA                        │");
    } else {
      Serial.println("│    📶 Señal ACEPTABLE                    │");
    }
    digitalWrite(LED_PIN, HIGH);
  }

  Serial.println("└──────────────────────────────────────────┘");

  // Guía de SNR
  Serial.println();
  Serial.println("📖 Guía SNR: 0=nada | 1-14=débil | 15-24=regular | 25-34=buena | 35+=excelente");
  Serial.println("══════════════════════════════════════════════════\n");
}
