Sentra Landing Page — Screenshot Assets Guide
=============================================

Place native GNOME / Libadwaita window captures of Sentra inside this directory
(`assets/screenshots/`) using the exact filenames below. Both the interactive
hero window preview and the screenshot gallery automatically probe and render
these files offline with zero HTML or JavaScript changes.

Supported extensions (checked in order): .png, .webp, .jpg

Expected filenames:
  1. projects.png   — Projects view (~/WebProjects discovery, *.test:8443 TLS status)
  2. runtimes.png   — Runtimes view (PHP-FPM channels, Composer, Node.js slots)
  3. databases.png  — Databases view (MariaDB :3306, Valkey :6379, SQLite, .sql.zst snapshots)
  4. db-studio.png  — Built-in Web Database Studio (https://db.test:8443)
  5. mail.png       — Local SMTP Mail Catcher (127.0.0.1:1025 HTML & plain-text view)
  6. logs.png       — Live Process Log Inspector (PHP-FPM, MariaDB, Valkey tails)

Recommended capture settings:
  - Window aspect ratio: 16:10 (e.g., 1280x800 or 1440x900)
  - Capture the Adwaita window cleanly using GNOME Screenshot (PrintScreen)
  - When a file is absent, the page renders a deterministic native UI schematic
    with zero broken image requests.
