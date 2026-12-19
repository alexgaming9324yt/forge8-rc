const fs = require("fs");
const http = require("http");
const path = require("path");

const PORT = process.env.PORT || 8787;
const QUEUE_FILE = path.join(__dirname, "dropoff_queue.jsonl");

function normalizeCarrier(input) {
  const v = String(input || "").toLowerCase();
  if (v.includes("skroutz") || v.includes("locker")) return "SKROUTZ_LAST_MILE";
  if (v.includes("dhl")) return "DHL_FALLBACK";
  return "ELTA_FALLBACK";
}

function buildDropoffSlip(order) {
  const carrier = normalizeCarrier(order.carrier || order.shipping_method);
  const slip = {
    queued_at: new Date().toISOString(),
    order_id: order.order_id || `F8-${Date.now()}`,
    tier: order.tier || "Base Chassis Kit",
    carrier,
    locker_or_notes: order.locker_notes || order.notes || "Manual check required",
    status: "PENDING_MANUAL_ACCEPTANCE",
    note: "Receipt/label may be delayed until solo operator is at desk."
  };
  fs.appendFileSync(QUEUE_FILE, JSON.stringify(slip) + "\n", "utf8");
  return slip;
}

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/webhook/order") {
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => {
      try {
        const order = JSON.parse(body || "{}");
        const slip = buildDropoffSlip(order);
        console.log("[FORGE-8 DROP-OFF]", JSON.stringify(slip));
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true, slip }));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: false, error: "Not found" }));
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`FORGE-8 drop-off queue listening on http://127.0.0.1:${PORT}/webhook/order`);
});
