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
#define LED_GSM          14

HardwareSerial SerialAT(1);
TinyGsm modem(SerialAT);

// Prototipos
void powerOnModem();
void imprimirBarra(int csq);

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

  Serial.println();
  Serial.println("╔══════════════════════════════════════════╗");
  Serial.println("║  📶 TEST DE SEÑAL GSM - SIM800L          ║");
  Serial.println("║  Muestra CSQ cada 3 segundos.            ║");
  Serial.println("║  Mueve la antena y observa los cambios.  ║");
  Serial.println("╚══════════════════════════════════════════╝");
  Serial.println();

  Serial.println("[INIT] Encendiendo modem...");
  powerOnModem();
  SerialAT.begin(115200, SERIAL_8N1, MODEM_RX, MODEM_TX);
  delay(3000);

  // Verificar comunicación
  Serial.println("[INIT] Probando AT...");
  for (int i = 0; i < 5; i++) {
    SerialAT.println("AT");
    delay(500);
    if (SerialAT.available()) {
      while (SerialAT.available()) SerialAT.read(); // limpiar
      Serial.println("[INIT] ✅ SIM800L responde.");
      break;
    }
    if (i == 4) {
      Serial.println("[INIT] ❌ SIM800L no responde. Revisa conexiones.");
      while(1) delay(1000);
    }
  }

  // Reiniciar modem
  Serial.println("[INIT] Reiniciando modem...");
  modem.restart();
  delay(2000);

  // Desactivar sleep
  SerialAT.println("AT+CSCLK=0");
  delay(300);

  // Verificar SIM
  SerialAT.println("AT+CPIN?");
  delay(1000);
  String sim = "";
  while (SerialAT.available()) sim += (char)SerialAT.read();
  sim.trim();
  Serial.printf("[INIT] SIM: %s\n", sim.c_str());

  // Registro automático
  SerialAT.println("AT+COPS=0");
  delay(1000);
  SerialAT.println("AT+CREG=1");
  delay(300);

  Serial.println("[INIT] Esperando red (30 seg)...");
  bool red = modem.waitForNetwork(30000L);
  Serial.printf("[INIT] Red: %s\n\n", red ? "✅ Encontrada" : "❌ No encontrada (seguimos midiendo)");

  Serial.println("════════════════════════════════════════════════════════");
  Serial.println(" CSQ │  dBm  │ Señal                  │ Red   │ Banda");
  Serial.println("═════╪═══════╪════════════════════════╪═══════╪══════");
}

void loop() {
  // Leer CSQ
  int csq = modem.getSignalQuality();
  int dbm = (csq == 99) ? 0 : (-114 + 2 * csq);

  // Leer estado de red
  bool red = modem.isNetworkConnected();

  // Leer banda actual
  SerialAT.println("AT+CBAND?");
  delay(300);
  String banda = "";
  while (SerialAT.available()) {
    char c = SerialAT.read();
    if (c >= 32) banda += c;
  }
  // Limpiar respuesta
  int idx = banda.indexOf("CBAND:");
  if (idx >= 0) banda = banda.substring(idx + 6);
  banda.trim();
  if (banda.indexOf("OK") >= 0) banda = banda.substring(0, banda.indexOf("OK"));
  banda.trim();

  // Calidad
  const char* calidad;
  if (csq == 99)     calidad = "❓ No medible    ";
  else if (csq == 0) calidad = "🔴 SIN SEÑAL     ";
  else if (csq < 5)  calidad = "🔴 Muy débil     ";
  else if (csq < 10) calidad = "🟠 Débil         ";
  else if (csq < 15) calidad = "🟡 Regular       ";
  else if (csq < 20) calidad = "🟢 Buena         ";
  else if (csq < 25) calidad = "🟢 Muy buena     ";
  else               calidad = "🟢 Excelente     ";

  // Imprimir línea
  Serial.printf(" %3d │ %4d  │ %s │  %s  │ %s\n",
                csq, dbm, calidad,
                red ? "✅" : "❌",
                banda.c_str());

  // Barra visual
  imprimirBarra(csq);

  // LED
  if (csq > 0 && csq != 99) {
    digitalWrite(LED_GSM, HIGH);
  } else {
    digitalWrite(LED_GSM, (millis() / 200) % 2);
  }

  delay(3000);
}

void imprimirBarra(int csq) {
  int nivel = (csq == 99) ? 0 : csq;
  int barras = nivel * 30 / 31;  // max 30 bloques

  Serial.print("     │       │ [");
  for (int i = 0; i < 30; i++) {
    if (i < barras) Serial.print("█");
    else Serial.print("░");
  }
  Serial.printf("] %d/31\n", nivel);
  Serial.println("─────┼───────┼────────────────────────┼───────┼──────");
}
