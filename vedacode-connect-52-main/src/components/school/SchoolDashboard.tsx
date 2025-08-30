import React, { useState, useEffect, useRef } from "react";
import WorkshopRequestForm from "./WorkshopRequestForm";
import UpcomingSessions from "./UpcomingSessions";
import PastSessions from "./PastSessions";
import FeedbackModal from "./FeedbackModal";
import { Button } from "@/components/ui/button";
import SchoolList from "@/components/SchoolList";
import TopicNotifications from "@/components/school/TopicNotifications";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

const SchoolDashboard: React.FC = () => {
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [feedbackSession, setFeedbackSession] = useState<string | null>(null);
  const navigate = useNavigate();

  // Refs for animations
  const headerRef = useRef<HTMLDivElement | null>(null);
  const buttonsRef = useRef<HTMLDivElement | null>(null);
  const schoolInfoRef = useRef<HTMLDivElement | null>(null);
  const upcomingRef = useRef<HTMLDivElement | null>(null);
  const pastRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // ✅ Header animation
    if (headerRef.current) {
      gsap.from(headerRef.current, {
        opacity: 0,
        y: -40,
        scale: 0.95,
        rotateX: 10,
        duration: 1.2,
        ease: "power3.out",
      });
    }

    // ✅ Buttons hover bounce + glow
    if (buttonsRef.current) {
      const btns = buttonsRef.current.querySelectorAll("button");
      btns.forEach((btn) => {
        btn.addEventListener("mouseenter", () => {
          gsap.to(btn, {
            scale: 1.1,
            textShadow: "0px 0px 10px rgba(255,255,255,0.6)",
            boxShadow: "0 0 20px rgba(0, 255, 255,0.4)",
            duration: 0.3,
          });
        });
        btn.addEventListener("mouseleave", () => {
          gsap.to(btn, {
            scale: 1,
            textShadow: "0px 0px 0px rgba(0,0,0,0)",
            boxShadow: "0 0 0 rgba(0,0,0,0)",
            duration: 0.3,
          });
        });
      });
    }

    // ✅ School Info Flip-in + Tilt
    if (schoolInfoRef.current) {
      gsap.from(schoolInfoRef.current, {
        opacity: 0,
        rotateY: -90,
        duration: 1,
        ease: "back.out(1.7)",
      });

      const onTilt = (e: MouseEvent) => {
        const rect = schoolInfoRef.current!.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
        gsap.to(schoolInfoRef.current, {
          rotateY: x,
          rotateX: y,
          duration: 0.6,
          ease: "power2.out",
        });
      };

      schoolInfoRef.current.addEventListener("mousemove", onTilt);

      // ✅ Cleanup tilt effect
      return () =>
        schoolInfoRef.current?.removeEventListener("mousemove", onTilt);
    }
  }, []);

  useEffect(() => {
    // ✅ Upcoming Sessions
    if (upcomingRef.current) {
      gsap.from(upcomingRef.current.children, {
        opacity: 0,
        y: 50,
        rotateZ: 2,
        stagger: 0.2,
        duration: 0.7,
        ease: "power3.out",
      });
    }

    // ✅ Past Sessions
    if (pastRef.current) {
      gsap.from(pastRef.current.children, {
        opacity: 0,
        y: 50,
        rotateZ: -2,
        stagger: 0.2,
        duration: 0.7,
        ease: "power3.out",
      });
    }
  }, []);

  return (
    <div className="space-y-10">
      {/* 🎓 Header */}
      <div ref={headerRef} className="flex items-center justify-between">
        <h1 className="text-3xl font-bold vedic-text-gradient">
          🎓 School Dashboard
        </h1>
        <div ref={buttonsRef} className="flex gap-3">
          <Button
            variant="hero"
            onClick={() => navigate("/dashboard/school/meeting")}
          >
            📹 Live Meeting
          </Button>
          <Button variant="hero" onClick={() => setShowRequestForm(true)}>
            Request New Workshop
          </Button>
        </div>
      </div>

      {/* 🔔 Topic Notifications */}
      <div className="mt-4 p-4 bg-blue-50 rounded-lg shadow-sm">
        <TopicNotifications />
      </div>

      {/* 🏫 School Info */}
      <div
        ref={schoolInfoRef}
        className="p-6 bg-gray-50 rounded-xl space-y-6"
      >
        <h2 className="text-2xl font-semibold text-gray-800">
          SCHOOL INFORMATION
        </h2>
        <SchoolList />
      </div>

      {/* 📅 Upcoming Sessions */}
      <div ref={upcomingRef}>
        <UpcomingSessions
          onFeedback={(id) => console.log("Pre-session note for", id)}
        />
      </div>

      {/* 🕒 Past Sessions */}
      <div ref={pastRef}>
        <PastSessions onFeedback={(id) => setFeedbackSession(id)} />
      </div>

      {/* 📝 Request Form Modal */}
      {showRequestForm && (
        <WorkshopRequestForm
          open={showRequestForm}
          onClose={() => setShowRequestForm(false)}
        />
      )}

      {/* ⭐ Feedback Modal */}
      {feedbackSession && (
        <FeedbackModal
          open={!!feedbackSession}
          sessionId={feedbackSession}
          onClose={() => setFeedbackSession(null)}
        />
      )}
    </div>
  );
};

export default SchoolDashboard;
