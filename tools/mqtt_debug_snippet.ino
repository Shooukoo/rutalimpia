// ============================================================
// REEMPLAZA tu función ensureMqttConnected() con esta versión
// que tiene diagnóstico completo para encontrar el problema.
// ============================================================

bool ensureMqttConnected() {
  if (mqtt.connected()) return true;

  Serial.println("\n🔍 [DIAG] === DIAGNÓSTICO DE CONEXIÓN ===");

  // 1. Verificar registro en red celular
  bool registrado = modem.isNetworkConnected();
  Serial.printf("🔍 [DIAG] Red celular registrada: %s\n", registrado ? "SÍ ✅" : "NO ❌");
  if (!registrado) {
    Serial.println("🔍 [DIAG] Esperando red celular (30s)...");
    if (!modem.waitForNetwork(30000L)) {
      Serial.println("🔍 [DIAG] ❌ No se logró registrar en la red celular.");
      return false;
    }
    Serial.println("🔍 [DIAG] ✅ Red celular encontrada.");
  }

  // 2. Verificar GPRS
  bool gprsOk = modem.isGprsConnected();
  Serial.printf("🔍 [DIAG] GPRS conectado: %s\n", gprsOk ? "SÍ ✅" : "NO ❌");
  if (!gprsOk) {
    Serial.printf("🔍 [DIAG] Conectando GPRS con APN: %s ...\n", APN);
    gprsOk = modem.gprsConnect(APN, APN_USER, APN_PASS);
    Serial.printf("🔍 [DIAG] Resultado GPRS: %s\n", gprsOk ? "CONECTADO ✅" : "FALLÓ ❌");
    if (!gprsOk) {
      return false;
    }
  }

  // 3. Verificar señal
  int csq = modem.getSignalQuality();
  Serial.printf("🔍 [DIAG] Señal CSQ: %d (0=malo, 31=excelente, 99=desconocido)\n", csq);

  // 4. Verificar IP asignada
  String ip = modem.getLocalIP();
  Serial.printf("🔍 [DIAG] IP asignada: %s\n", ip.c_str());

  // 5. Intentar conectar a MQTT
  String clientId = "esp32-" + String(VEHICLE_ID);
  Serial.printf("🔍 [DIAG] Conectando MQTT a %s:%d con clientId: %s\n", MQTT_BROKER, MQTT_PORT, clientId.c_str());
  
  bool mqttOk = mqtt.connect(clientId.c_str());
  Serial.printf("🔍 [DIAG] Resultado MQTT: %s\n", mqttOk ? "CONECTADO ✅" : "FALLÓ ❌");
  
  if (!mqttOk) {
    int estado = mqtt.state();
    Serial.printf("🔍 [DIAG] mqtt.state() = %d\n", estado);
    // Códigos PubSubClient:
    // -4 = MQTT_CONNECTION_TIMEOUT
    // -3 = MQTT_CONNECTION_LOST
    // -2 = MQTT_CONNECT_FAILED
    // -1 = MQTT_DISCONNECTED
    //  0 = MQTT_CONNECTED
    //  1 = MQTT_CONNECT_BAD_PROTOCOL
    //  2 = MQTT_CONNECT_BAD_CLIENT_ID
    //  3 = MQTT_CONNECT_UNAVAILABLE
    //  4 = MQTT_CONNECT_BAD_CREDENTIALS
    //  5 = MQTT_CONNECT_UNAUTHORIZED
    switch (estado) {
      case -4: Serial.println("🔍 [DIAG] → TIMEOUT: No se pudo alcanzar el broker"); break;
      case -3: Serial.println("🔍 [DIAG] → Conexión perdida"); break;
      case -2: Serial.println("🔍 [DIAG] → Conexión TCP falló (DNS o firewall)"); break;
      case -1: Serial.println("🔍 [DIAG] → Desconectado"); break;
      case  1: Serial.println("🔍 [DIAG] → Protocolo MQTT inválido"); break;
      case  2: Serial.println("🔍 [DIAG] → ClientID rechazado"); break;
      case  3: Serial.println("🔍 [DIAG] → Servidor no disponible"); break;
      case  4: Serial.println("🔍 [DIAG] → Credenciales incorrectas"); break;
      case  5: Serial.println("🔍 [DIAG] → No autorizado"); break;
    }
  }

  Serial.println("🔍 [DIAG] === FIN DIAGNÓSTICO ===\n");
  return mqttOk;
}
