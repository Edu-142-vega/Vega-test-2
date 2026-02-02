import { Box, Button, Card, CardActions, CardContent, Paper, Typography } from "@mui/material";
import React from "react";

const bull = (
    <Box
      component="span"
      sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
    >
      •
    </Box>
  );
  
  const card = (
    <React.Fragment>
      <CardContent>
        <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
        
        </Typography>
        <Typography variant="h5" component="div">
        Checklist mínimo
        </Typography>
        <Typography sx={{ color: 'text.secondary', mb: 1.5 }}></Typography>
        <Typography variant="body2">
        Paginación funcionando<br></br>
        Tabla con imágenes y fallback<br></br>
        Un cálculo con 3 inputs + select<br></br>
        Otro cálculo con 3 inputs + select<br></br>
        Mensajes claros al usuario<br></br>
          <br />
        </Typography>
      </CardContent>
      <CardActions>
      </CardActions>
    </React.Fragment>
  );

  

export default function HomePage() {
  return (

    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h4" fontWeight={900} gutterBottom>
      Personajes de Los Simpsons
      </Typography>

      <Typography color="text.secondary">
      Listado dinámico usando API pública + CDN estable.
      </Typography>

      <Typography sx={{ mt: 2 }}>
      Objetivo del mini-proyecto: practicar fetch, paginación, renderizado en tabla, manejo de errores y cálculos con datos reales.
      </Typography>

      <img src= "https://fastly.picsum.photos/id/558/900/400.jpg?hmac=5klaa3I7mUuPZLs02Q79FCqK2NcR99ZHrGG233InpRk"/>
      <img src= "https://fastly.picsum.photos/id/1081/900/400.jpg?hmac=ao4VyIceDzJJmRIIl9d2TmJ34_GsqsykydTteNzO_88"/>
      
      <Box sx={{ minWidth: 275 }}>
      <Card variant="outlined">{card}</Card>
      </Box>
      <Box sx={{ minWidth: 275 }}>
      <Card variant="outlined">{card}</Card>
      </Box>
      <Box sx={{ minWidth: 275 }}>
      <Card variant="outlined">{card}</Card>
      </Box>
     

        


    </Paper>
    

  );
}