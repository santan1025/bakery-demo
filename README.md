# Shop website demos

The live site is the `public/` folder, exactly as it is. A push to `main` publishes it.

| Demo | Folder | Edit for a new client |
| --- | --- | --- |
| Bakery | `public/` | `CONFIG` in `index.html` |
| Salon | `public/salon/` | `SALON_CONFIG` in `index.html` |
| Saree shop | `public/saree/` | `SHOP_CONFIG` in `index.html` |
| Coaching | `public/coaching/` | `CONFIG` in `index.html` |
| Clinic | `public/clinic/` | `SITE_CONFIG` in `index.html` |
| Gym | `public/gym/` | `GYM_CONFIG` in `index.html` |

The older bakery website (Next.js, in `app/` and `components/`) is kept as code but is no longer published. Its notes follow.

---

# Bakery website template (Yatharthaya Enterprises)

Rebrandable, phone-first website for bakeries and cake shops. All shop details live in `site.config.js`.
See **SETUP.md** for the new-client checklist.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```
The current config is the demo bakery "Kesar & Crumb" (fictional sample content).
