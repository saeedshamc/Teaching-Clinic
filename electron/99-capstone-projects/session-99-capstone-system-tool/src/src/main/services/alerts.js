const { Notification } = require("electron");
const Store = require("electron-store");

const store = new Store();
const alerts = {
  cpu: { threshold: 80, enabled: true, lastFired: 0 },
  memory: { threshold: 85, enabled: true, lastFired: 0 },
  disk: { threshold: 90, enabled: true, lastFired: 0 },
};

const COOLDOWN = 60000; // 1 minute between same alerts

function checkAlerts(stats) {
  const fired = [];

  if (alerts.cpu.enabled && stats.cpu > alerts.cpu.threshold) {
    if (Date.now() - alerts.cpu.lastFired > COOLDOWN) {
      fired.push({ type: "cpu", value: stats.cpu, threshold: alerts.cpu.threshold });
      alerts.cpu.lastFired = Date.now();
    }
  }

  if (alerts.memory.enabled && stats.memory.percent > alerts.memory.threshold) {
    if (Date.now() - alerts.memory.lastFired > COOLDOWN) {
      fired.push({ type: "memory", value: stats.memory.percent, threshold: alerts.memory.threshold });
      alerts.memory.lastFired = Date.now();
    }
  }

  if (alerts.disk.enabled && stats.disk.percent > alerts.disk.threshold) {
    if (Date.now() - alerts.disk.lastFired > COOLDOWN) {
      fired.push({ type: "disk", value: stats.disk.percent, threshold: alerts.disk.threshold });
      alerts.disk.lastFired = Date.now();
    }
  }

  // Send notifications
  fired.forEach(alert => {
    if (Notification.isSupported()) {
      new Notification({
        title: `⚠️ High ${alert.type.toUpperCase()}`,
        body: `${alert.type} usage at ${alert.value}% (threshold: ${alert.threshold}%)`,
      }).show();
    }
  });

  return fired;
}

function getAlertConfig() {
  return alerts;
}

function setAlertConfig(type, config) {
  if (alerts[type]) {
    Object.assign(alerts[type], config);
    store.set(`alert_${type}`, alerts[type]);
  }
}

module.exports = { checkAlerts, getAlertConfig, setAlertConfig };
