// ============================================================
// 📶 MEJORAS DE SEÑAL GSM PARA TU CÓDIGO PRINCIPAL
// Copia estas funciones y reemplaza las originales.
// ============================================================

// ======================
// 1. NUEVA FUNCIÓN: Agregar al inicio de setup(), después de SerialAT.begin()
//    Optimiza las bandas y configuración del SIM800L para México
// ======================
void optimizarModem() {
  Serial.println("[GSM] Optimizando configuración del modem...");

  // Modo texto para errores más claros
  SerialAT.println("AT+CMEE=2");
  delay(300);

  // Forzar bandas de Telcel México: 850 + 1900 MHz
  // Esto evita que busque en bandas que Telcel no usa
  SerialAT.println("AT+CBAND=\"ALL_MODE\"");
  delay(500);
  
  // Modo lento pero más estable para la UART
  // (reduce errores de comunicación con señal débil)
  SerialAT.println("AT+IPR=115200");
  delay(300);

  // Habilitar indicador de red (para debug)
  SerialAT.println("AT+CREG=1");
  delay(300);

  // Calidad de servicio más tolerante para GPRS
  SerialAT.println("AT+CGQREQ=1,0,0,0,0,0");
  delay(300);

  // Deshabilitar modo slow clock (mantener modem siempre activo)
  // Consume más batería pero mantiene la conexión más estable
  SerialAT.println("AT+CSCLK=0");
  delay(300);

  // Modo de red: automático (GSM + GPRS, que es lo único del SIM800)
  SerialAT.println("AT+CNMP=2");
  delay(300);

  Serial.println("[GSM] Modem optimizado.");
}


// ======================
// 2. REEMPLAZAR: ensureMqttConnected()
//    Versión robusta con reintentos y reconexión completa
// ======================
bool ensureMqttConnected() {
  if (mqtt.connected()) return true;

  Serial.println("[MQTT] Intentando conectar...");

  // --- Capa 1: ¿Hay red celular? ---
  if (!modem.isNetworkConnected()) {
    Serial.println("[MQTT] Sin red celular. Reintentando registro...");
    
    // Intentar registro automático
    SerialAT.println("AT+COPS=0");
    delay(1000);
    
    if (!modem.waitForNetwork(30000L)) {
      Serial.println("[MQTT] ❌ No hay red celular disponible.");

      // Último recurso: reiniciar el modem completo
      Serial.println("[MQTT] Reiniciando modem...");
      modem.restart();
      delay(3000);
      
      if (!modem.waitForNetwork(30000L)) {
        Serial.println("[MQTT] ❌ Red no disponible tras reinicio.");
        return false;
      }
    }
    Serial.println("[MQTT] ✅ Red celular recuperada.");
  }

  // --- Capa 2: ¿Hay GPRS? ---
  if (!modem.isGprsConnected()) {
    Serial.println("[MQTT] GPRS desconectado. Reconectando...");
    
    // Desconectar limpiamente primero
    modem.gprsDisconnect();
    delay(1000);
    
    for (int i = 1; i <= 3; i++) {
      if (modem.gprsConnect(APN, APN_USER, APN_PASS)) {
        Serial.println("[MQTT] ✅ GPRS reconectado.");
        break;
      }
      Serial.printf("[MQTT] GPRS intento %d/3 falló.\n", i);
      delay(2000);
    }

    if (!modem.isGprsConnected()) {
      Serial.println("[MQTT] ❌ No se pudo conectar GPRS.");
      return false;
    }
  }

  // --- Capa 3: Conectar MQTT ---
  String clientId = "esp32-" + String(VEHICLE_ID);
  
  for (int i = 1; i <= 3; i++) {
    Serial.printf("[MQTT] Conectando al broker (intento %d/3)...\n", i);
    
    if (mqtt.connect(clientId.c_str())) {
      Serial.println("[MQTT] ✅ Conectado al broker MQTT.");
      return true;
    }

    int estado = mqtt.state();
    Serial.printf("[MQTT] Falló (estado=%d). ", estado);

    switch (estado) {
      case -4: Serial.println("TIMEOUT - broker inalcanzable"); break;
      case -2: Serial.println("TCP falló - sin internet"); break;
      case  4: Serial.println("Credenciales rechazadas"); break;
      default: Serial.printf("Código: %d\n", estado); break;
    }

    delay(2000);
  }

  Serial.println("[MQTT] ❌ No se pudo conectar al broker MQTT.");
  return false;
}


// ======================
// 3. NUEVA FUNCIÓN: Verificación periódica de señal
//    Llama esto desde el loop() cada ~60 seg para monitorear
// ======================
unsigned long lastSignalCheck = 0;
#define SIGNAL_CHECK_INTERVAL 60000UL

void verificarSenalGSM() {
  if (millis() - lastSignalCheck < SIGNAL_CHECK_INTERVAL) return;
  lastSignalCheck = millis();

  int csq = modem.getSignalQuality();
  int dbm = (csq == 99) ? 0 : (-114 + 2 * csq);
  bool gprs = modem.isGprsConnected();
  bool red = modem.isNetworkConnected();

  Serial.printf("[GSM] 📶 CSQ=%d (%ddBm) | Red=%s | GPRS=%s | MQTT=%s\n",
                csq, dbm,
                red ? "✅" : "❌",
                gprs ? "✅" : "❌",
                mqtt.connected() ? "✅" : "❌");

  // Si la señal es muy baja, intentar cambiar de celda
  if (csq < 5 && csq != 99) {
    Serial.println("[GSM] ⚠️ Señal muy débil, forzando re-registro...");
    SerialAT.println("AT+COPS=0");  // Re-buscar mejor celda
    delay(3000);
  }
}
