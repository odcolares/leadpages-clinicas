import Image from "next/image";

interface HeroProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaUrl: string;
  secondaryCta?: {
    text: string;
    href: string;
  };
  hasBackgroundImage?: boolean;
}

export function Hero({ 
  title, 
  subtitle, 
  imageUrl, 
  ctaText, 
  ctaUrl, 
  secondaryCta,
  hasBackgroundImage = true
}: HeroProps) {
  const useImage = hasBackgroundImage && imageUrl ? (
    <Image
      src={imageUrl}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover"
      width={2000}
      height={1200}
    />
  ) : null;

  return (
    <section 
      style={{ 
        minHeight: "60vh",
        background: hasBackgroundImage ? "rgba(0,0,0,0.5)" : undefined,
        ...(hasBackgroundImage && imageUrl && {
          backgroundImage: `url('${imageUrl}')`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        })
      }}
    >
      <div style={{ 
        padding: "8px 16px 8px 16px",
        maxWidth: "1400px",
        margin: "0 auto"
      }}>
        <div style={{ 
          maxWidth: "800px",
          margin: "0 auto",
          textAlign: "center",
          position: "relative"
        }}>
          {useImage}
          <h1 style={{ 
            fontSize: "36px",
            marginBottom: "16px",
            color: "#ffffff",
            position: "relative",
            zIndex: "10"
          }}>
            {title}
          </h1>
          <p style={{ 
            fontSize: "18px",
            marginBottom: "24px",
            color: "rgba(255,255,255,0.8)",
            lineHeight: "1.6",
            position: "relative",
            zIndex: "10"
          }}>
            {subtitle}
          </p>
        </div>
      </div>
      
      {/* CTA Section */}
      <div style={{ 
        marginTop: "32px",
        padding: "24px",
        background: "rgba(255,255,255,0.1)",
        borderRadius: "8px",
        marginBottom: "32px",
        position: "relative",
        zIndex: "10"
      }}>
        <a 
          href={ctaUrl} 
          style={{ 
            display: "inline-block",
            padding: "12px 24px",
            borderRadius: "6px",
            background: "rgba(255,255,255,0.2)",
            color: "#ffffff",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "16px"
          }}
          target="_blank"
          rel="noopener noreferrer"
        >
          {ctaText}
        </a>
        {secondaryCta && (
          <a 
            href={secondaryCta.href} 
            style={{ 
              display: "inline-block",
              marginLeft: "16px",
              padding: "12px 24px",
              borderRadius: "6px",
              background: "rgba(255,255,255,0.1)",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: "500",
              fontSize: "15px"
            }}
            target="_blank"
            rel="noopener noreferrer"
          >
            {secondaryCta.text}
          </a>
        )}
      </div>
    </section>
  );
}