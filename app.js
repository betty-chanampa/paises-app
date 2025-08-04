// app.js
const prompt = require('prompt-sync')();
const axios = require('axios');

const BASE_URL = 'https://restcountries.com/v3.1/name/';

async function buscarPais(nombre) {
  try {
    const url = `${BASE_URL}${encodeURIComponent(nombre.toLowerCase())}`;
    const response = await axios.get(url);
    const data = response.data;

    if (!Array.isArray(data) || data.length === 0) {
      console.log(`\n❌ No se encontró ningún país con el nombre "${nombre}".\n`);
      return;
    }

    const pais = data[0];

    console.log('\n--- Información del país ---');
    console.log(`Nombre: ${pais.name.common}`);
    console.log(`Capital: ${pais.capital?.[0] || 'No tiene'}`);
    console.log(`Región: ${pais.region}`);
    console.log('-----------------------------\n');
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.log(`\n❌ No se encontró ningún país con el nombre "${nombre}".\n`);
    } else {
      console.log(`\n❌ Error al buscar país: ${error.message}\n`);
    }
  }
}

async function iniciar() {
  console.log('🌍 Buscador de países');
  while (true) {
    const entrada = prompt('🔎 Ingresá el nombre de un país (o "salir" para terminar): ');
    if (entrada.toLowerCase() === 'salir') {
      console.log('👋 ¡Hasta luego!');
      break;
    }
    await buscarPais(entrada);
  }
}

iniciar();

