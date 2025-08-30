import { useEffect, useRef } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  Users,
  University,
  BookOpen,
  Settings,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface DashboardItem {
  title: string;
  desc: string;
  icon: JSX.Element;
  route: string;
  color: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const stackRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const dashboards: DashboardItem[] = [
    {
      title: "School Dashboard",
      desc: "Request workshops, track student progress, give feedback, and join meetings.",
      icon: <GraduationCap className="h-12 w-12 text-blue-400 mb-4" />,
      route: "/dashboard/school",
      color: "from-blue-600 to-indigo-700",
    },
    {
      title: "Volunteer Dashboard",
      desc: "Manage sessions, upload reports, and track your impact.",
      icon: <Users className="h-12 w-12 text-green-400 mb-4" />,
      route: "/dashboard/volunteer",
      color: "from-green-600 to-emerald-700",
    },
    {
      title: "College Dashboard",
      desc: "Coordinate student mentors and monitor outreach.",
      icon: <University className="h-12 w-12 text-purple-400 mb-4" />,
      route: "/dashboard/college",
      color: "from-purple-600 to-pink-700",
    },
    {
      title: "Knowledge Hub",
      desc: "Browse curated content, quizzes, and resources.",
      icon: <BookOpen className="h-12 w-12 text-pink-400 mb-4" />,
      route: "/dashboard/knowledge",
      color: "from-pink-600 to-rose-700",
    },
    {
      title: "Admin Panel",
      desc: "Manage users, match requests, and view analytics.",
      icon: <Settings className="h-12 w-12 text-orange-400 mb-4" />,
      route: "/dashboard/admin",
      color: "from-orange-600 to-red-700",
    },
  ];

  useEffect(() => {
    const totalCards = cardsRef.current.length;
    const midIndex = (totalCards - 1) / 2;

    cardsRef.current.forEach((el, i) => {
      if (!el) return;

      const xOffset = (i - midIndex) * 320;
      const yOffset = Math.abs(i - midIndex) * -20;
      const zOffset = -Math.abs(i - midIndex) * 80;
      const rotateY = (i - midIndex) * 8;
      const rotateX = (i - midIndex) * 2;
      const scale = 1 - Math.abs(i - midIndex) * 0.05;

      // INITIAL stacked behind center
      gsap.set(el, {
        transformPerspective: 1200,
        transformOrigin: "center center",
        x: 0,
        y: 0,
        z: -300,
        rotateX: 0,
        rotateY: 0,
        scale: 0.7,
      });

      // FLY-IN animation to final fanned position
      gsap.to(el, {
        x: xOffset,
        y: yOffset,
        z: zOffset,
        rotateX,
        rotateY,
        scale,
        duration: 1.2,
        delay: i * 0.1,
        ease: "power3.out",
      });

      // Hover effect (flatten + pop out)
      el.addEventListener("pointerenter", () => {
        gsap.to(el, {
          z: zOffset + 140,
          rotateY: 0,
          rotateX: 0,
          scale: scale + 0.08,
          duration: 0.3,
          ease: "power2.out",
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.45), 0 10px 20px rgba(0,0,0,0.3)",
        });
      });

      el.addEventListener("pointerleave", () => {
        gsap.to(el, {
          z: zOffset,
          rotateY,
          rotateX,
          scale,
          duration: 0.4,
          ease: "power2.out",
          boxShadow:
            "0 18px 40px rgba(0,0,0,0.35), 0 8px 16px rgba(0,0,0,0.25)",
        });
      });
    });

    // Stack tilt on mouse move
    const onMove = (e: MouseEvent) => {
      if (!stackRef.current) return;
      const { innerWidth, innerHeight } = window;
      const rx = ((e.clientY / innerHeight) - 0.5) * -8;
      const ry = ((e.clientX / innerWidth) - 0.5) * 12;
      gsap.to(stackRef.current, {
        rotateX: rx,
        rotateY: ry,
        duration: 0.6,
        ease: "power2.out",
      });
    };
    window.addEventListener("mousemove", onMove);

    // Horizontal scroll animation
    const scrollTween = gsap.to(cardsRef.current, {
      x: (i) => i * -320,
      stagger: 0,
      ease: "none",
      scrollTrigger: {
        trigger: stackRef.current,
        start: "top top",
        end: "+=1000",
        scrub: true,
        pin: true,
      },
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      scrollTween.kill();
    };
  }, []);

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-x-hidden">
      {/* Background image with blur + dark overlay */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img
          src="/videos/img13.jpeg"
          alt="Dashboard Background"
          className="w-full h-full object-cover filter blur-sm"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div
        ref={stackRef}
        className="relative w-[1600px] max-w-[95vw] h-[70vh] z-10"
        style={{ perspective: "1600px", transformStyle: "preserve-3d" }}
      >
        {dashboards.map((item, index) => (
          <div
            key={item.title}
            ref={(el) => (cardsRef.current[index] = el)}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            onClick={() => navigate(item.route)}
            style={{ transformStyle: "preserve-3d" }}
          >
            <Card className="w-[320px] h-[420px] rounded-3xl bg-white/95 backdrop-blur-xl border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.35),_0_8px_16px_rgba(0,0,0,0.25)]">
              <CardHeader className="text-center pt-8">
                {item.icon}
                <CardTitle className="text-xl font-bold mb-2 text-gray-900">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-gray-600 text-sm leading-6 px-2">
                  {item.desc}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-8 flex">
                <Button
                  variant="ghost"
                  className={`mx-auto w-[85%] py-3 rounded-2xl font-semibold shadow-md bg-gradient-to-r ${item.color} text-white hover:brightness-110`}
                >
                  Open {item.title}
                </Button>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
