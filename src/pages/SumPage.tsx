import { useMemo, useState } from "react";
import { Button, Paper, TextField, Typography } from "@mui/material";

export default function SumPage() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);
  const [d, setD] = useState(0);

  const result = useMemo(() => a * b + c, [a, b, c,]);

  return (
    
    <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={900} gutterBottom>
        Estadística clara: “Índice de presencia” (página actual)
      </Typography>
      <Typography variant="h7" fontWeight={500} gutterBottom>
      Calcula un resultado a partir de 3 inputs + 1 select. Se usa el total de personajes cargados en la página como base.
      </Typography>
      <br></br>
      <br></br>
    
      <Typography variant="h7" fontWeight={600} gutterBottom>
      Estado objetivo
      </Typography>
      <br></br>

      <TextField
        label="A"
        type="string"
        value={a}
        onChange={(e) => setA(e.target.value)}
        sx={{ mr: 2, mb: 2 }}
      />
      <br></br>

      <Typography variant="h7" fontWeight={600} gutterBottom>
      Peso del estado
      </Typography>
      <br></br>

      <TextField
        label="Ej: 2 = aporta el doble"
        type="number"
        value={b}
        onChange={(e) => setB(Number(e.target.value))}
        sx={{ mb: 2 }}
      />
      <br></br>

      <Typography variant="h7" fontWeight={600} gutterBottom>
      Bono extra
      </Typography>
      <br></br>

      <TextField
        label="Se suma al final"
        type="number"
        value={c}
        onChange={(e) => setC(Number(e.target.value))}
        sx={{ mb: 2 }}
      />
      <br></br>


      <Typography variant="h7" fontWeight={600} gutterBottom>
      Mínimo requerido:
      </Typography>
      <br></br>

      <TextField
        label="Para aprobar/validar"
        type="number"
        value={d}
        onChange={(e) => setD(Number(e.target.value))}
        sx={{ mb: 2 }}
      />
      <br></br>


      <Typography sx={{ mt: 1 }}>
        Resultado: <strong>{result}</strong>
      </Typography>

      <Button variant="contained">Calcular indice</Button>
    </Paper>
  );
}