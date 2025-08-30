import { Card } from "@/components/ui/card";
import { Heart, Target, Lightbulb, Globe } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const visionRef = useRef<HTMLDivElement>(null);

  const values = [
    { icon: Heart, title: "Vedic Inspiration", description: "Drawing wisdom from ancient texts to inspire modern learning approaches" },
    { icon: Target, title: "Social Impact", description: "Bridging the digital divide by bringing quality tech education to every corner of India" },
    { icon: Lightbulb, title: "Innovation", description: "Combining traditional teaching methods with cutting-edge technology" },
    { icon: Globe, title: "Community", description: "Building a network of passionate educators and eager learners" }
  ];

  useEffect(() => {
    if (visionRef.current) {
      gsap.fromTo(
        visionRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 2, // slow appearance
          ease: "power3.out",
          scrollTrigger: {
            trigger: visionRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  return (
    <section className="relative py-20">
      {/* 🎥 Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/book.mp4" type="video/mp4" />
      </video>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            About <span className="vedic-text-gradient">VEDATECH</span>
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            At VEDATECH, we believe that the timeless wisdom of the Vedas can illuminate the path 
            to modern technological mastery. Our mission is to democratize tech education by 
            connecting passionate college volunteers with schools that need guidance in the digital age.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((value, index) => (
            <Card 
              key={index} 
              className="p-6 text-center bg-white/80 backdrop-blur-sm hover:vedic-shadow-warm vedic-transition hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 0.}s` }}
            >
              <div className="vedic-gradient rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </Card>
          ))}
        </div>

        {/* Vision */}
        <div ref={visionRef} className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-6 text-white">Our Vision</h3>
          <p className="text-lg text-gray-200 leading-relaxed mb-8">
            We envision a future where every student in India has access to quality technology education, 
            where ancient wisdom guides modern innovation, and where the spirit of knowledge sharing 
            creates a ripple effect of positive change across communities.
          </p>
          <div className="vedic-hero-gradient rounded-2xl p-8 text-white">
            <blockquote className="text-xl font-medium italic">
              "Knowledge is the only treasure that increases when shared" - Ancient Vedic Wisdom
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
