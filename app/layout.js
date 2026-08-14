import "./globals.css";

export const metadata = {
  title: "Guard — Compliance Operations Suite",
  description:
    "Guard unifies regulatory change tracking, AML alert prioritization, and KYC verification into one compliance operations suite for financial institutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-ink text-paper font-body antialiased">{children}</body>
    </html>
  );
}
