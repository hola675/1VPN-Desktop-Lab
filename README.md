# OneTunnel — Tauri

Reconstrucción Windows con **Tauri 2, Rust y TypeScript**. El código anterior está archivado en [`legacy/`](legacy/) y se conserva como referencia; esta base nueva aún no implementa el servicio proxy ni la integración WFP.

## Requisitos de desarrollo

- Rust/Cargo (toolchain MSVC en Windows).
- Node.js y npm.
- Microsoft C++ Build Tools y WebView2 Runtime para compilar/ejecutar en Windows.

## Comandos de desarrollo

```powershell
npm install
npm run dev       # frontend Vite
npm run tauri dev # aplicación Tauri de escritorio
npm run build     # TypeScript + bundle web
npm run tauri build
```

Rust:

```powershell
cargo fmt --check --manifest-path src-tauri/Cargo.toml
cargo test --manifest-path src-tauri/Cargo.toml
cargo check --manifest-path src-tauri/Cargo.toml
```

El primer arranque solo valida el shell y una respuesta de estado local. No instala drivers, no cambia la red y no requiere privilegios.

## Estructura

- `src/`: interfaz TypeScript.
- `src-tauri/`: backend Rust y configuración Tauri.
- `legacy/`: snapshot anterior, pruebas, WFP/driver, CI y extensión de navegador.
- `docs/TAURI-REWRITE-PLAN.md`: hitos y gates de equivalencia.
- `docs/ADR-015-TAURI-REWRITE.md`: decisiones de arquitectura y seguridad.

La extensión Chrome/Edge permanece como artefacto independiente: usa permisos del navegador para operar en la pestaña oficial autenticada. Tauri no puede sustituir esas APIs. La integración con el driver Windows está fuera del scaffold inicial y seguirá sujeta a firma y validación explícitas.

## Estado

Scaffold inicial en construcción. No es todavía una aplicación VPN/proxy utilizable ni un instalador listo para distribución.
