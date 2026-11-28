import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ASA Architect'70",
    short_name: "Architect'70",
    description: "ASA Architect'70 Event Application",
    start_url: "/home",
    display: "standalone", // เปิดเต็มจอแบบแอป ไม่มีแถบ URL เบราว์เซอร์
    background_color: "#0042E6", // สีพื้นหลังหน้ารอโหลดให้กลืนกับ Splash Screen
    theme_color: "#0042E6",
    icons: [  
      {
        src: "/images/asa-logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/asa-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}