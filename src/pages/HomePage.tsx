import HeroDrift from "@/components/sections/hero/HeroDrift";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import AboutLitStatement from "@/components/sections/about/AboutLitStatement";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="drift"
      />

      <LoaderParticleCount
        brand="REDFURY"
        label="Crimson particles live"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Welcome to REDFURY"
          description="Redefining the boundaries of competitive gaming, original entertainment and cinematic experiences. We are the architects of the new digital arena."
          tags={[
            "Gaming Evolution",
            "Original IPs",
            "Esports Engine"
          ]}
          primaryButton={{
            text: "Explore IPs",
            href: "#model"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="CRIMSON CORE ENGINE"
          description="Powering competitive esports and high-octane gaming with original IPs and real-time crimson visuals."
          note="Built for speed and high performance."
          hint="Move to interact"
          touchHint="Swipe to interact"
          primaryButton={{
            text: "View Portfolio",
            href: "#model"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutLitStatement" data-webild-section-id="AboutLitStatement-1" data-section="about">
        <AboutLitStatement
          tag="Engine Vision"
          title="We engineer high performance esports experiences and original gaming entertainment built on dark cinematic visuals and high velocity interactive technology."
          items={[
            {
              title: "Established 2026",
              description: "Redefining competitive digital entertainment with high energy tools and immersive interactive storytelling for global audiences."
            },
            {
              title: "99.9% Uptime",
              description: "Engineered for maximum reliability across live esports broadcasts, creator networks, and interactive tournaments worldwide."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/gamer-playing-video-game_23-2151948238.jpg"
          imageAlt="Gamer playing video game"
          imageCaption="redfury studio · arena"
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="CAPABILITIES"
          title="Engineered for Competitive Digital Media"
          items={[
            {
              title: "Esports IP Operations",
              description: "Turnkey tournament production, broadcasts, and high-octane competitive event management.",
              imageSrc: "https://img.b2bpic.net/free-photo/view-3d-personal-computer-with-workstation_23-2150713997.jpg",
              imageAlt: "View of 3d personal computer with workstation",
              href: "#contact",
              linkText: "Explore Production"
            },
            {
              title: "Creator Engine",
              description: "Dedicated infrastructure, custom broadcast assets, and creator amplification tools for gaming talent.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-asian-singer-with-microphone-recording-song-record-music-studio-with-sound-producer_627829-3666.jpg",
              imageAlt: "Young asian singer with microphone recording song in record music studio with sound producer",
              href: "#contact",
              linkText: "Join Creator Hub"
            },
            {
              title: "Interactive Entertainment",
              description: "Original gaming media, immersive storytelling, and dynamic digital assets for modern audiences.",
              imageSrc: "https://img.b2bpic.net/free-photo/view-professional-photographer-filming-teens-headsets-playing-video-games-video-game_1268-25922.jpg",
              imageAlt: "View of a professional photographer filming teens in headsets playing video games in video game",
              href: "#contact",
              linkText: "View Ecosystem"
            }
          ]}
          linkText="Explore All Services"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="CREATOR VOICES"
          title="Voices of Competitive Gaming"
          items={[
            {
              quote: "REDFURY provided our championship series with high-performance production tools and an intense visual identity that thrilled our audience.",
              name: "Chloe Turner",
              role: "Tournament Director",
              imageSrc: "https://img.b2bpic.net/free-photo/young-beautiful-arab-woman-streamer-smiling-confident-sitting-table-gaming-room_839833-22468.jpg",
              imageAlt: "Young beautiful arab woman streamer smiling confident sitting on table at gaming room"
            },
            {
              quote: "The energy and responsiveness of the tournament engine gave our squad the ultimate competitive stage to perform at our peak.",
              name: "Callum Murphy",
              role: "Competitive Esports Athlete",
              imageSrc: "https://img.b2bpic.net/free-photo/neon-gaming-background_23-2151932057.jpg",
              imageAlt: "Neon gaming background"
            },
            {
              quote: "Partnering with REDFURY transformed my stream production with cinematic broadcasts and direct creator support.",
              name: "Leah Kelly",
              role: "Featured Content Creator",
              imageSrc: "https://img.b2bpic.net/free-photo/chromatic-glow-portrait-medium-shot_23-2151911114.jpg",
              imageAlt: "Chromatic glow portrait medium shot"
            },
            {
              quote: "Competing under the REDFURY banner delivers an immersive visual experience that elevates our entire gaming network.",
              name: "Luke Foster",
              role: "Esports Team Captain",
              imageSrc: "https://img.b2bpic.net/free-photo/content-creator-removing-headphones-after-intense-gaming-session-chatting-with-audience_482257-116277.jpg",
              imageAlt: "Content creator removing headphones after intense gaming session chatting with audience"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Network Knowledge"
          items={[
            {
              title: "How do I become a featured creator?",
              description: "Applications open quarterly through your dashboard. Ensure your YouTube channel is connected and verified."
            },
            {
              title: "Are your original IPs open source?",
              description: "Most of our original titles are proprietary, but we do offer limited modding toolsets for verified users."
            },
            {
              title: "How is tournament data tracked?",
              description: "All stats are pulled via our encrypted API from official matches to prevent fraud or manipulation."
            },
            {
              title: "What are the requirements for entry?",
              description: "Tournament entry criteria vary by title. Verified players can register through their user dashboard."
            },
            {
              title: "How do brands sponsor REDFURY events?",
              description: "Partnership inquiries can be submitted directly through our contact portal for custom sponsorship decks."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Join REDFURY"
          namePlaceholder="Creator Name"
          emailPlaceholder="Your Email"
          buttonText="Apply Now"
          successText="Application received. We will contact you soon."
          errorText="Please enter a valid email address."
          sendingText="Submitting..."
          sendErrorText="Submission failed. Please try again."
        />
      </div>
    </>
  );
}
