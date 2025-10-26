import { Card, CardContent, Typography, Avatar, Stack, Box } from '@mui/material';

function Ficha({ animal }) {
  return (
    <Card sx={{ width: '90%', maxWidth: 400, boxShadow: 3, borderRadius: 2, p: 2 }}>
      <CardContent>
        <Stack spacing={2} alignItems="center">
          {/* Usamos un Box para el fondo de color y la imagen */}
          <Box sx={{ p: 2, backgroundColor: animal.color, borderRadius: 2 }}>
            <Avatar alt={animal.nombre} src={animal.imagen} sx={{ width: 120, height: 120 }} />
          </Box>
          <Typography variant="h5" textAlign="center">
            {animal.nombre}
          </Typography>
          <Typography variant="body1"><strong>Raza:</strong> {animal.raza}</Typography>
          <Typography variant="body1"><strong>Atributo:</strong> {animal.atributo}</Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center">
            "{animal.descripcion}"
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default Ficha;