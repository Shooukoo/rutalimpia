// ============================================================
// 🛰️ ESCÁNER DE SATÉLITES Y CALIDAD DE SEÑAL GPS
// Parsea las sentencias NMEA (GPGSV/GNGSV) directamente.
// Muestra CADA satélite detectado en el cielo, su ubicación 
// (cardinal: N, NE, E, SE, S, SW, W, NW), su potencia (SNR) 
// y una evaluación clara de la calidad de tu señal.
// ============================================================

#include <TinyGPS++.h>

#define GPS_RX   32
#define GPS_TX   33
#define GPS_BAUD 9600
#define LED_GPS  13

HardwareSerial SerialGPS(2);
TinyGPSPlus gps;

// Estructura para la información detallada de cada satélite
struct SatInfo {
  int prn;       // Número de identificación del satélite
  int elev;      // Elevación en grados (0° en el horizonte, 90° sobre tu cabeza)
  int azim;      // Azimut en grados (0° a 360° dirección brújula)
  int snr;       // Potencia de señal (SNR en dB-Hz: 0=sin señal, >30=excelente)
  bool active;
};

#define MAX_SATS 32
SatInfo sats[MAX_SATS];
int totalSatsInView = 0;

// Buffer para decodificar las sentencias NMEA crudas del GPS
char nmeaBuf[256];
int nmeaIdx = 0;
bool readingSentence = false;

unsigned long lastReportTime = 0;
const unsigned long REPORT_INTERVAL = 3000; // Actualiza reporte cada 3 segundos
unsigned long totalBytesReceived = 0;

// Prototipos
void parseNmeaGSV(const char* sentence);
String getCompassDirection(int azimuth);
void printSatelliteReport();
void actualizarLedGps();

void setup() {
  Serial.begin(115200);
  delay(500);

  pinMode(LED_GPS, OUTPUT);
  digitalWrite(LED_GPS, LOW);

  Serial.println();
  Serial.println("╔══════════════════════════════════════════════════════════════════════════╗");
  Serial.println("║   🛰️ ESCÁNER DE SEÑAL Y SATÉLITES GPS EN TIEMPO REAL                    ║");
  Serial.println("║   Te dice exactamente si la señal es BUENA o MALA y cuántos satélites    ║");
  Serial.println("║   estás recibiendo en el cielo con su ubicación y potencia individual.   ║");
  Serial.println("╚══════════════════════════════════════════════════════════════════════════╝");
  Serial.println();

  SerialGPS.begin(GPS_BAUD, SERIAL_8N1, GPS_RX, GPS_TX);
  memset(sats, 0, sizeof(sats));

  Serial.println("[INIT] Escaneando el cielo en busca de satélites...\n");
}

void loop() {
  // Leer caracteres desde el módulo GPS
  while (SerialGPS.available()) {
    char c = SerialGPS.read();
    totalBytesReceived++;

    // Alimentar motor de TinyGPS++
    gps.encode(c);

    // Capturar sentencias NMEA crudas para extraer datos de los satélites (GPGSV / GNGSV)
    if (c == '$') {
      readingSentence = true;
      nmeaIdx = 0;
    }
    if (readingSentence) {
      if (nmeaIdx < 255) {
        nmeaBuf[nmeaIdx++] = c;
      }
      if (c == '\n' || c == '\r') {
        nmeaBuf[nmeaIdx] = '\0';
        readingSentence = false;

        // Si la sentencia contiene información de satélites (GSV)
        if (strstr(nmeaBuf, "GSV,") != NULL) {
          parseNmeaGSV(nmeaBuf);
        }
      }
    }
  }

  // Actualizar el estado del LED continuamente sin bloqueos
  actualizarLedGps();

  // Imprimir reporte completo de señal cada 3 segundos
  if (millis() - lastReportTime >= REPORT_INTERVAL) {
    lastReportTime = millis();
    printSatelliteReport();
  }
}

// ============================================================
// LÓGICA DE PARPADEO DEL LED
// ============================================================
void actualizarLedGps() {
  // 1. Si tenemos FIX válido -> PRENDIDO FIJO
  if (gps.location.isValid()) {
    digitalWrite(LED_GPS, HIGH);
    return;
  }

  // 2. Si no hay FIX, contamos cuántos satélites tienen señal real (SNR > 0)
  int satsConSenal = 0;
  for (int i = 0; i < totalSatsInView; i++) {
    if (sats[i].active && sats[i].snr > 0) {
      satsConSenal++;
    }
  }

  // 3. Patrones de parpadeo según los satélites encontrados
  if (satsConSenal == 0) {
    digitalWrite(LED_GPS, LOW); // 0 satélites = APAGADO
  } else if (satsConSenal == 1) {
    digitalWrite(LED_GPS, (millis() % 3000 < 500) ? HIGH : LOW); // Parpadea cada 3 segundos
  } else if (satsConSenal == 2) {
    digitalWrite(LED_GPS, (millis() % 2000 < 500) ? HIGH : LOW); // Parpadea cada 2 segundos
  } else {
    // 3 o más satélites (pero aún sin fix)
    digitalWrite(LED_GPS, (millis() % 1000 < 500) ? HIGH : LOW); // Parpadea cada 1 segundo
  }
}

// Convierte grados de azimut a dirección cardinal humana
String getCompassDirection(int azimuth) {
  if (azimuth >= 338 || azimuth < 23)   return "Norte (N)";
  if (azimuth >= 23  && azimuth < 68)   return "Noreste (NE)";
  if (azimuth >= 68  && azimuth < 113)  return "Este (E)";
  if (azimuth >= 113 && azimuth < 158)  return "Sureste (SE)";
  if (azimuth >= 158 && azimuth < 203)  return "Sur (S)";
  if (azimuth >= 203 && azimuth < 248)  return "Suroeste (SW)";
  if (azimuth >= 248 && azimuth < 293)  return "Oeste (W)";
  if (azimuth >= 293 && azimuth < 338)  return "Noroeste (NW)";
  return "Desconocida";
}

// Parsea las sentencias NMEA $GPGSV / $GNGSV para extraer satélites en tiempo real
void parseNmeaGSV(const char* sentence) {
  char buf[256];
  strncpy(buf, sentence, 255);
  buf[255] = '\0';

  char* fields[25];
  int fieldCount = 0;
  char* p = buf;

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
  if (msgNum == 1) {
    // Si es el primer paquete de la ráfaga, reseteamos la lista
    totalSatsInView = 0;
    for (int i = 0; i < MAX_SATS; i++) sats[i].active = false;
  }

  // Extraer grupos de 4 campos: PRN, elevación, azimut, SNR
  for (int i = 4; i + 3 < fieldCount && totalSatsInView < MAX_SATS; i += 4) {
    int prn = atoi(fields[i]);
    if (prn == 0) continue;

    sats[totalSatsInView].prn = prn;
    sats[totalSatsInView].elev = atoi(fields[i + 1]);
    sats[totalSatsInView].azim = atoi(fields[i + 2]);
    sats[totalSatsInView].snr = (strlen(fields[i + 3]) > 0) ? atoi(fields[i + 3]) : 0;
    sats[totalSatsInView].active = true;
    totalSatsInView++;
  }
}

void printSatelliteReport() {
  unsigned long seg = millis() / 1000;

  Serial.println("==================================================================================");
  Serial.printf("🛰️ DETECTOR DE SATÉLITES Y SEÑAL | Tiempo: %02lu:%02lu:%02lu | Bytes leídos: %lu\n",
                (seg / 3600) % 24, (seg / 60) % 60, seg % 60, totalBytesReceived);
  Serial.println("==================================================================================");

  // 1. ¿Llegan datos del módulo GPS?
  if (totalBytesReceived == 0) {
    Serial.println("❌ ESTADO MÓDULO: NO SE RECIBEN DATOS DEL GPS");
    Serial.println("   → Revisa que el módulo tenga la luz encendida.");
    Serial.println("   → Revisa los cables de los pines 32 y 33.");
    Serial.println("==================================================================================\n");
    return;
  }

  // 2. Analizar satélites vistos y potencia de señal (SNR)
  int satsConSenal = 0;
  int mejorSNR = 0;
  int satMejorSNR = 0;

  for (int i = 0; i < totalSatsInView; i++) {
    if (sats[i].active && sats[i].snr > 0) {
      satsConSenal++;
      if (sats[i].snr > mejorSNR) {
        mejorSNR = sats[i].snr;
        satMejorSNR = sats[i].prn;
      }
    }
  }

  // 3. Imprimir tabla detallada de satélites individuales
  if (totalSatsInView == 0) {
    Serial.println("🔴 BUSCANDO SATÉLITES EN EL CIELO... (0 detectados)");
    Serial.println("   El chip GPS está buscando. Coloca la antena cerca de una ventana o afuera.");
  } else {
    Serial.printf("📡 SATÉLITES VISIBLES EN EL CIELO: %d total (%d transmitiendo señal activa)\n\n",
                  totalSatsInView, satsConSenal);

    Serial.println(" SATÉLITE │ POTENCIA (SNR) │ BARRA DE POTENCIA   │ CALIDAD   │ UBICACIÓN EN EL CIELO");
    Serial.println("──────────┼────────────────┼─────────────────────┼───────────┼────────────────────────");

    for (int i = 0; i < totalSatsInView; i++) {
      if (!sats[i].active) continue;

      // Barra de señal visual (máx 15 bloques)
      char barra[16] = "";
      int len = sats[i].snr / 3;
      if (len > 15) len = 15;
      for (int b = 0; b < len; b++) barra[b] = '█';
      for (int b = len; b < 15; b++) barra[b] = '░';
      barra[15] = '\0';

      // Evaluación por satélite
      const char* calidadSat;
      if (sats[i].snr == 0)       calidadSat = "🔴 Sin señal";
      else if (sats[i].snr < 15)  calidadSat = "🔴 Muy débil";
      else if (sats[i].snr < 25)  calidadSat = "🟠 Débil";
      else if (sats[i].snr < 35)  calidadSat = "🟡 Buena";
      else                        calidadSat = "🟢 Excelente";

      String direccion = getCompassDirection(sats[i].azim);

      Serial.printf("   #%02d    │  %2d dB-Hz      │ [%s] │ %-10s│ Hacia el %-12s (%d°)\n",
                    sats[i].prn,
                    sats[i].snr,
                    barra,
                    calidadSat,
                    direccion.c_str(),
                    sats[i].azim);
    }
  }

  Serial.println();

  // 4. EVALUACIÓN Y VEREDICTO CLARO DE LA SEÑAL GENERAL
  Serial.println("┌────────────────────────────────────────────────────────────────────────┐");

  if (totalSatsInView == 0) {
    Serial.println("│ 🔴 EVALUACIÓN DE SEÑAL: BUSCANDO SATÉLITES                            │");
    Serial.println("│    No se detecta ningún satélite aún. Muévete hacia una ventana/exterior.│");

  } else if (satsConSenal == 0) {
    Serial.println("│ 🔴 EVALUACIÓN DE SEÑAL: MALA / MUY DÉBIL                               │");
    Serial.printf("│    Se ven %d satélites pero ninguno tiene potencia suficiente (SNR=0). │\n", totalSatsInView);
    Serial.println("│    → Revisa la antena GPS (debe apuntar hacia el cielo).              │");

  } else if (satsConSenal < 3 || mejorSNR < 20) {
    Serial.println("│ 🟠 EVALUACIÓN DE SEÑAL: REGULAR / INSUFICIENTE PARA FIX               │");
    Serial.printf("│    Recibiendo %d satélites con señal. Mejor satélite: #%02d (%d dB-Hz). │\n",
                  satsConSenal, satMejorSNR, mejorSNR);
    Serial.println("│    Se necesitan al menos 3 satélites con buena señal para fijar posición. │");

  } else if (gps.location.isValid()) {
    Serial.println("│ 🟢 EVALUACIÓN DE SEÑAL: ¡EXCELENTE! FIX GPS ACTIVO Y VÁLIDO ✅        │");
    Serial.printf("│    📍 Ubicación: Lat: %.6f | Lng: %.6f                           │\n",
                  gps.location.lat(), gps.location.lng());
    Serial.printf("│    🛰️ Satélites usados: %d | Precisión HDOP: %.2f                        │\n",
                  gps.satellites.value(), gps.hdop.hdop());

  } else {
    Serial.println("│ 🟡 EVALUACIÓN DE SEÑAL: BUENA SEÑAL (Calculando Fix de Coordenadas)   │");
    Serial.printf("│    Recibiendo %d satélites con buena señal. Mejor satélite: #%02d (%d dB).│\n",
                  satsConSenal, satMejorSNR, mejorSNR);
    Serial.println("│    ¡Falta muy poco! Mantén la posición para fijar coordenadas.          │");
  }

  Serial.println("└────────────────────────────────────────────────────────────────────────┘");
  Serial.println("📖 Guía SNR: 0 = Sin señal | 1-14 = Muy débil | 15-24 = Débil | 25-34 = Buena | 35+ = Excelente");
  Serial.println("==================================================================================\n");
}
