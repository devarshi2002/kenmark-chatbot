import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 text-white">
      <div className="flex items-center gap-3">
        <Image
          src="/logo.jpg"
          alt="Kenmark ITan Solutions"
          width={40}
          height={40}
          priority
        />
        <span className="font-semibold tracking-wide">
          KENMARK ITAN SOLUTIONS
        </span>
      </div>

      <ul className="hidden md:flex gap-8 text-sm">
        <li>HOME</li>
        <li>COMPANY</li>
        <li>HOSTING</li>
        <li>DEVELOPMENT</li>
      </ul>

      <button className="bg-purple-600 px-5 py-2 rounded-full">
        Let’s Connect →
      </button>
    </nav>
  );
}
