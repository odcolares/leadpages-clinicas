interface Pergunta {
  pergunta: string;
  resposta: string;
}

interface FaqProps {
  perguntas: Pergunta[];
  tituloSeção?: string;
}

export function Faq({ perguntas, tituloSeção = "Perguntas Frequentes" }: FaqProps) {
  return (
    <section style={{ 
      padding: "20px 0",
      background: "#f8f9fa"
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
            fontSize: "28px",
            marginBottom: "16px",
            color: "#171717"
          }}>
            {tituloSeção}
          </h2>
          <p style={{ 
            fontSize: "16px",
            color: "#666",
            maxWidth: "600px",
            margin: "0 auto"
          }}>
            Dúvidas comuns sobre nossos serviços
          </p>
        </div>

        <div style={{ 
          maxWidth: "800px",
          margin: "0 auto"
        }}>
          {perguntas.map((p, index) => (
            <div key={index} style={{ 
              marginBottom: "16px",
              padding: "12px",
              background: "#ffffff",
              borderRadius: "4px"
            }}
            >
              <div style={{ 
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
              >
                <span style={{ 
                  fontSize: "16px",
                  fontWeight: "600",
                  color: "#171717"
                }}>
                  {p.pergunta}
                </span>
                <span style={{ 
                  fontSize: "14px",
                  color: "#666",
                  transform: "rotate(0deg)",
                  transition: "transform 0.3s"
                }}>
                  +
                </span>
              </div>
              <div style={{ 
                marginTop: "12px",
                maxHeight: "200px",
                overflow: "hidden",
                transition: "max-height 0.3s ease-out"
              }}
              >
                <p style={{ 
                  fontSize: "14px",
                  color: "#555",
                  lineHeight: "1.6"
                }}>
                  {p.resposta}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}