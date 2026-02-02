import { useMemo, useState } from "react";
import { Button, Paper, TextField, Typography } from "@mui/material";

export default function MultiplyPage() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  const result = useMemo(() => a * b, [a, b]);

  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
      Cálculo claro: “Costo de producción” (página actual)
      </Typography>
      <Typography variant="h7" fontWeight={900} gutterBottom>
      Otro cálculo con 3 inputs + 1 select. Simula un costo usando la cantidad de personajes cargados.
      </Typography>
      <br></br>
      <br></br>
      <br></br>
      
      <TextField
        label="Multiplicador por select"
        type="number"
        value={a}
        onChange={(e) => setA(Number(e.target.value))}
        sx={{ mr: 2, mb: 2 }}
      />

     <TextField
        label="USD por personaje"
        type="number"
        value={a}
        onChange={(e) => setA(Number(e.target.value))}
        sx={{ mr: 2, mb: 2 }}
      />
       <TextField
        label="USD
"
        type="number"
        value={a}
        onChange={(e) => setA(Number(e.target.value))}
        sx={{ mr: 2, mb: 2 }}
      />
      

      

      <TextField
        label="Ej: 12"
        type="number"
        value={b}
        onChange={(e) => setB(Number(e.target.value))}
        sx={{ mb: 2 }}
      />

      <Typography sx={{ mt: 1 }}>
        Resultado: <strong>{result}</strong>
      </Typography>

      <Button variant="contained">Calcular costo</Button>
    </Paper>
  );
}