export const metadata = {
  title: "NeuroPath Monitor",
  description: "Leqembi MRI & Patient Journey Tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", margin: 0, padding: 20 }}>
        {children}
      </body>
    </html>
  );
}
