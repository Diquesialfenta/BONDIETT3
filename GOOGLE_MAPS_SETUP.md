# Configurar Google Maps en tu página

Tu página web ha sido actualizada con un mapa interactivo real de Google Maps que muestra la ubicación de **La Bondiett** en Yanahuara.

## Pasos para activar el mapa:

### 1. Obtener una API Key de Google Maps

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. En el menú, ve a **APIs y servicios** → **Biblioteca**
4. Busca y habilita las siguientes APIs:
   - **Maps JavaScript API**
   - **Geocoding API** (opcional)
   - **Places API** (opcional)

5. Ve a **Credenciales** → **Crear credencial** → **Clave de API**
6. Copia tu clave de API

### 2. Configurar la API Key en el proyecto

#### Opción A: Usando variables de entorno (Recomendado)

1. Abre o crea el archivo `.env` en la raíz del proyecto
2. Añade tu clave API:
   ```
   VITE_GOOGLE_MAPS_API_KEY=AIzaSy_TU_CLAVE_AQUI
   ```

3. En `src/App.tsx`, busca la línea donde dice `AIzaSyDummy_Replace_With_Your_API_Key` y reemplázala con:
   ```typescript
   googleMapsApiKey={(import.meta.env as any).VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyDummy'}
   ```

#### Opción B: Directamente en el código (menos seguro)

En `src/App.tsx`, reemplaza:
```
googleMapsApiKey="AIzaSyDummy_Replace_With_Your_API_Key"
```

Con tu clave real:
```
googleMapsApiKey="AIzaSy_TU_CLAVE_AQUI"
```

### 3. Reinicia el servidor

```bash
npm run dev
```

### 4. Verifica el mapa

El mapa interactivo ahora debería mostrarse en la sección **"Encuentra Tu Refugio"** con:
- Zoom automático en la ubicación de La Bondiett
- Controles de zoom y vista de calle
- Marcador animado en la ubicación exacta
- Estilo personalizado que coincide con tu paleta de colores

## Características del mapa:

✅ Mapa interactivo totalmente funcional
✅ Controles de zoom y tipos de mapa
✅ Vista de calle integrada
✅ Marcador personalizado con animación
✅ Estilos que coinciden con tu diseño (colores terracota y crema)
✅ Responsive en dispositivos móviles

## Seguridad:

⚠️ **Importante:** No compartas tu API Key públicamente. Considera restringir la clave a:
- Solo sitios web específicos
- Solo APIs de Maps
- Solo tu dominio

En Google Cloud Console → Credenciales → Editar restricciones

## Soporte:

Para más información sobre Google Maps API, consulta:
- [Documentación oficial](https://developers.google.com/maps/documentation/javascript)
- [React Google Maps documentación](https://react-google-maps-api-docs.netlify.app/)
