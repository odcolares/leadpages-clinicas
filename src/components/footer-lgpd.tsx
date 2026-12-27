import Link from "next/link";

interface FooterLGPDProps {
  nomeClinica: string;
  cnpj?: string;
}

export function FooterLGPD({ nomeClinica, cnpj }: FooterLGPDProps) {
  const cnpjDisplay = cnpj ? `CNPJ: ${cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})$/, '$1.$2.$3-$4')}` : "";

  return (
    <footer style={{ 
      padding: "24px 0",
      background: "#ffffff",
      borderTop: "1px solid #e5e7eb"
    }}>
      <div style={{ 
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 16px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1fr",
        gap: "32px"
      }}>
        <div>
          <h3 style={{ 
            fontSize: "18px",
            fontWeight: "bold",
            marginBottom: "12px",
            color: "#171717"
          }}>
            {nomeClinica}
          </h3>
          <p style={{ 
            fontSize: "14px",
            color: "#666"
          }}>
            {cnpjDisplay}
          </p>
        </div>
        <div>
          <h4 style={{ 
            fontSize: "15px",
            fontWeight: "500",
            marginBottom: "12px",
            color: "#171717"
          }}>
            Links Rápidos
          </h4>
          <ul style={{ 
            listStyle: "none",
            padding: 0
          }}>
            <li style={{ 
              marginBottom: "8px",
              fontSize: "14px"
            }}>
              <Link 
                href="/" 
                style={{ 
                  color: "#666",
                  textDecoration: "none",
                  transition: "color 0.3s"
                }}
                >
                Home
                </Link>
            </li>
            <li style={{ 
              marginBottom: "8px",
              fontSize: "14px"
            }}>
              <a 
                href="#servicos" 
                style={{ 
                  color: "#666",
                  textDecoration: "none",
                  transition: "color 0.3s"
                }}
                >
                Serviços
                </a>
            </li>
            <li style={{ 
              marginBottom: "8px",
              fontSize: "14px"
            }}>
              <a 
                href="#depoimentos" 
                style={{ 
                  color: "#666",
                  textDecoration: "none",
                  transition: "color 0.3s"
                }}
                >
                Depoimentos
                </a>
            </li>
            <li style={{ 
              marginBottom: "8px",
              fontSize: "14px"
            }}>
              <a 
                href="#contato" 
                style={{ 
                  color: "#666",
                  textDecoration: "none",
                  transition: "color 0.3s"
                }}
                >
                Contato
                </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 style={{ 
            fontSize: "15px",
            fontWeight: "500",
            marginBottom: "12px",
            color: "#171717"
          }}>
            Redes Sociais
          </h4>
          <ul style={{ 
            listStyle: "none",
            padding: 0
          }}>
            <li style={{ 
              marginBottom: "8px",
              fontSize: "14px"
            }}>
              <a 
                href="#" 
                style={{ 
                  color: "#666",
                  textDecoration: "none",
                  transition: "color 0.3s"
                }}
                >
                Instagram
                </a>
            </li>
            <li style={{ 
              marginBottom: "8px",
              fontSize: "14px"
            }}>
              <a 
                href="#" 
                style={{ 
                  color: "#666",
                  textDecoration: "none",
                  transition: "color 0.3s"
                }}
                >
                Facebook
                </a>
            </li>
          </ul>
        </div>
      </div>

      <div style={{ 
        marginTop: "32px",
        paddingTop: "24px",
        borderTop: "1px solid #e5e7eb",
        textAlign: "center"
      }}>
        <p style={{ 
          fontSize: "12px",
          color: "#999"
        }}>
          {cnpjDisplay} • Política de Privacidade • Termos de Uso • Consentimento LGPD
        </p>
      </div>
    </footer>
  );
}