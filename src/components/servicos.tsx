interface Servico {
  titulo: string;
  descricao: string;
  preco?: string;
}

interface ServicosProps {
  servicos: Servico[];
  tituloSeção?: string;
}

export function Servicos({ servicos, tituloSeção = "Nossos Serviços" }: ServicosProps) {
  return (
    <section id="servicos" style={{ 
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
            Conheça nossos serviços principais
          </p>
        </div>

        <div style={{ 
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "20px"
        }}>
          {servicos.map((servico, index) => (
            <div key={index} style={{ 
              background: "#ffffff",
              borderRadius: "8px",
              padding: "24px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
              transition: "transform 0.2s"
            }}
            >
              <h3 style={{ 
                fontSize: "18px",
                marginBottom: "8px",
                color: "#171717"
              }}>
                {servico.titulo}
              </h3>
              <p style={{ 
                fontSize: "14px",
                color: "#666",
                lineHeight: "1.5"
              }}>
                {servico.descricao}
              </p>
              {servico.preco && (
                <p style={{ 
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#047857",
                  marginTop: "12px"
                }}>
                  {servico.preco}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}