// ============================================================
// 📶 DIAGNÓSTICO GSM/SIM800L - TTGO T-Call v1.4
// Prueba CADA capa: UART → SIM → Red → GPRS → Internet → MQTT
// Sube este sketch y abre Serial Monitor a 115200 baud.
// ============================================================

#define TINY_GSM_MODEM_SIM800
#define TINY_GSM_RX_BUFFER 512

#include <TinyGsmClient.h>
#include <PubSubClient.h>
#include <Wire.h>

// --- Pines TTGO T-Call v1.4 ---
#define MODEM_TX         27
#define MODEM_RX         26
#define MODEM_PWKEY      4
#define MODEM_RST        5
#define MODEM_POWER_ON   23
#define I2C_SDA          21
#define I2C_SCL          22
#define LED_GSM          14

// --- Config ---
const char* APN       = "internet.itelcel.com";
const char* APN_USER  = "webgprs";
const char* APN_PASS  = "webgprs2002";
const char* MQTT_BROKER = "broker.hivemq.com";
const int   MQTT_PORT   = 1883;

HardwareSerial SerialAT(1);
TinyGsm       modem(SerialAT);
TinyGsmClient gsmClient(modem);
PubSubClient  mqtt(gsmClient);

// Prototipos
void imprimirResumen();

// Resultados de diagnóstico
bool paso_uart   = false;
bool paso_sim    = false;
bool paso_red    = false;
bool paso_gprs   = false;
bool paso_ip     = false;
bool paso_mqtt   = false;

boolean setpower(int en) {
  Wire.begin(I2C_SDA, I2C_SCL);
  Wire.beginTransmission(0x75);
  Wire.write(0x00);
  Wire.write(en ? 0x37 : 0x35);
  return Wire.endTransmission() == 0;
}

void powerOnModem() {
  pinMode(MODEM_POWER_ON, OUTPUT);
  pinMode(MODEM_PWKEY, OUTPUT);
  pinMode(MODEM_RST, OUTPUT);

  digitalWrite(MODEM_POWER_ON, HIGH);
  digitalWrite(MODEM_RST, HIGH);
  digitalWrite(MODEM_PWKEY, HIGH);
  delay(100);
  digitalWrite(MODEM_PWKEY, LOW);
  delay(1000);
  digitalWrite(MODEM_PWKEY, HIGH);
  delay(1500);
  setpower(1);
}

void setup() {
  Serial.begin(115200);
  delay(500);

  pinMode(LED_GSM, OUTPUT);
  digitalWrite(LED_GSM, LOW);

  Serial.println();
  Serial.println("╔══════════════════════════════════════════════════╗");
  Serial.println("║   📶 DIAGNÓSTICO COMPLETO GSM / SIM800L         ║");
  Serial.println("║   Prueba: UART → SIM → Red → GPRS → Internet    ║");
  Serial.println("╚══════════════════════════════════════════════════╝");
  Serial.println();

  // ==========================================
  // PASO 0: Encender modem
  // ==========================================
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  Serial.println("⚡ PASO 0: Encendiendo SIM800L...");
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  powerOnModem();
  SerialAT.begin(115200, SERIAL_8N1, MODEM_RX, MODEM_TX);
  delay(3000);
  Serial.println("   Modem energizado.\n");

  // ==========================================
  // PASO 1: Comunicación UART con SIM800L
  // ==========================================
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  Serial.println("🔌 PASO 1: Comunicación UART con SIM800L");
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  // Enviar AT crudo y ver si responde
  Serial.println("   Enviando 'AT'...");
  for (int intento = 0; intento < 5; intento++) {
    SerialAT.println("AT");
    delay(500);
    String resp = "";
    while (SerialAT.available()) {
      resp += (char)SerialAT.read();
    }
    resp.trim();
    if (resp.length() > 0) {
      Serial.printf("   Respuesta cruda: [%s]\n", resp.c_str());
      if (resp.indexOf("OK") >= 0) {
        paso_uart = true;
        break;
      }
    }
    Serial.printf("   Intento %d/5 sin respuesta...\n", intento + 1);
    delay(1000);
  }

  if (paso_uart) {
    Serial.println("   ✅ UART OK — El SIM800L responde a comandos AT");
  } else {
    Serial.println("   ❌ UART FALLÓ — El SIM800L NO responde");
    Serial.println("   → Revisa alimentación (necesita ~2A pico)");
    Serial.println("   → Revisa pines TX/RX (27/26)");
    Serial.println("   → El módulo puede estar dañado");
    imprimirResumen();
    return;
  }

  // Obtener info del módulo
  Serial.println();
  SerialAT.println("ATI");
  delay(500);
  Serial.print("   Info del módulo: ");
  while (SerialAT.available()) Serial.write(SerialAT.read());
  Serial.println();

  // Intentar restart con TinyGSM
  Serial.println("   Reiniciando modem con TinyGSM...");
  if (modem.restart()) {
    Serial.println("   ✅ Modem reiniciado correctamente");
  } else {
    Serial.println("   ⚠️  Restart falló, continuando...");
  }
  Serial.println();

  // ==========================================
  // PASO 2: Detección de SIM
  // ==========================================
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  Serial.println("💳 PASO 2: Tarjeta SIM");
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  // Verificar estado del SIM con AT+CPIN?
  SerialAT.println("AT+CPIN?");
  delay(1000);
  String cpinResp = "";
  while (SerialAT.available()) {
    cpinResp += (char)SerialAT.read();
  }
  cpinResp.trim();
  Serial.printf("   AT+CPIN? → %s\n", cpinResp.c_str());

  if (cpinResp.indexOf("READY") >= 0) {
    paso_sim = true;
    Serial.println("   ✅ SIM detectada y lista (sin PIN)");
  } else if (cpinResp.indexOf("SIM PIN") >= 0) {
    Serial.println("   ⚠️  SIM requiere PIN — desactiva el PIN desde un teléfono");
  } else if (cpinResp.indexOf("SIM PUK") >= 0) {
    Serial.println("   ❌ SIM bloqueada con PUK — necesitas el código PUK");
  } else if (cpinResp.indexOf("NOT INSERTED") >= 0 || cpinResp.indexOf("NOT READY") >= 0) {
    Serial.println("   ❌ SIM no detectada");
    Serial.println("   → Verifica que la SIM esté bien insertada");
    Serial.println("   → Limpia los contactos de la SIM");
    Serial.println("   → Prueba la SIM en un teléfono");
  } else {
    Serial.println("   ⚠️  Respuesta inesperada");
  }

  // IMEI
  String imei = modem.getIMEI();
  Serial.printf("   IMEI: %s\n", imei.c_str());

  // ICCID (número de SIM)
  SerialAT.println("AT+CCID");
  delay(500);
  String ccid = "";
  while (SerialAT.available()) ccid += (char)SerialAT.read();
  ccid.trim();
  Serial.printf("   SIM ICCID: %s\n", ccid.c_str());

  // Operador preferido
  SerialAT.println("AT+COPS?");
  delay(1000);
  String cops = "";
  while (SerialAT.available()) cops += (char)SerialAT.read();
  cops.trim();
  Serial.printf("   Operador: %s\n", cops.c_str());
  Serial.println();

  if (!paso_sim) {
    imprimirResumen();
    return;
  }

  // ==========================================
  // PASO 3: Registro en red celular
  // ==========================================
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  Serial.println("📡 PASO 3: Registro en red celular");
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  // Verificar registro con AT+CREG?
  for (int intento = 1; intento <= 12; intento++) {
    SerialAT.println("AT+CREG?");
    delay(500);
    String creg = "";
    while (SerialAT.available()) creg += (char)SerialAT.read();
    creg.trim();

    // Extraer estado de registro
    int regStatus = -1;
    int commaPos = creg.indexOf(',');
    if (commaPos > 0 && commaPos + 1 < (int)creg.length()) {
      regStatus = creg.charAt(commaPos + 1) - '0';
    }

    const char* regText;
    switch (regStatus) {
      case 0: regText = "No registrado, no buscando"; break;
      case 1: regText = "Registrado (red local)"; paso_red = true; break;
      case 2: regText = "Buscando red..."; break;
      case 3: regText = "Registro denegado"; break;
      case 4: regText = "Desconocido"; break;
      case 5: regText = "Registrado (roaming)"; paso_red = true; break;
      default: regText = "Error al leer"; break;
    }

    Serial.printf("   [%d/12] AT+CREG? → estado=%d (%s)\n", intento, regStatus, regText);

    if (paso_red) break;

    if (regStatus == 3) {
      Serial.println("   ❌ La red rechazó el registro");
      Serial.println("   → La SIM puede no tener servicio activo");
      Serial.println("   → Verifica saldo/plan de datos");
      break;
    }

    Serial.println("   Esperando 5 seg...");
    delay(5000);
  }

  // Señal
  int csq = modem.getSignalQuality();
  int dbm = (csq == 99) ? 0 : (-114 + 2 * csq);
  Serial.printf("\n   📶 Señal CSQ: %d", csq);
  if (csq == 99) {
    Serial.println(" (sin señal detectable)");
  } else if (csq < 10) {
    Serial.printf(" (%d dBm) — DÉBIL ⚠️\n", dbm);
  } else if (csq < 20) {
    Serial.printf(" (%d dBm) — ACEPTABLE 🟡\n", dbm);
  } else {
    Serial.printf(" (%d dBm) — BUENA 🟢\n", dbm);
  }

  // Listar redes disponibles (puede tardar ~30 seg)
  if (!paso_red) {
    Serial.println("\n   Buscando redes disponibles (tarda ~30 seg)...");
    SerialAT.println("AT+COPS=?");
    unsigned long scanStart = millis();
    String redes = "";
    while (millis() - scanStart < 45000) {
      if (SerialAT.available()) {
        redes += (char)SerialAT.read();
      }
    }
    redes.trim();
    Serial.printf("   Redes encontradas: %s\n", redes.c_str());
  }

  if (paso_red) {
    Serial.println("\n   ✅ Registrado en red celular");
  } else {
    Serial.println("\n   ❌ No se pudo registrar en la red");
    Serial.println("   → Mala cobertura en tu ubicación");
    Serial.println("   → SIM sin servicio activo");
    Serial.println("   → Antena GSM desconectada/dañada");
    imprimirResumen();
    return;
  }
  Serial.println();

  // ==========================================
  // PASO 4: Conexión GPRS (datos)
  // ==========================================
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  Serial.println("🌐 PASO 4: Conexión GPRS (datos móviles)");
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  Serial.printf("   APN: %s\n", APN);
  Serial.printf("   Usuario: %s\n", APN_USER);
  Serial.printf("   Contraseña: %s\n", APN_PASS);
  Serial.println("   Conectando GPRS...");

  // Desconectar primero por si acaso
  modem.gprsDisconnect();
  delay(1000);

  for (int intento = 1; intento <= 3; intento++) {
    if (modem.gprsConnect(APN, APN_USER, APN_PASS)) {
      paso_gprs = true;
      break;
    }
    Serial.printf("   Intento %d/3 falló. Reintentando en 3 seg...\n", intento);
    delay(3000);
  }

  if (paso_gprs) {
    Serial.println("   ✅ GPRS conectado");
  } else {
    Serial.println("   ❌ GPRS falló");
    Serial.println("   → APN incorrecto para tu operador");
    Serial.println("   → SIM sin plan de datos activo");
    Serial.println("   → Sin saldo");

    // Mostrar APNs comunes de México
    Serial.println("\n   📋 APNs comunes en México:");
    Serial.println("   ┌────────────┬──────────────────────┬──────────┬──────────────┐");
    Serial.println("   │ Operador   │ APN                  │ Usuario  │ Contraseña   │");
    Serial.println("   ├────────────┼──────────────────────┼──────────┼──────────────┤");
    Serial.println("   │ Telcel     │ internet.itelcel.com │ webgprs  │ webgprs2002  │");
    Serial.println("   │ AT&T MX    │ internet             │ (vacío)  │ (vacío)      │");
    Serial.println("   │ Movistar   │ internet.movistar.mx │ movistar │ movistar     │");
    Serial.println("   │ Bait       │ bfreetec.com         │ (vacío)  │ (vacío)      │");
    Serial.println("   └────────────┴──────────────────────┴──────────┴──────────────┘");
    imprimirResumen();
    return;
  }

  // ==========================================
  // PASO 5: Verificar IP y conectividad
  // ==========================================
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  Serial.println("🔗 PASO 5: Conectividad Internet");
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  String ip = modem.getLocalIP();
  Serial.printf("   IP asignada: %s\n", ip.c_str());

  if (ip.length() > 0 && ip != "0.0.0.0") {
    paso_ip = true;
    Serial.println("   ✅ IP válida asignada");
  } else {
    Serial.println("   ❌ No se obtuvo IP");
  }

  // Test TCP directo al broker MQTT
  Serial.printf("\n   Probando conexión TCP a %s:%d ...\n", MQTT_BROKER, MQTT_PORT);
  TinyGsmClient testClient(modem);
  unsigned long tcpStart = millis();
  if (testClient.connect(MQTT_BROKER, MQTT_PORT)) {
    unsigned long tcpTime = millis() - tcpStart;
    Serial.printf("   ✅ Conexión TCP exitosa (%lu ms)\n", tcpTime);
    testClient.stop();
  } else {
    Serial.println("   ❌ No se pudo conectar al broker");
    Serial.println("   → DNS o firewall bloqueando la conexión");
    Serial.println("   → El broker puede estar caído");
  }
  Serial.println();

  // ==========================================
  // PASO 6: Conexión MQTT
  // ==========================================
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  Serial.println("📨 PASO 6: Conexión MQTT");
  Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  mqtt.setServer(MQTT_BROKER, MQTT_PORT);
  mqtt.setBufferSize(512);

  String clientId = "diag-" + String(random(10000));
  Serial.printf("   ClientID: %s\n", clientId.c_str());
  Serial.printf("   Broker: %s:%d\n", MQTT_BROKER, MQTT_PORT);
  Serial.println("   Conectando...");

  if (mqtt.connect(clientId.c_str())) {
    paso_mqtt = true;
    Serial.println("   ✅ MQTT CONECTADO");

    // Publicar mensaje de prueba
    String testTopic = "gps/vehicle/DIAGNOSTICO/ping";
    String testPayload = "{\"test\":true,\"msg\":\"Diagnostico GSM OK\",\"timestamp\":\"" + String(millis()) + "\"}";
    if (mqtt.publish(testTopic.c_str(), testPayload.c_str())) {
      Serial.printf("   ✅ Mensaje de prueba publicado en: %s\n", testTopic.c_str());
    } else {
      Serial.println("   ⚠️  Conectado pero no pudo publicar");
    }
    mqtt.disconnect();
  } else {
    int estado = mqtt.state();
    Serial.printf("   ❌ MQTT falló — estado: %d\n", estado);
    switch (estado) {
      case -4: Serial.println("   → TIMEOUT"); break;
      case -2: Serial.println("   → Conexión TCP falló"); break;
      case  4: Serial.println("   → Credenciales rechazadas"); break;
      case  5: Serial.println("   → No autorizado"); break;
      default: Serial.printf("   → Código: %d\n", estado); break;
    }
  }
  Serial.println();

  imprimirResumen();
}

void imprimirResumen() {
  Serial.println();
  Serial.println("╔══════════════════════════════════════════════════╗");
  Serial.println("║          📋 RESUMEN DE DIAGNÓSTICO               ║");
  Serial.println("╠══════════════════════════════════════════════════╣");
  Serial.printf( "║  1. UART SIM800L:      %s                    ║\n", paso_uart ? "✅ OK    " : "❌ FALLÓ ");
  Serial.printf( "║  2. Tarjeta SIM:       %s                    ║\n", paso_sim  ? "✅ OK    " : "❌ FALLÓ ");
  Serial.printf( "║  3. Red celular:       %s                    ║\n", paso_red  ? "✅ OK    " : "❌ FALLÓ ");
  Serial.printf( "║  4. GPRS (datos):      %s                    ║\n", paso_gprs ? "✅ OK    " : "❌ FALLÓ ");
  Serial.printf( "║  5. Internet (IP):     %s                    ║\n", paso_ip   ? "✅ OK    " : "❌ FALLÓ ");
  Serial.printf( "║  6. MQTT broker:       %s                    ║\n", paso_mqtt ? "✅ OK    " : "❌ FALLÓ ");
  Serial.println("╠══════════════════════════════════════════════════╣");

  if (paso_mqtt) {
    Serial.println("║                                                  ║");
    Serial.println("║  🟢 TODO FUNCIONA PERFECTAMENTE                  ║");
    Serial.println("║  El GSM puede enviar datos por MQTT.             ║");
    Serial.println("║                                                  ║");
    digitalWrite(LED_GSM, HIGH);
  } else if (paso_gprs) {
    Serial.println("║                                                  ║");
    Serial.println("║  🟡 Internet OK pero MQTT falló                  ║");
    Serial.println("║  Verifica el broker o credenciales.              ║");
    Serial.println("║                                                  ║");
  } else if (paso_red) {
    Serial.println("║                                                  ║");
    Serial.println("║  🟠 Red OK pero sin datos móviles                ║");
    Serial.println("║  Verifica: saldo, plan de datos, APN.            ║");
    Serial.println("║                                                  ║");
  } else if (paso_sim) {
    Serial.println("║                                                  ║");
    Serial.println("║  🔴 SIM OK pero sin red celular                  ║");
    Serial.println("║  → Sin cobertura en tu zona                      ║");
    Serial.println("║  → Antena GSM desconectada                       ║");
    Serial.println("║  → SIM sin servicio activo                       ║");
    Serial.println("║                                                  ║");
  } else if (paso_uart) {
    Serial.println("║                                                  ║");
    Serial.println("║  🔴 Módulo responde pero SIM no detectada        ║");
    Serial.println("║  → Inserta la SIM correctamente                  ║");
    Serial.println("║  → Limpia los contactos                          ║");
    Serial.println("║                                                  ║");
  } else {
    Serial.println("║                                                  ║");
    Serial.println("║  🔴 SIM800L NO RESPONDE                          ║");
    Serial.println("║  → Sin alimentación suficiente                   ║");
    Serial.println("║  → Módulo dañado                                 ║");
    Serial.println("║  → Pines TX/RX incorrectos                      ║");
    Serial.println("║                                                  ║");
  }

  Serial.println("╚══════════════════════════════════════════════════╝");
  Serial.println("\n💡 Presiona RESET en el ESP32 para repetir el diagnóstico.\n");
}

void loop() {
  // Parpadeo del LED según resultado
  if (paso_mqtt) {
    digitalWrite(LED_GSM, HIGH);  // Fijo = todo OK
  } else if (paso_red) {
    digitalWrite(LED_GSM, (millis() / 1000) % 2);  // Lento = red pero sin datos
  } else if (paso_uart) {
    digitalWrite(LED_GSM, (millis() / 300) % 2);   // Rápido = módulo vivo pero sin red
  } else {
    digitalWrite(LED_GSM, LOW);  // Apagado = muerto
  }
  delay(100);
}
