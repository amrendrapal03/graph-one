import Link from "next/link";
import {
  Bot,
  Code2,
  Server,
  Search as SearchIcon,
  Video,
  Mic,
  Heart,
  Scale,
  GraduationCap,
  Shield,
  Sparkles,
  BarChart3,
} from "lucide-react";

export function ExploreByCategory() {
  const cats = [
    { icon: <Bot size={17} />, name: "AI Agents", slug: "ai-agents", color: "#FF5A4E", bg: "#FFE9E6" },
    { icon: <Code2 size={17} />, name: "AI Coding", slug: "ai-coding", color: "#1E8A4B", bg: "#E6F4EC" },
    { icon: <Server size={17} />, name: "AI Infrastructure", slug: "ai-infrastructure", color: "#2F6FD6", bg: "#E6F0FB" },
    { icon: <SearchIcon size={17} />, name: "AI Search", slug: "ai-search", color: "#6E4FE3", bg: "#EFEAFB" },
    { icon: <Video size={17} />, name: "AI Video", slug: "ai-video", color: "#FF5A4E", bg: "#FFE9E6" },
    { icon: <Mic size={17} />, name: "AI Voice", slug: "ai-voice", color: "#2F6FD6", bg: "#E6F0FB" },
    { icon: <Heart size={17} />, name: "AI Healthcare", slug: "ai-healthcare", color: "#FF5A4E", bg: "#FFE9E6" },
    { icon: <Scale size={17} />, name: "AI Legal", slug: "ai-legal", color: "#0B0B0F", bg: "#F2F2F2" },
    { icon: <Shield size={17} />, name: "AI Security", slug: "ai-security", color: "#FF5A4E", bg: "#FFE9E6" },
    { icon: <Sparkles size={17} />, name: "AI Robotics", slug: "ai-robotics", color: "#2F6FD6", bg: "#E6F0FB" },
    { icon: <GraduationCap size={17} />, name: "AI Education", slug: "ai-education", color: "#1E8A4B", bg: "#E6F4EC" },
    { icon: <BarChart3 size={17} />, name: "AI Sales", slug: "ai-sales", color: "#FF5A4E", bg: "#FFE9E6" },
  ];

  return (
    <section className="mt-7 pb-4">
      <h3 className="mb-4 text-[14px] font-semibold">
        Explore funding by category
      </h3>

      <div className="grid grid-cols-4 gap-3.5 md:grid-cols-6 lg:grid-cols-12">
        {cats.map((c) => (
          <Link
            key={c.name}
            href={`/funding/categories/${c.slug}`}
            className="group flex flex-col items-center gap-2 text-center"
          >
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full transition-transform group-hover:scale-110"
              style={{
                background: c.bg,
                color: c.color,
              }}
            >
              {c.icon}
            </div>

            <div className="text-[10.5px] font-medium leading-tight group-hover:text-[#0B0B0F]">
              {c.name}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}