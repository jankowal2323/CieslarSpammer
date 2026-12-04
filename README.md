# CieslarSpammer

<p align="center">
  <img src="icon.png" width="150" alt="CieslarSpammer logo">
</p>

Aplikacja desktopowa (Electron + [mineflayer](https://github.com/PrismarineJS/mineflayer)) do testowania **własnego** serwera Minecraft za pomocą kontrolowanej liczby botów — np. testy obciążenia, testy pluginów antybotowych itp.

Made by [jankowal2323](https://github.com/jankowal2323).

## ⚠️ Ważne

To narzędzie jest przeznaczone **wyłącznie do testowania serwerów, do których masz uprawnienia administratora**. Łączenie botów z cudzym serwerem bez zgody właściciela jest naruszeniem regulaminu większości serwerów i może być niezgodne z prawem. Autor nie ponosi odpowiedzialności za niewłaściwe użycie.

## Funkcje

- Edytowalny adres IP i port serwera
- Własny prefiks nicków botów
- Konfigurowalna liczba botów i odstęp czasowy między dołączaniem
- Automatyczny reconnect po rozłączeniu
- Podgląd logów na żywo
- Interfejs PL / EN

## Wymagania

- [Node.js](https://nodejs.org) (LTS)
- Serwer Minecraft z `online-mode=false` (w `server.properties`)
- Zmniejszony `connection-throttle` w `spigot.yml`, jeśli boty mają dołączać szybko

## Instalacja i uruchomienie

```bash
git clone https://github.com/jankowal2323/CieslarSpammer.git
cd CieslarSpammer
npm install
npm start
```

## Budowanie pliku .exe

```bash
npm run build
```

Gotowa aplikacja pojawi się w folderze `CieslarSpammer-win32-x64/`.

## Licencja

[MIT](LICENSE)
