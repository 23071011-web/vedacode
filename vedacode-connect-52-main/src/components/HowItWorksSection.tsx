import React, { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, School, ArrowRight, CheckCircle } from "lucide-react";

const HowItWorksSection = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const steps = [
    {
      icon: School,
      title: "Schools Request",
      description:
        "Schools identify their technology education needs and submit workshop requests through our platform",
    },
    {
      icon: Users,
      title: "Volunteers Match",
      description:
        "Our intelligent matching system connects qualified college volunteers with school requests based on expertise and location",
    },
    {
      icon: GraduationCap,
      title: "Knowledge Transfer",
      description:
        "Volunteers conduct engaging workshops, sharing practical tech skills while gaining valuable teaching experience",
    },
  ];

  const benefits = [
    "Interactive coding workshops",
    "Robotics and AI fundamentals",
    "Digital literacy programs",
    "Cybersecurity awareness",
    "Career guidance sessions",
    "Project-based learning",
  ];

  // Restart video each time user scrolls into the section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && videoRef.current) {
            videoRef.current.currentTime = 0;
            videoRef.current.play();
          } else if (videoRef.current) {
            videoRef.current.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    const section = document.getElementById("how-it-works");
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section id="how-it-works" className="relative py-20 overflow-hidden">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10 opacity-40"
      >
        <source src="/videos/work.mp4" type="video/mp4" />
      </video>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            How <span className="vedic-text-gradient">It Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A simple yet powerful process that connects knowledge seekers with knowledge sharers
          </p>
        </div>

        {/* Process Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {steps.map((step, index) => (
            <div key={index} className={`relative animate-slide-up step-delay-${index}`}>
              <Card className="p-8 text-center hover:vedic-shadow-warm vedic-transition hover:scale-105 relative overflow-hidden bg-white/80 backdrop-blur-md">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 vedic-gradient opacity-10 rounded-full transform translate-x-6 -translate-y-6"></div>

                {/* Step Number */}
                <div className="vedic-gradient rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-6 text-white font-bold text-lg">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="mb-6">
                  <step.icon className="h-12 w-12 mx-auto text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </Card>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="h-8 w-8 text-primary" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="vedic-gradient rounded-3xl p-12 text-white animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">What We Offer</h3>
              <p className="text-lg opacity-90 mb-8 leading-relaxed">
                Our comprehensive program covers essential technology skills through hands-on
                workshops designed to inspire and educate the next generation of digital innovators.
              </p>
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary"
              >
                Learn More About Our Programs
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 animate-slide-up benefit-delay-${index}`}
                >
                  <CheckCircle className="h-5 w-5 text-white flex-shrink-0" />
                  <span className="text-white/90">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
