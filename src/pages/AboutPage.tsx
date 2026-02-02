import { Paper, Typography } from "@mui/material";

export default function AboutPage() {
  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
      Información del Proyecto
      </Typography>

      <Typography color="text.secondary">
      Este ejercicio está diseñado para reforzar el consumo de APIs públicas, el uso de CDN para imágenes y la aplicación de lógica de negocio en el frontend usando JavaScript puro.<br></br>

El estudiante debe comprender cómo una API entrega datos paginados, cómo se renderizan dinámicamente en una tabla y cómo esos mismos datos pueden reutilizarse para cálculos y estadísticas.
      </Typography>


      <img src= "https://fastly.picsum.photos/id/233/1200/500.jpg?hmac=EPRzDcSbV_xHJPBZhIqajgow6e1sOHYHn3l5tCwYJRw"/>

      <Typography sx={{ mt: 2 }}>
      Imagen ilustrativa usada solo con fines académicos (Picsum Photos).
      </Typography>
    </Paper>
  );
}