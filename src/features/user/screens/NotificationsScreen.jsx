const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px" },
  item: (read) => ({
    display: "flex", alignItems: "flex-start", gap: "14px",
    padding: "16px 0", borderBottom: "1px solid #f0f0f5",
    opacity: read ? 0.6 : 1,
  }),
  dot: (color) => ({ width: "10px", height: "10px", background: color, marginTop: "5px", flexShrink: 0 }),
  itemTitle: { fontSize: "14px", fontWeight: 600, color: "#1a1a2e", marginBottom: "2px" },
  itemText: { fontSize: "13px", color: "#5a5a72", lineHeight: 1.5 },
  itemTime: { fontSize: "12px", color: "#9898a9", marginTop: "4px" },
};

const NOTIFS = [
  { title: "Claim Processed — ₹480 PAID", text: "Heavy Rain (4 hrs) in Kondapur zone. Amount credited to UPI.", time: "Today, 6:42 PM", color: "#16a34a", read: false },
  { title: "Heavy Rain Alert — Kondapur", text: "Rainfall 73mm/hr detected. Your claim is being processed automatically.", time: "Today, 4:15 PM", color: "#ea580c", read: false },
  { title: "Policy Renewed", text: "Standard Plan renewed for ₹57/week. Coverage valid till Mar 25.", time: "Mar 17, 12:00 AM", color: "#4361ee", read: true },
  { title: "Curfew Event — ₹600 PAID", text: "Curfew active for 5 hours in Gachibowli. Payout settled.", time: "Mar 16, 11:30 PM", color: "#16a34a", read: true },
  { title: "AQI Spike — No Action", text: "AQI level 180 in Madhapur. Below threshold, no payout triggered.", time: "Mar 15, 3:00 PM", color: "#9898a9", read: true },
];

function NotificationsScreen() {
  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>Notifications</div>
      <div style={s.card}>
        {NOTIFS.map((n, i) => (
          <div key={i} style={s.item(n.read)}>
            <div style={s.dot(n.color)} />
            <div>
              <div style={s.itemTitle}>{n.title}</div>
              <div style={s.itemText}>{n.text}</div>
              <div style={s.itemTime}>{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotificationsScreen;
