import { useState, useEffect, useCallback, useMemo } from "react";

const fmt = (n) => {
  if (isNaN(n) || !isFinite(n)) return "—";
  return "৳" + Number(n).toLocaleString("en-BD", { maximumFractionDigits: 2 });
};
const fmtN = (n, dec = 2) => {
  if (isNaN(n) || !isFinite(n)) return "—";
  return Number(n).toLocaleString("en-BD", { maximumFractionDigits: dec });
};

const CALCS = [
  { id: "basic", icon: "⊞", label: "Basic Calculator", desc: "Add, subtract, multiply, divide", category: "Basic" },
  { id: "profit", icon: "📈", label: "Profit & Loss", desc: "Calculate profit, loss & margin", category: "Business" },
  { id: "discount", icon: "🏷️", label: "Discount", desc: "Find price after discount", category: "Shopping" },
  { id: "vat", icon: "🧾", label: "VAT Calculator", desc: "Bangladesh VAT 15% calc", category: "Tax" },
  { id: "emi", icon: "🏦", label: "EMI / Installment", desc: "Monthly loan installment", category: "Loan" },
  { id: "loan", icon: "💳", label: "Loan Calculator", desc: "Total interest & repayment", category: "Loan" },
  { id: "savings", icon: "🏧", label: "Savings Goal", desc: "How long to save your goal", category: "Savings" },
  { id: "expense", icon: "📊", label: "Expense Tracker", desc: "Daily / weekly / monthly", category: "Budget" },
  { id: "salary", icon: "💼", label: "Salary Breakdown", desc: "Gross to net salary", category: "Income" },
  { id: "currency", icon: "💱", label: "Currency Converter", desc: "BDT to USD, EUR, GBP & more", category: "Currency" },
  { id: "zakat", icon: "☪️", label: "Zakat Calculator", desc: "Annual zakat on wealth", category: "Islamic" },
  { id: "margin", icon: "📉", label: "Business Margin", desc: "Markup & gross margin", category: "Business" },
  { id: "percentage", icon: "%", label: "Percentage Calc", desc: "All percentage operations", category: "Basic" },
];

const TIPS = [
  { icon: "💡", title: "Save 20% First", body: "Follow the 50-30-20 rule: 50% needs, 30% wants, 20% savings. In Bangladesh, even ৳500/month saved consistently builds wealth." },
  { icon: "📱", title: "Track Mobile Recharge", body: "Mobile bills add up. Track your bKash, Nagad & recharge expenses monthly to find hidden savings." },
  { icon: "🏪", title: "Buy in Bulk Smartly", body: "Buying rice, lentils, and oil in bulk from wholesale markets (Karwan Bazar) can save 15–25%." },
  { icon: "📈", title: "Invest in DPS", body: "Deposit Pension Scheme (DPS) at Sonali Bank or DBBL offers 7–8% annual return — better than keeping cash." },
  { icon: "🧾", title: "Keep VAT Receipts", body: "You can claim VAT refunds on some purchases with proper receipts. Always ask for a VAT challan." },
  { icon: "🏦", title: "Avoid Informal Loans", body: "Informal \"dadon\" loans charge 20–60% interest. Use MFI or bank loans instead for business financing." },
];

const FAQS = [
  { q: "Is Rawmoneycal free to use?", a: "Yes! Rawmoneycal is 100% free for all Bangladeshi users. All calculators are available without registration." },
  { q: "How is Zakat calculated?", a: "Zakat is 2.5% of all savings and assets held for one full lunar year (hawl) above the nisab threshold (~85g gold or 595g silver equivalent)." },
  { q: "What VAT rate does Bangladesh use?", a: "The standard VAT rate in Bangladesh is 15% as per the VAT and Supplementary Duty Act, 2012." },
  { q: "Can I use this for business calculations?", a: "Absolutely! The profit, margin, VAT, and EMI calculators are designed with Bangladeshi business owners in mind." },
  { q: "Are currency rates live?", a: "Currency rates shown are approximate reference rates. For official transactions, always check Bangladesh Bank or your bank's current rate." },
];

const RATES = { USD: 110, EUR: 120, GBP: 140, INR: 1.32, SGD: 82, AED: 30, SAR: 29.3, MYR: 25, CAD: 81, AUD: 72 };

function BasicCalc() {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [newNum, setNewNum] = useState(false);

  const press = (val) => {
    if (newNum) { setDisplay(val === "." ? "0." : val); setNewNum(false); return; }
    if (val === ".") { if (!display.includes(".")) setDisplay(display + "."); return; }
    setDisplay(display === "0" ? val : display + val);
  };
  const pressOp = (o) => {
    setPrev(parseFloat(display));
    setOp(o);
    setNewNum(true);
  };
  const calc = () => {
    if (!op || prev === null) return;
    const cur = parseFloat(display);
    let r;
    if (op === "+") r = prev + cur;
    else if (op === "-") r = prev - cur;
    else if (op === "×") r = prev * cur;
    else if (op === "÷") { if (cur === 0) { setDisplay("Error"); setOp(null); setPrev(null); setNewNum(true); return; } r = prev / cur; }
    else if (op === "%") r = (prev * cur) / 100;
    setDisplay(String(parseFloat(r.toFixed(10))));
    setOp(null); setPrev(null); setNewNum(true);
  };
  const clear = () => { setDisplay("0"); setPrev(null); setOp(null); setNewNum(false); };
  const pct = () => setDisplay(String(parseFloat(display) / 100));
  const sign = () => setDisplay(String(-parseFloat(display)));

  const btns = [
    ["AC", "±", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  return (
    <div style={{ maxWidth: 340, margin: "0 auto" }}>
      <div style={{ background: "var(--bg2)", borderRadius: 16, padding: "16px 20px 8px", marginBottom: 12, textAlign: "right" }}>
        <div style={{ fontSize: 13, color: "var(--muted)", minHeight: 20 }}>{prev !== null ? `${fmtN(prev)} ${op}` : ""}</div>
        <div style={{ fontSize: 36, fontFamily: "'DM Mono', monospace", fontWeight: 500, color: "var(--text)", wordBreak: "break-all", lineHeight: 1.2 }}>
          {display.length > 12 ? parseFloat(parseFloat(display).toFixed(6)) : display}
        </div>
        <div style={{ fontSize: 13, color: "var(--accent)", marginTop: 4 }}>
          {display !== "0" && display !== "Error" ? fmt(parseFloat(display)) : ""}
        </div>
      </div>
      {btns.map((row, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: i === 4 ? "2fr 1fr 1fr" : "repeat(4,1fr)", gap: 8, marginBottom: 8 }}>
          {row.map(b => {
            const isOp = ["÷","×","-","+","="].includes(b);
            const isMod = ["AC","±","%"].includes(b);
            return (
              <button key={b} onClick={() => {
                if (b === "AC") clear();
                else if (b === "±") sign();
                else if (b === "%") pct();
                else if (b === "=") calc();
                else if (["÷","×","-","+"].includes(b)) pressOp(b);
                else press(b);
              }} style={{
                background: isOp ? "var(--accent)" : isMod ? "var(--bg3)" : "var(--bg2)",
                color: isOp ? "#fff" : isMod ? "var(--text)" : "var(--text)",
                border: "none", borderRadius: 12, padding: "16px 8px",
                fontSize: 18, fontWeight: 500, cursor: "pointer",
                transition: "transform 0.1s, opacity 0.1s",
              }}
              onMouseDown={e => e.currentTarget.style.transform = "scale(0.95)"}
              onMouseUp={e => e.currentTarget.style.transform = ""}
              >{b}</button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function ProfitCalc() {
  const [cp, setCp] = useState(""); const [sp, setSp] = useState("");
  const profit = parseFloat(sp) - parseFloat(cp);
  const margin = (profit / parseFloat(sp)) * 100;
  const markup = (profit / parseFloat(cp)) * 100;
  const valid = cp && sp && !isNaN(profit);
  return (
    <CalcLayout>
      <Row label="Cost Price (৳)" value={cp} onChange={setCp} placeholder="e.g. 5000" />
      <Row label="Selling Price (৳)" value={sp} onChange={setSp} placeholder="e.g. 7000" />
      {valid && (
        <ResultGrid items={[
          { label: profit >= 0 ? "Profit" : "Loss", value: fmt(Math.abs(profit)), accent: profit >= 0 },
          { label: "Gross Margin", value: fmtN(margin) + "%" },
          { label: "Markup", value: fmtN(markup) + "%" },
          { label: "Profit/Loss", value: fmt(profit), accent: profit >= 0 },
        ]} />
      )}
    </CalcLayout>
  );
}

function DiscountCalc() {
  const [price, setPrice] = useState(""); const [disc, setDisc] = useState("");
  const discAmt = (parseFloat(price) * parseFloat(disc)) / 100;
  const final = parseFloat(price) - discAmt;
  const valid = price && disc;
  return (
    <CalcLayout>
      <Row label="Original Price (৳)" value={price} onChange={setPrice} placeholder="e.g. 2500" />
      <Row label="Discount (%)" value={disc} onChange={setDisc} placeholder="e.g. 20" />
      {valid && (
        <ResultGrid items={[
          { label: "Discount Amount", value: fmt(discAmt) },
          { label: "Final Price", value: fmt(final), accent: true },
          { label: "You Save", value: fmt(discAmt), accent: true },
          { label: "Savings %", value: disc + "%" },
        ]} />
      )}
    </CalcLayout>
  );
}

function VATCalc() {
  const [amount, setAmount] = useState(""); const [rate, setRate] = useState("15"); const [mode, setMode] = useState("add");
  const a = parseFloat(amount); const r = parseFloat(rate) / 100;
  const vatAmt = mode === "add" ? a * r : a - a / (1 + r);
  const total = mode === "add" ? a + vatAmt : a;
  const pre = mode === "add" ? a : a / (1 + r);
  const valid = amount && rate;
  return (
    <CalcLayout>
      <Row label="Amount (৳)" value={amount} onChange={setAmount} placeholder="e.g. 10000" />
      <Row label="VAT Rate (%)" value={rate} onChange={setRate} placeholder="15" />
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["add","remove"].map(m => (
          <button key={m} onClick={() => setMode(m)} style={{
            flex: 1, padding: "10px", borderRadius: 10, border: "1.5px solid",
            borderColor: mode === m ? "var(--accent)" : "var(--border)",
            background: mode === m ? "var(--accent)" : "transparent",
            color: mode === m ? "#fff" : "var(--text)", cursor: "pointer", fontSize: 14
          }}>{m === "add" ? "Add VAT" : "Remove VAT"}</button>
        ))}
      </div>
      {valid && (
        <ResultGrid items={[
          { label: "Pre-VAT Amount", value: fmt(pre) },
          { label: "VAT Amount", value: fmt(vatAmt) },
          { label: "Total with VAT", value: fmt(total), accent: true },
          { label: "VAT Rate", value: rate + "%" },
        ]} />
      )}
    </CalcLayout>
  );
}

function EMICalc() {
  const [loan, setLoan] = useState(""); const [rate, setRate] = useState(""); const [months, setMonths] = useState("");
  const P = parseFloat(loan); const r = parseFloat(rate) / 100 / 12; const n = parseInt(months);
  const emi = r === 0 ? P / n : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  const totalPay = emi * n;
  const interest = totalPay - P;
  const valid = loan && rate && months;
  return (
    <CalcLayout>
      <Row label="Loan Amount (৳)" value={loan} onChange={setLoan} placeholder="e.g. 500000" />
      <Row label="Annual Interest Rate (%)" value={rate} onChange={setRate} placeholder="e.g. 9" />
      <Row label="Loan Tenure (Months)" value={months} onChange={setMonths} placeholder="e.g. 36" />
      {valid && (
        <ResultGrid items={[
          { label: "Monthly EMI", value: fmt(emi), accent: true },
          { label: "Total Payment", value: fmt(totalPay) },
          { label: "Total Interest", value: fmt(interest) },
          { label: "Interest %", value: fmtN((interest / P) * 100) + "%" },
        ]} />
      )}
    </CalcLayout>
  );
}

function LoanCalc() {
  const [principal, setPrincipal] = useState(""); const [rate, setRate] = useState(""); const [years, setYears] = useState("");
  const P = parseFloat(principal); const r = parseFloat(rate) / 100; const n = parseInt(years);
  const simple = P * r * n;
  const compound = P * Math.pow(1 + r, n) - P;
  const valid = principal && rate && years;
  return (
    <CalcLayout>
      <Row label="Principal Amount (৳)" value={principal} onChange={setPrincipal} placeholder="e.g. 200000" />
      <Row label="Annual Interest Rate (%)" value={rate} onChange={setRate} placeholder="e.g. 9" />
      <Row label="Duration (Years)" value={years} onChange={setYears} placeholder="e.g. 5" />
      {valid && (
        <div>
          <div style={{ background: "var(--bg2)", borderRadius: 12, padding: 16, marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 4 }}>Simple Interest</div>
            <ResultGrid items={[
              { label: "Interest", value: fmt(simple) },
              { label: "Total Repayment", value: fmt(P + simple), accent: true },
            ]} />
          </div>
          <div style={{ background: "var(--bg2)", borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 4 }}>Compound Interest</div>
            <ResultGrid items={[
              { label: "Interest", value: fmt(compound) },
              { label: "Total Repayment", value: fmt(P + compound), accent: true },
            ]} />
          </div>
        </div>
      )}
    </CalcLayout>
  );
}

function SavingsCalc() {
  const [goal, setGoal] = useState(""); const [monthly, setMonthly] = useState(""); const [rate, setRate] = useState("7");
  const G = parseFloat(goal); const M = parseFloat(monthly); const r = parseFloat(rate) / 100 / 12;
  const months = r > 0 ? Math.log(1 + (G * r) / M) / Math.log(1 + r) : G / M;
  const years = Math.floor(months / 12); const remMonths = Math.round(months % 12);
  const valid = goal && monthly && !isNaN(months) && months > 0;
  return (
    <CalcLayout>
      <Row label="Savings Goal (৳)" value={goal} onChange={setGoal} placeholder="e.g. 500000" />
      <Row label="Monthly Savings (৳)" value={monthly} onChange={setMonthly} placeholder="e.g. 10000" />
      <Row label="Annual Return Rate (%)" value={rate} onChange={setRate} placeholder="7" />
      {valid && (
        <ResultGrid items={[
          { label: "Time to Goal", value: `${years}y ${remMonths}m`, accent: true },
          { label: "Total Months", value: fmtN(months, 0) },
          { label: "Total Savings", value: fmt(parseFloat(monthly) * months) },
          { label: "Monthly Amount", value: fmt(monthly) },
        ]} />
      )}
    </CalcLayout>
  );
}

function ExpenseCalc() {
  const [daily, setDaily] = useState(""); const [weekly, setWeekly] = useState(""); const [monthly, setMonthly] = useState("");
  const d = parseFloat(daily) || 0; const w = parseFloat(weekly) || 0; const m = parseFloat(monthly) || 0;
  const totalMonthly = d * 30 + w * 4.33 + m;
  const valid = daily || weekly || monthly;
  return (
    <CalcLayout>
      <Row label="Daily Expenses (৳)" value={daily} onChange={setDaily} placeholder="e.g. 300" />
      <Row label="Weekly Expenses (৳)" value={weekly} onChange={setWeekly} placeholder="e.g. 500" />
      <Row label="Monthly Fixed (৳)" value={monthly} onChange={setMonthly} placeholder="e.g. 5000 (rent, bills)" />
      {valid && (
        <ResultGrid items={[
          { label: "Monthly Total", value: fmt(totalMonthly), accent: true },
          { label: "Annual Total", value: fmt(totalMonthly * 12) },
          { label: "Daily Average", value: fmt(totalMonthly / 30) },
          { label: "Weekly Average", value: fmt(totalMonthly / 4.33) },
        ]} />
      )}
    </CalcLayout>
  );
}

function SalaryCalc() {
  const [gross, setGross] = useState(""); const [tax, setTax] = useState("10"); const [pf, setPf] = useState("5");
  const G = parseFloat(gross); const t = parseFloat(tax); const p = parseFloat(pf);
  const taxAmt = G * t / 100; const pfAmt = G * p / 100;
  const net = G - taxAmt - pfAmt;
  const valid = gross;
  return (
    <CalcLayout>
      <Row label="Gross Salary (৳)" value={gross} onChange={setGross} placeholder="e.g. 50000" />
      <Row label="Income Tax Rate (%)" value={tax} onChange={setTax} placeholder="10" />
      <Row label="Provident Fund (%)" value={pf} onChange={setPf} placeholder="5" />
      {valid && (
        <ResultGrid items={[
          { label: "Net (Take-Home)", value: fmt(net), accent: true },
          { label: "Income Tax", value: fmt(taxAmt) },
          { label: "Provident Fund", value: fmt(pfAmt) },
          { label: "Annual Gross", value: fmt(G * 12) },
        ]} />
      )}
    </CalcLayout>
  );
}

function CurrencyCalc() {
  const [amount, setAmount] = useState(""); const [from, setFrom] = useState("BDT"); const [to, setTo] = useState("USD");
  const currencies = ["BDT", ...Object.keys(RATES)];
  const toBDT = (amt, cur) => cur === "BDT" ? amt : amt * RATES[cur];
  const fromBDT = (amt, cur) => cur === "BDT" ? amt : amt / RATES[cur];
  const result = fromBDT(toBDT(parseFloat(amount), from), to);
  const valid = amount && !isNaN(result);
  const rate = fromBDT(toBDT(1, from), to);
  return (
    <CalcLayout>
      <Row label="Amount" value={amount} onChange={setAmount} placeholder="e.g. 10000" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        <div>
          <label style={{ fontSize: 12, color: "var(--muted)", display: "block", marginBottom: 6 }}>From</label>
          <select value={from} onChange={e => setFrom(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid var(--border)", background: "var(--bg2)", color: "var(--text)", fontSize: 14 }}>
            {currencies.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 12, color: "var(--muted)", display: "block", marginBottom: 6 }}>To</label>
          <select value={to} onChange={e => setTo(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid var(--border)", background: "var(--bg2)", color: "var(--text)", fontSize: 14 }}>
            {currencies.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      {valid && (
        <div>
          <div style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))", borderRadius: 14, padding: 20, color: "#fff", textAlign: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 13, opacity: 0.85, marginBottom: 4 }}>{fmtN(parseFloat(amount))} {from} =</div>
            <div style={{ fontSize: 32, fontWeight: 700, fontFamily: "'DM Mono',monospace" }}>{fmtN(result, 4)} {to}</div>
          </div>
          <div style={{ fontSize: 12, color: "var(--muted)", textAlign: "center" }}>1 {from} = {fmtN(rate, 4)} {to} (reference rate)</div>
        </div>
      )}
    </CalcLayout>
  );
}

function ZakatCalc() {
  const [gold, setGold] = useState(""); const [silver, setSilver] = useState(""); const [cash, setCash] = useState(""); const [business, setBusiness] = useState(""); const [debt, setDebt] = useState("");
  const NISAB_BDT = 85000;
  const total = (parseFloat(gold) || 0) + (parseFloat(silver) || 0) + (parseFloat(cash) || 0) + (parseFloat(business) || 0) - (parseFloat(debt) || 0);
  const zakatAmt = total > NISAB_BDT ? total * 0.025 : 0;
  const valid = gold || silver || cash || business;
  return (
    <CalcLayout>
      <Row label="Gold Value (৳)" value={gold} onChange={setGold} placeholder="e.g. 50000" />
      <Row label="Silver Value (৳)" value={silver} onChange={setSilver} placeholder="e.g. 10000" />
      <Row label="Cash & Bank (৳)" value={cash} onChange={setCash} placeholder="e.g. 100000" />
      <Row label="Business Assets (৳)" value={business} onChange={setBusiness} placeholder="e.g. 200000" />
      <Row label="Outstanding Debt (৳)" value={debt} onChange={setDebt} placeholder="e.g. 30000" />
      {valid && (
        <div>
          <div style={{ background: zakatAmt > 0 ? "var(--accent)" : "var(--bg3)", borderRadius: 14, padding: 16, color: zakatAmt > 0 ? "#fff" : "var(--text)", marginBottom: 12, textAlign: "center" }}>
            <div style={{ fontSize: 13, opacity: 0.8 }}>{zakatAmt > 0 ? "Zakat Due (2.5%)" : "Below Nisab — No Zakat Due"}</div>
            {zakatAmt > 0 && <div style={{ fontSize: 28, fontWeight: 700 }}>{fmt(zakatAmt)}</div>}
          </div>
          <ResultGrid items={[
            { label: "Zakatable Wealth", value: fmt(total) },
            { label: "Nisab Threshold", value: fmt(NISAB_BDT) },
            { label: "Zakat Amount", value: fmt(zakatAmt), accent: zakatAmt > 0 },
            { label: "Status", value: total >= NISAB_BDT ? "Zakat Due ✓" : "Below Nisab" },
          ]} />
        </div>
      )}
    </CalcLayout>
  );
}

function MarginCalc() {
  const [cost, setCost] = useState(""); const [price, setPrice] = useState("");
  const C = parseFloat(cost); const P = parseFloat(price);
  const markup = ((P - C) / C) * 100;
  const margin = ((P - C) / P) * 100;
  const profit = P - C;
  const valid = cost && price;
  return (
    <CalcLayout>
      <Row label="Cost Price (৳)" value={cost} onChange={setCost} placeholder="e.g. 1000" />
      <Row label="Selling Price (৳)" value={price} onChange={setPrice} placeholder="e.g. 1500" />
      {valid && (
        <ResultGrid items={[
          { label: "Gross Profit", value: fmt(profit), accent: profit >= 0 },
          { label: "Profit Margin", value: fmtN(margin) + "%" },
          { label: "Markup %", value: fmtN(markup) + "%" },
          { label: "ROI", value: fmtN((profit / C) * 100) + "%" },
        ]} />
      )}
    </CalcLayout>
  );
}

function PercentageCalc() {
  const [a, setA] = useState(""); const [b, setB] = useState(""); const [mode, setMode] = useState("pct");
  const modes = [
    { id: "pct", label: "% of Number", fn: () => (parseFloat(a) / 100) * parseFloat(b), desc: `${a}% of ${b}` },
    { id: "what", label: "What % is A of B", fn: () => (parseFloat(a) / parseFloat(b)) * 100, desc: `${a} is what % of ${b}` },
    { id: "change", label: "% Change", fn: () => ((parseFloat(b) - parseFloat(a)) / parseFloat(a)) * 100, desc: `Change from ${a} to ${b}` },
    { id: "increase", label: "Increase by %", fn: () => parseFloat(a) * (1 + parseFloat(b) / 100), desc: `${a} increased by ${b}%` },
  ];
  const cur = modes.find(m => m.id === mode);
  const result = cur.fn();
  const valid = a && b && !isNaN(result);
  return (
    <CalcLayout>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
        {modes.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)} style={{
            padding: "10px 8px", borderRadius: 10, border: "1.5px solid",
            borderColor: mode === m.id ? "var(--accent)" : "var(--border)",
            background: mode === m.id ? "var(--accent)" : "transparent",
            color: mode === m.id ? "#fff" : "var(--text)", cursor: "pointer", fontSize: 12, lineHeight: 1.3
          }}>{m.label}</button>
        ))}
      </div>
      <Row label="Value A" value={a} onChange={setA} placeholder="e.g. 20" />
      <Row label="Value B" value={b} onChange={setB} placeholder="e.g. 5000" />
      {valid && (
        <div style={{ background: "var(--accent)", borderRadius: 14, padding: 20, color: "#fff", textAlign: "center" }}>
          <div style={{ fontSize: 13, opacity: 0.85, marginBottom: 4 }}>{cur.desc}</div>
          <div style={{ fontSize: 34, fontWeight: 700, fontFamily: "'DM Mono',monospace" }}>{fmtN(result, 2)}</div>
        </div>
      )}
    </CalcLayout>
  );
}

function Row({ label, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 13, color: "var(--muted)", display: "block", marginBottom: 6 }}>{label}</label>
      <input type="number" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1.5px solid var(--border)", background: "var(--bg2)", color: "var(--text)", fontSize: 15, outline: "none", boxSizing: "border-box" }} />
    </div>
  );
}

function CalcLayout({ children }) {
  return <div style={{ maxWidth: 480, margin: "0 auto" }}>{children}</div>;
}

function ResultGrid({ items }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 16 }}>
      {items.map((item, i) => (
        <div key={i} style={{ background: item.accent ? "var(--accent)" : "var(--bg2)", borderRadius: 12, padding: "12px 14px" }}>
          <div style={{ fontSize: 12, color: item.accent ? "rgba(255,255,255,0.75)" : "var(--muted)", marginBottom: 4 }}>{item.label}</div>
          <div style={{ fontSize: 18, fontWeight: 600, color: item.accent ? "#fff" : "var(--text)", fontFamily: "'DM Mono',monospace" }}>{item.value}</div>
        </div>
      ))}
    </div>
  );
}

const CALC_COMPONENTS = {
  basic: BasicCalc, profit: ProfitCalc, discount: DiscountCalc, vat: VATCalc,
  emi: EMICalc, loan: LoanCalc, savings: SavingsCalc, expense: ExpenseCalc,
  salary: SalaryCalc, currency: CurrencyCalc, zakat: ZakatCalc,
  margin: MarginCalc, percentage: PercentageCalc,
};

export default function App() {
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState("home");
  const [activeCalc, setActiveCalc] = useState(null);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState(["basic", "profit", "vat", "emi"]);
  const [faqOpen, setFaqOpen] = useState(null);
  const [copied, setCopied] = useState(false);

  const filtered = search ? CALCS.filter(c => c.label.toLowerCase().includes(search.toLowerCase()) || c.desc.toLowerCase().includes(search.toLowerCase())) : CALCS;

  const openCalc = (id) => { setActiveCalc(id); setPage("calc"); };
  const toggleFav = (id) => setFavorites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);

  const CalcComp = activeCalc ? CALC_COMPONENTS[activeCalc] : null;
  const calcInfo = activeCalc ? CALCS.find(c => c.id === activeCalc) : null;

  const colors = {
    "--bg": dark ? "#0f1117" : "#f5f7f5",
    "--bg2": dark ? "#1a1d26" : "#ffffff",
    "--bg3": dark ? "#242736" : "#f0f2f0",
    "--text": dark ? "#e8ede8" : "#1a2a1a",
    "--muted": dark ? "#6b7a6b" : "#7a8a7a",
    "--border": dark ? "#2a3a2a" : "#dce8dc",
    "--accent": "#16a34a",
    "--accent2": "#059669",
    "--accent-soft": dark ? "#052e16" : "#dcfce7",
    "--accent-text": dark ? "#4ade80" : "#15803d",
  };

  return (
    <div style={{ ...colors, fontFamily: "'Sora', 'DM Sans', sans-serif", background: "var(--bg)", color: "var(--text)", minHeight: "100vh", transition: "background 0.3s, color 0.3s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input:focus { border-color: var(--accent) !important; box-shadow: 0 0 0 3px rgba(22,163,74,0.15); }
        select:focus { outline: 2px solid var(--accent); }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
        .nav-item { cursor: pointer; padding: 8px 14px; border-radius: 8px; font-size: 14px; font-weight: 500; transition: background 0.2s, color 0.2s; color: var(--muted); }
        .nav-item:hover, .nav-item.active { background: var(--accent-soft); color: var(--accent-text); }
        .calc-card { background: var(--bg2); border: 1.5px solid var(--border); border-radius: 16px; padding: 20px; cursor: pointer; transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s; }
        .calc-card:hover { border-color: var(--accent); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(22,163,74,0.1); }
        button:hover { opacity: 0.9; }
      `}</style>

      {/* Navbar */}
      <nav style={{ background: "var(--bg2)", borderBottom: "1.5px solid var(--border)", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setPage("home")}>
          <div style={{ width: 32, height: 32, background: "var(--accent)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>৳</div>
          <span style={{ fontWeight: 700, fontSize: 18, color: "var(--text)", letterSpacing: "-0.5px" }}>Rawmoneycal</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {[["home", "Home"], ["calculators", "Calculators"], ["tips", "Tips"], ["about", "About"]].map(([p, l]) => (
            <span key={p} className={`nav-item${page === p ? " active" : ""}`} onClick={() => setPage(p)}>{l}</span>
          ))}
          <button onClick={() => setDark(d => !d)} style={{ marginLeft: 8, padding: "8px 12px", borderRadius: 8, border: "1.5px solid var(--border)", background: "var(--bg3)", color: "var(--text)", cursor: "pointer", fontSize: 16 }}>
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <div>
          {/* Hero */}
          <div style={{ background: `linear-gradient(135deg, #052e16 0%, #14532d 50%, #166534 100%)`, padding: "64px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -60, left: -60, width: 220, height: 220, borderRadius: "50%", background: "rgba(74,222,128,0.07)" }} />
            <div style={{ position: "absolute", bottom: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(74,222,128,0.05)" }} />
            <div style={{ display: "inline-block", background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)", borderRadius: 20, padding: "4px 14px", fontSize: 12, color: "#4ade80", marginBottom: 20, fontWeight: 500 }}>
              🇧🇩 Made for Bangladesh
            </div>
            <h1 style={{ fontSize: "clamp(36px,6vw,60px)", fontWeight: 700, color: "#fff", marginBottom: 16, lineHeight: 1.15, letterSpacing: "-1px" }}>
              Smart Money Calculations<br /><span style={{ color: "#4ade80" }}>for Bangladesh</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.7)", maxWidth: 520, margin: "0 auto 32px", lineHeight: 1.6 }}>
              13 powerful financial calculators built for Bangladeshi students, freelancers, business owners & families.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setPage("calculators")} style={{ padding: "14px 28px", background: "#16a34a", color: "#fff", border: "none", borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
                Open Calculators →
              </button>
              <button onClick={() => setPage("tips")} style={{ padding: "14px 28px", background: "rgba(255,255,255,0.1)", color: "#fff", border: "1.5px solid rgba(255,255,255,0.2)", borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
                Financial Tips
              </button>
            </div>
            <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 40, flexWrap: "wrap" }}>
              {[["13+", "Calculators"], ["৳ BDT", "Currency"], ["100%", "Free"], ["0", "Ads"]].map(([num, lab]) => (
                <div key={lab} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 24, fontWeight: 700, color: "#4ade80" }}>{num}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{lab}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Calculators */}
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: "var(--text)" }}>Popular Calculators</h2>
              <button onClick={() => setPage("calculators")} style={{ fontSize: 14, color: "var(--accent)", background: "none", border: "none", cursor: "pointer", fontWeight: 500 }}>View all →</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
              {CALCS.slice(0, 8).map(c => (
                <div key={c.id} className="calc-card" onClick={() => openCalc(c.id)}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{c.icon}</div>
                  <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4, color: "var(--text)" }}>{c.label}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.4 }}>{c.desc}</div>
                  <div style={{ marginTop: 10, display: "inline-block", background: "var(--accent-soft)", color: "var(--accent-text)", fontSize: 11, padding: "3px 8px", borderRadius: 6, fontWeight: 500 }}>{c.category}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Section */}
          <div style={{ background: "var(--bg2)", borderTop: "1.5px solid var(--border)", padding: "48px 24px" }}>
            <div style={{ maxWidth: 1000, margin: "0 auto" }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, textAlign: "center", marginBottom: 8, color: "var(--text)" }}>Why Choose Rawmoneycal?</h2>
              <p style={{ textAlign: "center", color: "var(--muted)", marginBottom: 36, fontSize: 15 }}>Built specifically for the Bangladeshi financial context</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
                {[
                  { icon: "🇧🇩", title: "Bangladesh-First", body: "VAT, Zakat, BDT currency — all calculations tuned for the local context." },
                  { icon: "⚡", title: "Instant Results", body: "Real-time calculations as you type. No submit button needed." },
                  { icon: "📱", title: "Mobile Friendly", body: "Works perfectly on your phone, tablet, or desktop." },
                  { icon: "🔒", title: "100% Private", body: "No data stored, no login required. Your numbers stay with you." },
                  { icon: "🆓", title: "Completely Free", body: "All 13 calculators, always free. No premium paywalls." },
                  { icon: "🌙", title: "Dark Mode", body: "Easy on the eyes at night. Toggle with one click." },
                ].map(w => (
                  <div key={w.title} style={{ background: "var(--bg3)", borderRadius: 14, padding: 20 }}>
                    <div style={{ fontSize: 28, marginBottom: 10 }}>{w.icon}</div>
                    <div style={{ fontWeight: 600, marginBottom: 6, color: "var(--text)" }}>{w.title}</div>
                    <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5 }}>{w.body}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px" }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: "var(--text)", textAlign: "center" }}>Frequently Asked Questions</h2>
            {FAQS.map((f, i) => (
              <div key={i} style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 12, marginBottom: 10, overflow: "hidden" }}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ width: "100%", textAlign: "left", padding: "16px 20px", background: "none", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", color: "var(--text)", fontWeight: 500, fontSize: 15 }}>
                  {f.q}
                  <span style={{ color: "var(--accent)", fontSize: 18, transform: faqOpen === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                </button>
                {faqOpen === i && <div style={{ padding: "0 20px 16px", color: "var(--muted)", fontSize: 14, lineHeight: 1.6 }}>{f.a}</div>}
              </div>
            ))}
          </div>

          {/* Footer */}
          <footer style={{ background: dark ? "#080b0e" : "#0f1f0f", color: "rgba(255,255,255,0.7)", padding: "40px 24px 24px", textAlign: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, background: "#16a34a", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>৳</div>
              <span style={{ fontWeight: 700, fontSize: 18, color: "#fff" }}>Rawmoneycal</span>
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 20 }}>Smart money calculations for Bangladesh</p>
            <div style={{ display: "flex", gap: 20, justifyContent: "center", fontSize: 14, flexWrap: "wrap" }}>
              {["Home", "Calculators", "Tips", "About"].map(l => (
                <span key={l} style={{ cursor: "pointer", color: "rgba(255,255,255,0.6)" }} onClick={() => setPage(l.toLowerCase())}>{l}</span>
              ))}
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: 24, paddingTop: 16, fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
              © 2025 Rawmoneycal · Built for Bangladesh 🇧🇩 · Reference rates only, not financial advice
            </div>
          </footer>
        </div>
      )}

      {/* CALCULATORS PAGE */}
      {page === "calculators" && (
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, color: "var(--text)" }}>All Calculators</h1>
          <p style={{ color: "var(--muted)", marginBottom: 24, fontSize: 15 }}>13 financial tools built for Bangladesh</p>
          <div style={{ position: "relative", marginBottom: 28 }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Search calculators..." style={{ width: "100%", padding: "13px 18px 13px 44px", borderRadius: 12, border: "1.5px solid var(--border)", background: "var(--bg2)", color: "var(--text)", fontSize: 15, outline: "none" }} />
            <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
          </div>
          {favorites.length > 0 && !search && (
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 14, color: "var(--muted)" }}>⭐ Favorites</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
                {CALCS.filter(c => favorites.includes(c.id)).map(c => <CalcCard key={c.id} c={c} onOpen={openCalc} fav={favorites.includes(c.id)} onToggleFav={toggleFav} />)}
              </div>
            </div>
          )}
          <div>
            {!search && <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 14, color: "var(--muted)" }}>All Tools</h2>}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
              {filtered.map(c => <CalcCard key={c.id} c={c} onOpen={openCalc} fav={favorites.includes(c.id)} onToggleFav={toggleFav} />)}
            </div>
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 20px" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
                <div style={{ fontWeight: 600, color: "var(--text)", marginBottom: 8 }}>No calculators found</div>
                <div style={{ color: "var(--muted)", fontSize: 14 }}>Try a different search term</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CALC PAGE */}
      {page === "calc" && calcInfo && CalcComp && (
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "32px 24px" }}>
          <button onClick={() => setPage("calculators")} style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontSize: 14, fontWeight: 500, marginBottom: 20, padding: 0 }}>
            ← Back to Calculators
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
            <div style={{ width: 48, height: 48, background: "var(--accent-soft)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{calcInfo.icon}</div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text)" }}>{calcInfo.label}</h1>
              <p style={{ fontSize: 14, color: "var(--muted)" }}>{calcInfo.desc}</p>
            </div>
            <button onClick={() => toggleFav(calcInfo.id)} style={{ marginLeft: "auto", background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 10, padding: "8px 12px", cursor: "pointer", fontSize: 18 }}>
              {favorites.includes(calcInfo.id) ? "⭐" : "☆"}
            </button>
          </div>
          <div style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 16, padding: 24 }}>
            <CalcComp />
          </div>
        </div>
      )}

      {/* TIPS PAGE */}
      {page === "tips" && (
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, color: "var(--text)" }}>Financial Tips for Bangladesh</h1>
          <p style={{ color: "var(--muted)", marginBottom: 32, fontSize: 15 }}>Practical money advice for Bangladeshi families and businesses</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {TIPS.map((t, i) => (
              <div key={i} style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 16, padding: 22 }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{t.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8, color: "var(--text)" }}>{t.title}</div>
                <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}>{t.body}</div>
              </div>
            ))}
          </div>
          <div style={{ background: "linear-gradient(135deg, #052e16, #14532d)", borderRadius: 16, padding: 28, marginTop: 32, color: "#fff" }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, color: "#fff" }}>🎯 The 50-30-20 Rule for Bangladesh</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 16 }}>
              {[["50%", "Needs", "Rent, food, transport, utilities"], ["30%", "Wants", "Dining out, entertainment, shopping"], ["20%", "Savings", "DPS, emergency fund, investments"]].map(([pct, cat, ex]) => (
                <div key={cat} style={{ background: "rgba(255,255,255,0.1)", borderRadius: 12, padding: 16, textAlign: "center" }}>
                  <div style={{ fontSize: 28, fontWeight: 700, color: "#4ade80" }}>{pct}</div>
                  <div style={{ fontWeight: 600, marginBottom: 6, color: "#fff" }}>{cat}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", lineHeight: 1.4 }}>{ex}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ABOUT PAGE */}
      {page === "about" && (
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "32px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ width: 72, height: 72, background: "var(--accent)", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 28, margin: "0 auto 16px" }}>৳</div>
            <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 10, color: "var(--text)" }}>About Rawmoneycal</h1>
            <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.6, maxWidth: 500, margin: "0 auto" }}>
              Rawmoneycal is a free financial calculator app built specifically for Bangladeshi users — from students and freelancers to shop owners and families.
            </p>
          </div>
          <div style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 16, padding: 28, marginBottom: 20 }}>
            <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 12, color: "var(--text)" }}>Our Mission</h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.7, fontSize: 15 }}>
              Money calculations shouldn't be hard. We built Rawmoneycal to give every Bangladeshi a powerful, free financial toolkit in their pocket — with support for BDT currency, local VAT rates, Zakat calculations, and everyday business math.
            </p>
          </div>
          <div style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 16, padding: 28, marginBottom: 20 }}>
            <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 12, color: "var(--text)" }}>Contact & Feedback</h2>
            <p style={{ color: "var(--muted)", marginBottom: 16, fontSize: 15 }}>Have a suggestion or found an issue? We'd love to hear from you.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input placeholder="Your name" style={{ padding: "12px 14px", borderRadius: 10, border: "1.5px solid var(--border)", background: "var(--bg3)", color: "var(--text)", fontSize: 14, outline: "none" }} />
              <input placeholder="Your email" style={{ padding: "12px 14px", borderRadius: 10, border: "1.5px solid var(--border)", background: "var(--bg3)", color: "var(--text)", fontSize: 14, outline: "none" }} />
              <textarea placeholder="Your message..." rows={4} style={{ padding: "12px 14px", borderRadius: 10, border: "1.5px solid var(--border)", background: "var(--bg3)", color: "var(--text)", fontSize: 14, outline: "none", resize: "vertical", fontFamily: "inherit" }} />
              <button style={{ padding: "13px", background: "var(--accent)", color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Send Message</button>
            </div>
          </div>
          <div style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 16, padding: 28 }}>
            <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 16, color: "var(--text)" }}>Disclaimer</h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.7, fontSize: 14 }}>
              All calculations on Rawmoneycal are for reference and educational purposes only. Currency exchange rates shown are approximate and may differ from official Bangladesh Bank rates. This app does not provide professional financial, tax, or investment advice. Always consult a qualified professional for important financial decisions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function CalcCard({ c, onOpen, fav, onToggleFav }) {
  return (
    <div className="calc-card" style={{ position: "relative" }}>
      <button onClick={e => { e.stopPropagation(); onToggleFav(c.id); }} style={{ position: "absolute", top: 12, right: 12, background: "none", border: "none", cursor: "pointer", fontSize: 14, opacity: 0.7 }}>
        {fav ? "⭐" : "☆"}
      </button>
      <div onClick={() => onOpen(c.id)}>
        <div style={{ fontSize: 26, marginBottom: 10 }}>{c.icon}</div>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4, color: "var(--text)", paddingRight: 20 }}>{c.label}</div>
        <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.4, marginBottom: 10 }}>{c.desc}</div>
        <div style={{ display: "inline-block", background: "var(--accent-soft)", color: "var(--accent-text)", fontSize: 11, padding: "2px 8px", borderRadius: 6, fontWeight: 500 }}>{c.category}</div>
      </div>
    </div>
  );
}
