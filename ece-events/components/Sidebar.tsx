"use client";

export default function Sidebar() {
  const socialLinks = [
    { name: "Instagram", icon: "📷", url: "#" },
    { name: "LinkedIn", icon: "💼", url: "#" },
    { name: "YouTube", icon: "▶️", url: "#" },
    { name: "Twitter", icon: "🐦", url: "#" },
    { name: "Facebook", icon: "📘", url: "#" },
    { name: "WhatsApp", icon: "💬", url: "#" },
    { name: "Discord", icon: "🎮", url: "#" },
  ];

  return (
    <div className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 flex-col space-y-4 z-40 bg-black/50 backdrop-blur-sm p-3 rounded-l-lg border-l-2 border-cyber-cyan/50">
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.url}
          className="text-2xl hover:scale-125 transition-transform duration-300 hover:text-cyber-cyan"
          title={link.name}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}
