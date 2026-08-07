// ============================================================
// 📶 MONITOR DE SEÑAL GSM EN TIEMPO REAL - TTGO T-Call v1.4
// Muestra continuamente (cada 1.5 seg) la señal (CSQ y dBm),
// la red celular registrada y el operador.
// ============================================================

#define TINY_GSM_MODEM_SIM800
#define TINY_GSM_RX_BUFFER 512

#include <TinyGsmClient.h>
#include <Wire.h>

// --- Pines TTGO T-Call v1.4 ---
#define MODEM_TX         27
#define MODEM_RX         26
#define MODEM_PWKEY      4
#define MODEM_RST        5
#define MODEM_POWER_ON   23
#define I2C_SDA          21
#define I2C_SCL          22
#define LED_GSM          14  // LED indicador de señal

HardwareSerial SerialAT(1);
TinyGsm modem(SerialAT);

unsigned long lastCheck = 0;
const unsigned long CHECK_INTERVAL = 1500; // Mide cada 1.5 segundos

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
  delay(2000);
}

void setup() {
  Serial.begin(115200);
  delay(500);
  pinMode(LED_GSM, OUTPUT);
  digitalWrite(LED_GSM, LOW);

  Serial.println();
  Serial.println("╔══════════════════════════════════════════════════════════╗");
  Serial.println("║   📶 MONITOR DE SEÑAL GSM / SIM800L EN TIEMPO REAL      ║");
  Serial.println("║   Mide la intensidad de señal (CSQ y dBm) constantemente  ║");
  Serial.println("║   Mueve el dispositivo o la antena para ver los cambios  ║");
  Serial.println("╚══════════════════════════════════════════════════════════╝");
  Serial.println();

  Serial.println("[PWR] Encendiendo módem SIM800L...");
  powerOnModem();

  SerialAT.begin(115200, SERIAL_8N1, MODEM_RX, MODEM_TX);
  delay(1000);

  // Probar comunicación UART
  Serial.print("[AT] Verificando comunicación con módem: ");
  bool responder = false;
  for (int i = 0; i < 5; i++) {
    SerialAT.println("AT");
    delay(300);
    if (SerialAT.available()) {
      responder = true;
      while (SerialAT.available()) SerialAT.read();
      break;
    }
  }

  if (responder) {
    Serial.println("✅ OK");
  } else {
    Serial.println("❌ Sin respuesta del módem.");
  }

  // Configuración base sin sleep
  SerialAT.println("AT+CSCLK=0");
  delay(200);
  SerialAT.println("AT+CREG=1");
  delay(200);
  SerialAT.println("AT+COPS=0"); // Registro automático
  delay(500);

  Serial.println("\nIniciando monitoreo en vivo (cada 1.5 seg)...");
  Serial.println("────────────────────────────────────────────────────────────────────────────────");
  Serial.println(" HORARIO  │ CSQ │   dBm   │ REGISTRO EN RED    │ OPERADOR │ BARRA DE SEÑAL");
  Serial.println("────────────────────────────────────────────────────────────────────────────────");
}

void loop() {
  if (millis() - lastCheck >= CHECK_INTERVAL) {
    lastCheck = millis();

    // 1. Obtener CSQ (0 a 31, o 99 si no hay medida)
    int csq = modem.getSignalQuality();
    int dbm = (csq == 99 || csq == 0) ? -114 : (-114 + 2 * csq);

    // 2. Obtener estado de registro en red (AT+CREG?)
    SerialAT.println("AT+CREG?");
    delay(100);
    String cregResp = "";
    while (SerialAT.available()) cregResp += (char)SerialAT.read();

    int regStatus = -1;
    int comma = cregResp.indexOf(',');
    if (comma != -1 && comma + 1 < (int)cregResp.length()) {
      regStatus = cregResp.charAt(comma + 1) - '0';
    }

    String estadoRed;
    switch (regStatus) {
      case 1:  estadoRed = "✅ Registrado (Local) "; break;
      case 5:  estadoRed = "✅ Registrado (Roaming)"; break;
      case 2:  estadoRed = "🟡 Buscando red...    "; break;
      case 3:  estadoRed = "❌ Registro Denegado  "; break;
      case 0:  estadoRed = "❌ No Registrado      "; break;
      default: estadoRed = "❓ Desconocido        "; break;
    }

    // 3. Obtener Operador (AT+COPS?)
    String operador = "Buscando...";
    if (regStatus == 1 || regStatus == 5) {
      String ops = modem.getOperator();
      if (ops.length() > 0) operador = ops;
    }

    // 4. Construir barra gráfica visual de 20 bloques
    int bloques = 0;
    if (csq != 99 && csq > 0) {
      bloques = map(csq, 1, 31, 1, 20);
    }

    String barra = "[";
    for (int i = 0; i < 20; i++) {
      if (i < bloques) barra += "█";
      else barra += "░";
    }
    barra += "]";

    // 5. Calidad textual
    String calidad;
    if (csq == 99 || csq == 0) calidad = "🔴 Nula";
    else if (csq < 7)          calidad = "🔴 Muy Mala";
    else if (csq < 13)         calidad = "🟠 Débil";
    else if (csq < 20)         calidad = "🟡 Regular";
    else if (csq < 26)         calidad = "🟢 Buena";
    else                       calidad = "🟢 Excelente";

    // 6. Imprimir fila en el Serial Monitor
    unsigned long seg = millis() / 1000;
    Serial.printf(" %02lu:%02lu:%02lu │ %2d  │ %4d dBm │ %s │ %-8.8s │ %s %s\n",
                  (seg / 3600) % 24, (seg / 60) % 60, seg % 60,
                  (csq == 99) ? 0 : csq,
                  dbm,
                  estadoRed.c_str(),
                  operador.c_str(),
                  barra.c_str(),
                  calidad.c_str());

    // 7. Feedback visual con el LED GSM (Pin 14)
    if (regStatus == 1 || regStatus == 5) {
      digitalWrite(LED_GSM, HIGH); // Encendido fijo = Registrado en Red
    } else {
      digitalWrite(LED_GSM, (millis() / 250) % 2); // Parpadeo rápido = Buscando/Sin red
    }
  }
}
