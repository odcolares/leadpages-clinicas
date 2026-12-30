interface CtaContatoProps {
  titulo: string;
  subtitulo: string;
  whatsappNumero: string;
  whatsappMensagem?: string;
  telefone?: string;
  mapaUrl?: string;
}

export function CtaContato({ 
  titulo, 
  subtitulo, 
  whatsappNumero, 
  whatsappMensagem = "Olá, gostaria de agendar um horário",
  telefone,
  mapaUrl
}: CtaContatoProps) {
  const whatsappUrl = `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(whatsappMensagem)}`;

  return (
    <section id="contato" style={{ 
      padding: "20px 0",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "#ffffff"
    }}>
      <div style={{ 
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 16px"
      }}>
        <div style={{ 
          textAlign: "center",
          marginBottom: "32px"
        }}>
          <h2 style={{ 
            fontSize: "32px",
            marginBottom: "8px",
            color: "#ffffff"
          }}>
            {titulo}
          </h2>
          <p style={{ 
            fontSize: "18px",
            color: "rgba(255,255,255,0.8)",
            maxWidth: "600px",
            margin: "0 auto"
          }}>
            {subtitulo}
          </p>
        </div>

        <div style={{ 
          maxWidth: "600px",
          margin: "0 auto"
        }}>
          {/* WhatsApp CTA */}
          <div style={{ 
            textAlign: "center",
            marginBottom: "24px"
          }}>
            <a 
              href={whatsappUrl} 
              style={{ 
                display: "inline-block",
                padding: "16px 32px",
                borderRadius: "30px",
                background: "#ffffff",
                color: "#075E54",
                fontSize: "16px",
                fontWeight: "600",
                textDecoration: "none",
                boxShadow: "0 4px 12px rgba(37,211,102,0.3)"
              }}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp
            </a>
            <p style={{ 
              fontSize: "13px",
              marginTop: "8px",
              color: "rgba(255,255,255,0.7)"
            }}>
              Clique e converse conosco diretamente
            </p>
          </div>

          {/* Phone CTA */}
          {telefone && (
            <div style={{ 
              textAlign: "center",
              marginBottom: "24px"
            }}>
              <a 
                href={`tel:${telefone.replace(/\D/g, '')}`} 
                style={{ 
                  display: "inline-block",
                  padding: "12px 24px",
                  borderRadius: "6px",
                  background: "rgba(255,255,255,0.2)",
                  color: "#ffffff",
                  fontSize: "15px",
                  textDecoration: "none"
                }}
                target="tel"
              >
                Ligar agora: {telefone}
              </a>
            </div>
          )}

          {/* Map CTA */}
          {mapaUrl && (
            <div style={{ 
              textAlign: "center",
              marginBottom: "24px"
            }}>
              <a 
                href={mapaUrl} 
                style={{ 
                  display: "inline-block",
                  padding: "12px 24px",
                  borderRadius: "6px",
                  background: "rgba(255,255,255,0.2)",
                  color: "#ffffff",
                  fontSize: "15px",
                  textDecoration: "none"
                }}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver localização
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}