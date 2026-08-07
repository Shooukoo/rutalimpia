#define TINY_GSM_MODEM_SIM800
#define TINY_GSM_RX_BUFFER 512

#include <TinyGsmClient.h>
#include <PubSubClient.h>
#include <TinyGPS++.h>
#include <ArduinoJson.h>
#include <Wire.h>

// --- Configuración de pines TTGO T-Call v1.4 ---
#define MODEM_TX             27
#define MODEM_RX             26
#define MODEM_PWKEY          4
#define MODEM_RST            5
#define MODEM_POWER_ON       23  
#define GPS_RX               32
#define GPS_TX               33
#define I2C_SDA              21
#define I2C_SCL              22

// --- Pines de LEDs ---
#define LED_PWR              2
#define LED_GPS              13
#define LED_GSM              14

// --- Pines de Botones ---
#define BTN_BLOQUEO          25
#define BTN_PAUSA            15
#define BTN_LLENO            18
#define BTN_MEDIO            19
#define BTN_VACIO            12
#define PIN_BATERIA_EXTERNA  34

// --- Red y MQTT ---
const char* VEHICLE_ID = "08670c66-1728-4c3e-bfbe-3bfcffc85056";
const char* APN       = "internet.itelcel.com";
const char* APN_USER  = "webgprs"; 
const char* APN_PASS  = "webgprs2002"; 

const IPAddress MQTT_BROKER_IP(137, 131, 242, 179); // IP nativa directa sin DNS
const char*     MQTT_BROKER_STR = "137.131.242.179";
const int       MQTT_PORT       = 1883;
const char*     MQTT_USER       = "rutalimpia-device";
const char*     MQTT_PASS       = "1QAzxsw2!";

// --- Umbrales Inteligentes de Ahorro y Auto-Sleep ---
#define SEND_INTERVAL_MS            20000UL  // Envío cada 20 seg si hay movimiento
#define MIN_SPEED_KMPH              10      // ⚡ Mínimo 10 km/h para considerar movimiento y enviar GPS
#define AUTO_SLEEP_QUIETO_MS        5000UL   // 💤 5 Segundos detenido (< 10 km/h) = Entrar a Sleep Automático (inmediato)
#define AUTO_WAKE_SPEED_KMPH        10.0     // ⚡ Velocidad para auto-despertar de Sleep
#define GPS_STATUS_INTERVAL_MS      10000UL
#define SIGNAL_CHECK_INTERVAL       30000UL

// --- Objetos ---
HardwareSerial SerialAT(1);
HardwareSerial SerialGPS(2);

TinyGsm       modem(SerialAT);
TinyGsmClient gsmClient(modem);
PubSubClient  mqtt(gsmClient);
TinyGPSPlus   gps;

// --- Buffer offline ---
#define BUFFER_SIZE 50
String offlineBuffer[BUFFER_SIZE];
int bufferHead  = 0;
int bufferCount = 0;

// --- Timers ---
unsigned long lastSendTime = 0;
unsigned long lastGpsStatusTime = 0;
unsigned long lastSignalCheck = 0;
unsigned long ledBlinkTimer = 0;
unsigned long sleepCheckTimer = 0;
unsigned long tiempoQuietoStart = 0;

// --- Variables de Estado ---
String estadoCarga = "vacio";
String eventoActual = "";
bool enPausaManual = false;
bool enAutoSleepEstacionado = false;
bool gsmTieneSenal = false;

// --- Control de Movimiento y Ahorro ---
double estacionadoLat = 0.0;
double estacionadoLng = 0.0;

// --- Prototipos ---
void powerOnModem();
void inicializarEnergia();
void optimizarModem();
void diagnosticarModem();
void verificarGps();
void mostrarDatosGps();
bool gpsTieneFixValido();
String buildGpsPingJson();
bool ensureMqttConnected();
void publishPing(const String& payload);
void bufferMessage(const String& payload);
void drainOfflineBuffer();
void verificarSenalGSM();
String obtenerBateriaIP5306();
void actualizarLeds();
void mostrarSecuenciaInicio();
void tareaBotones(void *pvParameters);
void entrarModoSleep();
void despertarModoNormal();
bool hayMovimientoSignificativo(double speedKmh);
void publishTelemetry(const String& gpsPingJson);

// ==========================================
// FUNCIONES DE ENERGÍA Y SLEEP
// ==========================================

boolean setpower(int en) {
  Wire.begin(I2C_SDA, I2C_SCL);
  Wire.beginTransmission(0x75);
  Wire.write(0x00);
  uint8_t data = en ? 0x37 : 0x35;
  Wire.write(data);
  int err = Wire.endTransmission();
  return (err == 0);
}

void inicializarEnergia() {
  Serial.println("[PWR] Inicializando energía...");
  pinMode(MODEM_POWER_ON, OUTPUT);
  pinMode(MODEM_PWKEY, OUTPUT);
  pinMode(MODEM_RST, OUTPUT);

  digitalWrite(MODEM_POWER_ON, HIGH);
  digitalWrite(MODEM_RST, HIGH);
  digitalWrite(MODEM_PWKEY, HIGH);

  Wire.begin(I2C_SDA, I2C_SCL);
  setpower(1);
}

void powerOnModem() {
  Serial.println("[PWR] Encendiendo SIM800L...");
  pinMode(MODEM_POWER_ON, OUTPUT);
  pinMode(MODEM_PWKEY, OUTPUT);
  pinMode(MODEM_RST, OUTPUT);

  digitalWrite(MODEM_POWER_ON, HIGH);
  digitalWrite(MODEM_RST, HIGH);

  digitalWrite(MODEM_PWKEY, HIGH);
  delay(100);
  digitalWrite(MODEM_PWKEY, LOW);
  delay(800);
  digitalWrite(MODEM_PWKEY, HIGH);

  setpower(1);
}

// Pone el módem SIM800L en bajo consumo cuando el camión se queda quieto o en pausa
void entrarModoSleep() {
  Serial.println("\n[💤 AUTO-SLEEP] Camión estacionado o detenido. Entrando a bajo consumo de energía...");
  
  if (gps.location.isValid()) {
    estacionadoLat = gps.location.lat();
    estacionadoLng = gps.location.lng();
  } else {
    estacionadoLat = 0.0;
    estacionadoLng = 0.0;
  }

  // Poner módem SIM800L en Sleep (AT+CSCLK=2)
  SerialAT.println("AT+CSCLK=2");
  delay(100);

  digitalWrite(LED_GSM, LOW);
  digitalWrite(LED_GPS, LOW);
}

// Despierta el módem GSM y restablece conexión
void despertarModoNormal() {
  Serial.println("\n[⚡ DESPERTAR] Movimiento detectado. Reactivando módem y red...");

  digitalWrite(MODEM_PWKEY, LOW);
  delay(100);
  digitalWrite(MODEM_PWKEY, HIGH);
  delay(200);

  SerialAT.println("AT");
  delay(100);
  SerialAT.println("AT+CSCLK=0");
  delay(100);
}

// ==========================================
// FUNCIONES DE MÓDEM / GSM
// ==========================================

void diagnosticarModem() {
  SerialAT.write("AT\r");
  delay(200);
  while (SerialAT.available()) SerialAT.read();
}

void optimizarModem() {
  Serial.println("[GSM] Configurando módem y pila TCP de SIM800L...");
  SerialAT.println("AT");
  delay(100);
  SerialAT.println("AT+CMEE=2");
  delay(100);
  SerialAT.println("AT+CSCLK=0");
  delay(100);
  SerialAT.println("AT+CREG=1");
  delay(100);
  SerialAT.println("AT+CGREG=1");
  delay(100);
  
  // Limpieza y optimización de sockets TCP para Telcel
  SerialAT.println("AT+CIPSHUT"); // Cerrar conexiones previas colgadas
  delay(500);
  SerialAT.println("AT+CIPMUX=0");  // Modo puerto único TCP
  delay(200);
  SerialAT.println("AT+CIPQSEND=1"); // Envío rápido de paquetes IP
  delay(200);

  SerialAT.println("AT+COPS=0");
}

void verificarSenalGSM() {
  if (enPausaManual || enAutoSleepEstacionado) return;
  if (millis() - lastSignalCheck < SIGNAL_CHECK_INTERVAL) return;
  lastSignalCheck = millis();

  int csq = modem.getSignalQuality();
  int dbm = (csq == 99) ? 0 : (-114 + 2 * csq);
  bool gprs = modem.isGprsConnected();
  bool red = modem.isNetworkConnected();
  gsmTieneSenal = red;

  Serial.printf("[GSM] CSQ=%d (%ddBm) | Red=%s | GPRS=%s | MQTT=%s\n",
                csq, dbm,
                red ? "SI" : "NO",
                gprs ? "SI" : "NO",
                mqtt.connected() ? "SI" : "NO");
}

bool ensureMqttConnected() {
  if (mqtt.connected()) return true;

  Serial.println("[MQTT] Intentando conectar al broker...");

  // 1. Verificar Red Celular
  if (!modem.isNetworkConnected()) {
    Serial.println("[GSM] Buscando red celular (esperando hasta 20 seg)...");
    if (!modem.waitForNetwork(20000L)) {
      Serial.println("[GSM] ❌ Red celular no disponible.");
      return false;
    }
    Serial.println("[GSM] ✅ Red celular registrada.");
  }

  // 2. Verificar o reconectar GPRS
  if (!modem.isGprsConnected()) {
    Serial.println("[GSM] Conectando GPRS Telcel...");
    modem.gprsDisconnect();
    delay(500);
    if (!modem.gprsConnect(APN, APN_USER, APN_PASS)) {
      if (!modem.gprsConnect(APN, "", "")) {
        Serial.println("[GSM] ❌ Falló la conexión GPRS.");
        return false;
      }
    }
    Serial.println("[GSM] ✅ GPRS conectado con IP: " + modem.getLocalIP());
  }

  // 3. Conexión a MQTT
  String clientId = "esp32-" + String(VEHICLE_ID);
  Serial.printf("[MQTT] Conectando a %s:%d como '%s'...\n", MQTT_BROKER_STR, MQTT_PORT, clientId.c_str());

  // Limpiar cualquier socket TCP colgado previo
  gsmClient.stop();
  delay(200);

  if (mqtt.connect(clientId.c_str(), MQTT_USER, MQTT_PASS)) {
    Serial.println("[MQTT] ✅ CONECTADO AL BROKER MQTT.");
    return true;
  }

  int estado = mqtt.state();
  Serial.printf("[MQTT] ❌ Error de conexión (estado = %d): ", estado);
  switch (estado) {
    case -4: Serial.println("TIMEOUT (Socket no respondió - Probando reinicio de socket)"); gsmClient.stop(); break;
    case -3: Serial.println("Conexión perdida"); break;
    case -2: Serial.println("TCP falló (Sin servicio GPRS / Internet celular)"); break;
    case -1: Serial.println("Desconectado"); break;
    case  4: Serial.println("Credenciales rechazadas"); break;
    case  5: Serial.println("No autorizado"); break;
    default: Serial.printf("Código desconocido (%d)\n", estado); break;
  }

  return false;
}

// ==========================================
// DETECCIÓN DE MOVIMIENTO Y GPS
// ==========================================

void verificarGps() {
  while (SerialGPS.available()) {
    gps.encode(SerialGPS.read());
  }
}

void mostrarDatosGps() {
  if (enPausaManual || enAutoSleepEstacionado) return;
  if (millis() - lastGpsStatusTime < GPS_STATUS_INTERVAL_MS) return;
  lastGpsStatusTime = millis();

  Serial.print("[GPS H/W] ");
  if (gps.location.isValid()) {
    Serial.printf("FIX OK | lat=%.6f | lng=%.6f | sats=%d | speed=%.1f km/h | age=%lu ms\n",
                  gps.location.lat(), gps.location.lng(),
                  gps.satellites.value(), gps.speed.kmph(),
                  gps.location.age());
  } else {
    Serial.printf("SIN FIX | sats=%d | age=%lu ms\n",
                  gps.satellites.value(), gps.location.age());
  }
}

bool gpsTieneFixValido() {
  return gps.location.isValid() && gps.location.age() < 2500 && gps.satellites.value() >= 3;
}

bool hayMovimientoSignificativo(double speedKmh) {
  // Lógica principal: Devuelve verdadero solo si la velocidad es de 10 km/h o más
  return speedKmh >= MIN_SPEED_KMPH;
}

String buildGpsPingJson() {
  JsonDocument doc;
  doc["vehicleId"] = VEHICLE_ID;

  bool hardwareFix = gpsTieneFixValido();
  float latitud = 0.0;
  float longitud = 0.0;
  String origenUbicacion = "ninguno";

  if (hardwareFix) {
    latitud = gps.location.lat();
    longitud = gps.location.lng();
    doc["accuracy"] = gps.hdop.hdop();
    doc["speedKmph"] = gps.speed.kmph();

    int sats = gps.satellites.value();
    if (sats < 3) doc["gpsQuality"] = "poor";
    else if (sats <= 5) doc["gpsQuality"] = "fair";
    else if (sats <= 8) doc["gpsQuality"] = "good";
    else doc["gpsQuality"] = "excellent";

    origenUbicacion = "gps_hardware";
  } else {
    latitud = 0.0;
    longitud = 0.0;
    doc["accuracy"] = 99.99;
    doc["speedKmph"] = 0.0;
    doc["gpsQuality"] = "no_fix";
    origenUbicacion = "sin_coordenadas";
  }

  doc["lat"] = latitud;
  doc["lng"] = longitud;
  doc["locationSource"] = origenUbicacion;

  char timestamp[25];
  if (gps.date.isValid() && gps.time.isValid() && gps.date.year() > 2020) {
    snprintf(timestamp, sizeof(timestamp), "%04d-%02d-%02dT%02d:%02d:%02dZ",
             gps.date.year(), gps.date.month(), gps.date.day(),
             gps.time.hour(), gps.time.minute(), gps.time.second());
  } else {
    int yr = 0, mo = 0, dy = 0, hr = 0, mn = 0, sc = 0;
    float tz = 0;
    if (modem.getNetworkTime(&yr, &mo, &dy, &hr, &mn, &sc, &tz) && yr > 2020) {
      snprintf(timestamp, sizeof(timestamp), "%04d-%02d-%02dT%02d:%02d:%02dZ",
               yr, mo, dy, hr, mn, sc);
    } else {
      unsigned long ms = millis() / 1000UL;
      snprintf(timestamp, sizeof(timestamp), "2026-01-01T00:00:%02luZ", ms % 60);
    }
  }
  doc["timestamp"] = timestamp;

  String batStr = obtenerBateriaIP5306();
  batStr.replace("%", "");
  doc["batteryPct"] = batStr.toInt();

  int csq = modem.getSignalQuality();
  if (csq == 99) csq = 0;
  doc["gsmSignalDbm"] = -114 + (2 * csq);

  doc["truckCapacity"] = estadoCarga;

  if (eventoActual != "") {
    doc["event"] = eventoActual;
  }

  String json;
  serializeJson(doc, json);
  return json;
}

// ==========================================
// FUNCIONES DE MQTT / BUFFER
// ==========================================

void publishPing(const String& payload) {
  String topic = "gps/vehicle/" + String(VEHICLE_ID) + "/ping";
  int payloadBytes = payload.length();
  int totalRedEst = payloadBytes + 60;

  if (mqtt.publish(topic.c_str(), payload.c_str(), false)) {
    Serial.printf("📊 [PESO MENSAJE] Payload JSON: %d bytes | Total Red: ~%d bytes (%.2f KB)\n", 
                  payloadBytes, totalRedEst, totalRedEst / 1024.0);
  } else {
    bufferMessage(payload);
  }
}

void publishTelemetry(const String& gpsPingJson) {
  JsonDocument src;
  deserializeJson(src, gpsPingJson);

  JsonDocument tel;
  tel["vehicleId"]    = VEHICLE_ID;
  tel["batteryPct"]   = src["batteryPct"];
  tel["gpsQuality"]   = src["gpsQuality"];
  tel["gsmSignalDbm"] = src["gsmSignalDbm"];
  tel["gsmConnected"] = mqtt.connected();
  tel["timestamp"]    = src["timestamp"];

  String telPayload;
  serializeJson(tel, telPayload);

  String topic = "telemetry/vehicle/" + String(VEHICLE_ID) + "/status";
  if (mqtt.publish(topic.c_str(), telPayload.c_str(), false)) {
    Serial.printf("📡 [TELEMETRÍA] Device telemetry actualizada: batt=%d%% sig=%ddBm\n",
                  (int)src["batteryPct"], (int)src["gsmSignalDbm"]);
  }
}

void bufferMessage(const String& payload) {
  offlineBuffer[bufferHead] = payload;
  bufferHead = (bufferHead + 1) % BUFFER_SIZE;
  if (bufferCount < BUFFER_SIZE) bufferCount++;
  Serial.printf("[BUF] Mensaje guardado en buffer (%d/%d)\n", bufferCount, BUFFER_SIZE);
}

void drainOfflineBuffer() {
  if (bufferCount == 0) return;
  Serial.printf("[BUF] Enviando %d mensajes del buffer offline...\n", bufferCount);
  int startIdx = (bufferHead - bufferCount + BUFFER_SIZE) % BUFFER_SIZE;
  int sent = 0;
  for (int i = 0; i < bufferCount; i++) {
    int idx = (startIdx + i) % BUFFER_SIZE;
    if (!mqtt.connected()) break;
    String topic = "gps/vehicle/" + String(VEHICLE_ID) + "/ping";
    if (mqtt.publish(topic.c_str(), offlineBuffer[idx].c_str())) sent++;
    delay(100);
  }
  bufferCount -= sent;
  Serial.printf("[BUF] Enviados %d mensajes. Quedan %d en buffer.\n", sent, bufferCount);
}

// ==========================================
// LEDS Y BATERÍA
// ==========================================

void mostrarSecuenciaInicio() {
  digitalWrite(LED_PWR, HIGH);
  digitalWrite(LED_GPS, HIGH);
  digitalWrite(LED_GSM, HIGH);
  delay(300);
  digitalWrite(LED_PWR, LOW);
  digitalWrite(LED_GPS, LOW);
  digitalWrite(LED_GSM, LOW);
}

void actualizarLeds() {
  if (enPausaManual || enAutoSleepEstacionado) {
    digitalWrite(LED_PWR, (millis() / 1500) % 2);
    digitalWrite(LED_GPS, LOW);
    digitalWrite(LED_GSM, LOW);
    return;
  }

  // --- LÓGICA LED GSM ---
  if (mqtt.connected()) {
    digitalWrite(LED_GSM, HIGH); // Conectado a internet = FIJO
  } else if (gsmTieneSenal) {
    digitalWrite(LED_GSM, (millis() % 2000 < 1000) ? HIGH : LOW); // Con red pero sin internet = PARPADEA CADA 2 SEG
  } else {
    digitalWrite(LED_GSM, (millis() % 1000 < 500) ? HIGH : LOW);  // Sin red = PARPADEA CADA 1 SEG
  }

  // --- LÓGICA LED GPS ---
  if (gpsTieneFixValido()) {
    digitalWrite(LED_GPS, HIGH); // Fix válido = FIJO
  } else {
    int sats = gps.satellites.value();
    if (sats == 0) {
      digitalWrite(LED_GPS, LOW); // 0 satélites = APAGADO
    } else if (sats == 1) {
      digitalWrite(LED_GPS, (millis() % 3000 < 500) ? HIGH : LOW); // 1 satélite = PARPADEA CADA 3 SEG
    } else if (sats == 2) {
      digitalWrite(LED_GPS, (millis() % 2000 < 500) ? HIGH : LOW); // 2 satélites = PARPADEA CADA 2 SEG
    } else {
      digitalWrite(LED_GPS, (millis() % 1000 < 500) ? HIGH : LOW); // 3+ satélites (sin fix) = PARPADEA CADA 1 SEG
    }
  }

  // --- LÓGICA LED PWR ---
  digitalWrite(LED_PWR, HIGH);
}

String obtenerBateriaIP5306() {
  // El ESP32 tiene un ADC muy ruidoso. Tomamos 20 lecturas rápidas y sacamos el promedio
  // para evitar saltos locos (ej. 31% -> 35% -> 33%) por culpa del ruido eléctrico.
  long sumaAdc = 0;
  for (int i = 0; i < 20; i++) {
    sumaAdc += analogRead(PIN_BATERIA_EXTERNA);
    delay(2);
  }
  int adcValue = sumaAdc / 20;

  float voltajeReal = (adcValue / 4095.0) * 3.3 * 2.8; 
  
  int porcentaje = 0;
  if (voltajeReal >= 8.2) porcentaje = 100;
  else if (voltajeReal <= 6.0) porcentaje = 0;
  else {
    porcentaje = ((voltajeReal - 6.0) / (8.2 - 6.0)) * 100;
  }
  
  // Serial.printf("[BAT] ADC: %d | Voltaje real: %.2fV | Nivel: %d%%\n", adcValue, voltajeReal, porcentaje);
  return String(porcentaje) + "%";
}

// ==========================================
// BOTONES (tarea FreeRTOS)
// ==========================================

void tareaBotones(void *pvParameters) {
  bool ultimoBloqueo = HIGH;
  bool ultimoPausa = HIGH;
  bool ultimoLleno = HIGH;
  bool ultimoMedio = HIGH;
  bool ultimoVacio = HIGH;

  for (;;) {
    bool bloqueo = (digitalRead(BTN_BLOQUEO) == LOW);
    bool pausa   = (digitalRead(BTN_PAUSA) == LOW);
    bool lleno   = (digitalRead(BTN_LLENO) == LOW);
    bool medio   = (digitalRead(BTN_MEDIO) == LOW);
    bool vacio   = (digitalRead(BTN_VACIO) == LOW);

    if (lleno && !ultimoLleno) {
      estadoCarga = "lleno";
      Serial.println("\n[BTN] Presionado: LLENO");
    } else if (medio && !ultimoMedio) {
      estadoCarga = "medio";
      Serial.println("\n[BTN] Presionado: MEDIO");
    } else if (vacio && !ultimoVacio) {
      estadoCarga = "vacio";
      Serial.println("\n[BTN] Presionado: VACIO");
    } else if (pausa && !ultimoPausa) {
      enPausaManual = !enPausaManual;
      if (enPausaManual) {
        eventoActual = "inicio_pausa";
        Serial.println("\n[BTN] ⏸️ BOTÓN PRESIONADO: Pausa Manual iniciada.");
        entrarModoSleep();
      } else {
        eventoActual = "fin_pausa";
        Serial.println("\n[BTN] ▶️ BOTÓN PRESIONADO: Pausa Manual terminada.");
        despertarModoNormal();
      }
    } else if (bloqueo && !ultimoBloqueo) {
      eventoActual = "bloqueo_ruta";
      Serial.println("\n[BTN] EVENTO: Bloqueo de ruta");
    }

    ultimoBloqueo = bloqueo;
    ultimoPausa = pausa;
    ultimoLleno = lleno;
    ultimoMedio = medio;
    ultimoVacio = vacio;

    vTaskDelay(pdMS_TO_TICKS(30));
  }
}

// ==========================================
// SETUP
// ==========================================

void setup() {
  Serial.begin(115200);
  delay(200);

  Serial.println("\n==========================================");
  Serial.println("🚀 SISTEMA RUTA LIMPIA - CONTROL INTELIGENTE");
  Serial.println("==========================================");

  pinMode(LED_PWR, OUTPUT);
  pinMode(LED_GPS, OUTPUT);
  pinMode(LED_GSM, OUTPUT);
  pinMode(BTN_BLOQUEO, INPUT_PULLUP);
  pinMode(BTN_PAUSA, INPUT_PULLUP);
  pinMode(BTN_LLENO, INPUT_PULLUP);
  pinMode(BTN_MEDIO, INPUT_PULLUP);
  pinMode(BTN_VACIO, INPUT_PULLUP);

  mostrarSecuenciaInicio();

  xTaskCreate(tareaBotones, "Tarea_Botones", 2048, NULL, 1, NULL);

  inicializarEnergia();

  SerialGPS.begin(9600, SERIAL_8N1, GPS_RX, GPS_TX);
  SerialAT.begin(115200, SERIAL_8N1, MODEM_RX, MODEM_TX);

  powerOnModem();
  optimizarModem();

  mqtt.setServer(MQTT_BROKER_IP, MQTT_PORT);
  mqtt.setBufferSize(512);
  mqtt.setKeepAlive(30);
  mqtt.setSocketTimeout(30);

  tiempoQuietoStart = millis();
  Serial.println("⚡ Sistema listo y optimizado.");
}

// ==========================================
// LOOP PRINCIPAL
// ==========================================

void loop() {
  // 1. Escuchar GPS físico continuamente
  verificarGps();
  actualizarLeds();

  double speedKmh = gps.location.isValid() ? gps.speed.kmph() : 0.0;
  bool moviendo = hayMovimientoSignificativo(speedKmh);

  // -------------------------------------------------------------
  // 💤 CONTROL DE SLEEP AUTOMÁTICO Y DESPERTADO POR MOVIMIENTO
  // -------------------------------------------------------------

  // A) Si está en Pausa Manual o Auto-Sleep Estacionado:
  if (enPausaManual || enAutoSleepEstacionado) {
    if (millis() - sleepCheckTimer >= 2000) {
      sleepCheckTimer = millis();

      // Evaluar si comenzó a moverse para AUTO-DESPERTAR
      if (gpsTieneFixValido()) {
        double dist = 0.0;
        if (estacionadoLat != 0.0 && estacionadoLng != 0.0) {
          dist = TinyGPSPlus::distanceBetween(gps.location.lat(), gps.location.lng(), estacionadoLat, estacionadoLng);
        }

        // Para despertar, debe marcar velocidad > 10 km/h Y ADEMÁS haberse movido físicamente más de 15 metros.
        // Esto evita que los "brincos" o fallos del GPS lo despierten por error.
        if (speedKmh >= AUTO_WAKE_SPEED_KMPH && dist >= 15.0) {
          Serial.printf("\n🚨 [AUTO-DESPERTAR] ¡Movimiento real! Vel: %.1f km/h | Distancia: %.1f mts\n", speedKmh, dist);
          
          bool eraPausaManual = enPausaManual;
          enPausaManual = false;
          enAutoSleepEstacionado = false;
          tiempoQuietoStart = millis();

          despertarModoNormal();
          eventoActual = eraPausaManual ? "fin_pausa_auto_movimiento" : "reinicio_movimiento";

          // Enviar inmediatamente la ubicación de reinicio
          String payload = buildGpsPingJson();
          eventoActual = "";
          if (ensureMqttConnected()) {
            publishPing(payload);
            publishTelemetry(payload); 
          }
        }
      }
    }
    return; // Durante Sleep activo no se envía la telemetría periódica de 20s
  }

  // B) Si está en MODO NORMAL y se queda detenido (< 10 km/h) por 5 segundos:
  if (moviendo) {
    tiempoQuietoStart = millis(); // Resetear temporizador mientras la velocidad sea >= 10 km/h
  } else {
    if (millis() - tiempoQuietoStart >= AUTO_SLEEP_QUIETO_MS) {
      Serial.println("\n💤 [AUTO-SLEEP] Camión detenido (< 10 km/h). Entrando a Sleep Automático...");
      enAutoSleepEstacionado = true;
      entrarModoSleep();
      return;
    }
  }

  // -------------------------------------------------------------
  // 🚚 MODO NORMAL: MONITOREO Y ENVÍO CADA 20 SEGUNDOS
  // -------------------------------------------------------------
  mostrarDatosGps();
  verificarSenalGSM();

  if (mqtt.connected()) {
    mqtt.loop();
  }

  // Evaluación de envío periódica cada 20 segundos o por evento de botón
  if ((millis() - lastSendTime >= SEND_INTERVAL_MS) || eventoActual != "") {
    lastSendTime = millis();

    bool hayEvento = (eventoActual != "");

    // Si está quieto (velocidad < 10 km/h) y no hay eventos de botón, se omite el envío.
    if (!hayEvento && !moviendo) {
      Serial.println("🛑 [AHORRO DATOS] Velocidad menor a 10 km/h. Omitiendo transmisión de GPS.");
      return;
    }

    // Construir JSON
    String payload = buildGpsPingJson();
    eventoActual = "";

    // Enviar a MQTT
    if (ensureMqttConnected()) {
      drainOfflineBuffer();
      publishPing(payload);
      publishTelemetry(payload);
      Serial.println("✅ [ENVIADO] Telemetría transmitida por superar umbral de velocidad (> 10 km/h).");
    } else {
      bufferMessage(payload);
      Serial.println("📦 [OFFLINE] Guardado en buffer.");
    }
  }
}
