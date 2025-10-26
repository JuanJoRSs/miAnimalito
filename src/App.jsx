import React from 'react';
import { Stack, Typography, Grid } from '@mui/material';
import Ficha from './components/Ficha';

// Importamos las imágenes de tu carpeta 'assets'
import camaleonImg from './assets/camaleon.jpg';
import conejoImg from './assets/conejo.jpg';
import loroImg from './assets/loro.jpg';
import perroImg from './assets/perro.jpg';
import tigreImg from './assets/tigre.jpg';

// Array de animales ("base de datos") actualizada
const animales = [
  { 
    id: 1, 
    nombre: 'Pascal', 
    raza: 'Camaleón', 
    atributo: 'Camuflaje', 
    imagen: camaleonImg, 
    descripcion: 'Cambia de color', 
    color: '#a5d6a7' // Verde claro
  },
  { 
    id: 2, 
    nombre: 'Tambor', 
    raza: 'Conejo', 
    atributo: 'Velocidad', 
    imagen: conejoImg, 
    descripcion: 'Salta muy alto', 
    color: '#f5f5f5' // Gris claro
  },
  { 
    id: 3, 
    nombre: 'Iago', 
    raza: 'Loro', 
    atributo: 'Parlanchín', 
    imagen: loroImg, 
    descripcion: 'Repite todo', 
    color: '#ef5350' // Rojo
  },
  { 
    id: 4, 
    nombre: 'Max', 
    raza: 'Perro', 
    atributo: 'Leal', 
    imagen: perroImg, 
    descripcion: 'El mejor amigo', 
    color: '#fff176' // Amarillo
  },
  { 
    id: 5, 
    nombre: 'Rajah', 
    raza: 'Tigre', 
    atributo: 'Feroz', 
    imagen: tigreImg, 
    descripcion: 'Rey de la selva', 
    color: '#ffcc80' // Naranja
  }
];

function App() {
  return (
    <Stack direction="column" spacing={2} alignItems="center" sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', p: 3 }}>
      <Typography variant="h3" sx={{ color: '#333', textAlign: 'center' }}>
        Mis Animales
      </Typography>
      
      {/* Grid container para las fichas */}
      <Grid container spacing={2} justifyContent="center" sx={{ p: 2 }}>
        {
          // Usamos .map() para crear un componente Ficha por cada animal
          animales.map((animal) => (
            <Grid item key={animal.id}>
              <Ficha animal={animal} />
            </Grid>
          ))
        }
      </Grid>
      
    </Stack>
  );
}

export default App;