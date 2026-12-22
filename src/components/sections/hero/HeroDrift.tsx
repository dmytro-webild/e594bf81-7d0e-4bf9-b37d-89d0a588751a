import MirrorStage from "@/components/showcase/MirrorStage";

type HeroDriftProps = {
  title?: string;
  description?: string;
  tags?: string[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  introDelay?: number;
  className?: string;
};

export default function HeroDrift({
  title = "REDFURY",
  description = "Redefining the boundaries of competitive gaming, original entertainment and cinematic experiences. We are the architects of the new digital arena.",
  tags = ["Gaming Evolution", "Original IPs", "Esports Engine"],
  primaryButton = { text: "Explore IPs", href: "#model" },
  secondaryButton,
  introDelay = 1.4,
  className,
}: HeroDriftProps) {
  return (
    <div className={className}>
      <MirrorStage
        title={title}
        description={description}
        tags={tags}
        primaryButton={primaryButton}
        secondaryButton={secondaryButton}
        introDelay={introDelay}
        glow="#dc143c"
      />
    </div>
  );
}
