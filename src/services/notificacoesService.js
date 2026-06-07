import * as Notifications from "expo-notifications";

// Notificações locais simuladas. Em ambientes sem suporte (ex.: navegador),
// as chamadas falham silenciosamente e o app exibe o feedback em tela.
let configurado = false;

function configurar() {
  if (configurado) return;
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: false,
        shouldSetBadge: false
      })
    });
  } catch (e) {
    // ambiente sem suporte a notificações
  }
  configurado = true;
}

export async function notificar(titulo, corpo) {
  configurar();
  try {
    let { status } = await Notifications.getPermissionsAsync();
    if (status !== "granted") {
      status = (await Notifications.requestPermissionsAsync()).status;
    }
    if (status !== "granted") return false;

    await Notifications.scheduleNotificationAsync({
      content: { title: titulo, body: corpo },
      trigger: null
    });
    return true;
  } catch (e) {
    return false;
  }
}
