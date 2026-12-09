// All app logic in external file — required by strict CSP (no inline scripts)
const out = (t, cls) => {
  const el = document.getElementById('result');
  el.innerHTML = `<span class="${cls}">${t}</span>`;
};

async function testNotification() {
  try {
    if (!('Notification' in window)) throw new Error('Notification API not available');
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      new Notification('Test', { body: 'Notifications are allowed!' });
      out('Notification permission: granted ✓', 'ok');
    } else {
      out(`Notification permission: ${perm}`, 'warn');
    }
  } catch (e) {
    out('Notification failed: ' + e.message, 'fail');
  }
}

async function testGeo() {
  try {
    const pos = await window.api.getLocation();
    out('Geolocation: ' + JSON.stringify(pos), 'ok');
  } catch (e) {
    out('Geolocation denied: ' + e.message, 'fail');
  }
}

async function testCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    stream.getTracks().forEach(t => t.stop());
    out('Camera: allowed (unexpected!)', 'warn');
  } catch (e) {
    out('Camera denied: ' + e.name, 'fail');
  }
}

// Demo: CSP blocks eval
try {
  eval('1+1');
  out('CSP: eval allowed (BAD)', 'fail');
} catch (e) {
  document.getElementById('result').innerHTML +=
    '<br><span class="ok">CSP blocks eval ✓</span>';
}
