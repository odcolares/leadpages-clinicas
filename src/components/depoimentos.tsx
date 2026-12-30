interface Depoimento {
  nome: string;
  cargo?: string;
  texto: string;
  avatar?: string;
}

interface DepoimentosProps {
  depoimentos: Depoimento[];
  tituloSeção?: string;
}

export function Depoimentos({ 
  depoimentos, 
  tituloSeção = "O que nossos pacientes dizem" 
}: DepoimentosProps) {
  return (
    <section id="depoimentos" style={{ 
      padding: "20px 0",
      background: "#ffffff"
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
            Histórias de quem já experimentou nossos serviços
          </p>
        </div>

        <div style={{ 
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "24px"
        }}>
          {depoimentos.map((d, index) => (
            <div key={index} style={{ 
              padding: "20px",
              background: "#f8f9fa",
              borderRadius: "8px"
            }}
            >
              <p style={{ 
                fontStyle: "italic",
                fontSize: "15px",
                color: "#444",
                lineHeight: "1.6",
                marginBottom: "16px"
              }}>
                {d.texto}
              </p>
              <div style={{ 
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}>
                <span style={{ 
                  fontWeight: "600",
                  color: "#171717"
                }}>
                  {d.nome}
                </span>
                {d.cargo && (
                  <span style={{ 
                    fontSize: "13px",
                    color: "#666"
                  }}>
                    {d.cargo}
                  </span>
                )}
                {d.avatar && (
                  <span style={{ 
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "#ddd",
                    marginLeft: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {d.avatar?.charAt(0) || "?"}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}