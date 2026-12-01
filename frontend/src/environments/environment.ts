/**
 * Configuracion central del frontend. Todas las llamadas al backend pasan por el BFF.
 * En local se llama directo al BFF; desplegado en la nube, a traves de AWS API Gateway.
 */
const esLocal = window.location.hostname === 'localhost';

export const environment = {
  apiUrl: esLocal
    ? 'http://localhost:8080/api'
    : 'https://n9mfpgvsah.execute-api.us-east-1.amazonaws.com/api',
};
