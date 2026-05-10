import { GlassCard } from "@/components/ui/GlassCard";
import { Wallet, ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";

export default function Dashboard() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
        <GlassCard glowColor="primary">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>Total Net Worth</p>
              <h2 style={{ fontSize: "2rem", margin: 0 }}>$124,500.00</h2>
            </div>
            <div style={{ background: "rgba(0, 229, 255, 0.1)", padding: "0.5rem", borderRadius: "8px" }}>
              <Wallet color="var(--primary)" size={24} />
            </div>
          </div>
          <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "var(--success)" }}>
            <ArrowUpRight size={16} />
            <span>+2.4% from last month</span>
          </div>
        </GlassCard>

        <GlassCard glowColor="success">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>Monthly Income</p>
              <h2 style={{ fontSize: "2rem", margin: 0 }}>$8,400.00</h2>
            </div>
            <div style={{ background: "rgba(57, 255, 20, 0.1)", padding: "0.5rem", borderRadius: "8px" }}>
              <ArrowUpRight color="var(--success)" size={24} />
            </div>
          </div>
          <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "var(--success)" }}>
            <ArrowUpRight size={16} />
            <span>+5.1% from last month</span>
          </div>
        </GlassCard>

        <GlassCard glowColor="danger">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>Monthly Expenses</p>
              <h2 style={{ fontSize: "2rem", margin: 0 }}>$3,200.00</h2>
            </div>
            <div style={{ background: "rgba(255, 0, 85, 0.1)", padding: "0.5rem", borderRadius: "8px" }}>
              <ArrowDownRight color="var(--danger)" size={24} />
            </div>
          </div>
          <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "var(--danger)" }}>
            <ArrowUpRight size={16} />
            <span>+1.2% from last month</span>
          </div>
        </GlassCard>
      </div>

      {/* Main Content Area */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.5rem" }}>
        <GlassCard>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
            <Activity color="var(--primary)" />
            <h3 style={{ margin: 0 }}>Cash Flow Overview</h3>
          </div>
          <div style={{ height: "300px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", border: "1px dashed var(--surface-border)", borderRadius: "8px" }}>
            [Interactive Chart Placeholder]
          </div>
        </GlassCard>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <GlassCard glowColor="secondary">
            <h3 style={{ margin: 0, marginBottom: "1rem" }}>Current Goal</h3>
            <div style={{ marginBottom: "0.5rem", display: "flex", justifyContent: "space-between" }}>
              <span>Emergency Fund</span>
              <span style={{ color: "var(--secondary)", fontWeight: "bold" }}>65%</span>
            </div>
            <div style={{ width: "100%", height: "8px", background: "rgba(255, 255, 255, 0.1)", borderRadius: "4px", overflow: "hidden" }}>
              <div style={{ width: "65%", height: "100%", background: "var(--secondary)", boxShadow: "0 0 10px var(--secondary)" }} />
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "1rem" }}>
              $6,500 / $10,000 saved
            </p>
          </GlassCard>

          <GlassCard>
            <h3 style={{ margin: 0, marginBottom: "1rem" }}>Recent Transactions</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { name: "Grocery Store", amount: "-$120.50", date: "Today" },
                { name: "Salary Deposit", amount: "+$4,200.00", date: "Yesterday", pos: true },
                { name: "Electric Bill", amount: "-$85.00", date: "Oct 12" }
              ].map((tx, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "0.5rem", borderBottom: i !== 2 ? "1px solid var(--surface-border)" : "none" }}>
                  <div>
                    <div style={{ fontWeight: 500 }}>{tx.name}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{tx.date}</div>
                  </div>
                  <div style={{ color: tx.pos ? "var(--success)" : "inherit", fontWeight: tx.pos ? "bold" : "normal" }}>
                    {tx.amount}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
