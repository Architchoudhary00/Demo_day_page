import Link from "next/link"
import { Linkedin, Instagram, Twitter, Youtube } from "lucide-react"

export default function SocialLinks() {
  return (
    <div className="flex space-x-6 justify-center mt-6">
      {/* LinkedIn */}
      <Link
        href="https://in.linkedin.com/company/skillcaptain"
        target="_blank"
        className="text-gray-600 hover:text-blue-600 transition"
      >
        <Linkedin size={28} />
      </Link>

      {/* Instagram */}
      <Link
        href="https://www.instagram.com/skill_captain/"
        target="_blank"
        className="text-gray-600 hover:text-pink-500 transition"
      >
        <Instagram size={28} />
      </Link>

      {/* Twitter (X) */}
      <Link
        href="https://x.com/skill_captain?t=o11ZINiwppDOnPqZBTSFRw&s=09"
        target="_blank"
        className="text-gray-600 hover:text-black transition"
      >
        <Twitter size={28} />
      </Link>

      {/* YouTube */}
      <Link
        href="https://www.youtube.com/@skillcaptainweb"
        target="_blank"
        className="text-gray-600 hover:text-red-600 transition"
      >
        <Youtube size={28} />
      </Link>
    </div>
  )
}
