# Fabirflex Industries — Website

Marketing website for **Fabirflex Industries**, Morbi, Gujarat — plastic recycling,
recycled granule manufacturing, food-grade PET products and industrial chemical trading.

## Stack
- **Frontend:** Next.js 14 (App Router) · Tailwind CSS · Framer Motion · react-three-fiber (3D hero)
- **Backend:** Express + Sequelize (enquiry API) — _in progress_

## Structure
```
Fabirflex/
  Frontend/        Next.js app (this is the live site)
  Backend/         Express enquiry API (pending)
```

## Frontend — run locally
```bash
cd Frontend
npm install
npm run dev        # http://localhost:3000
```

Copy `Frontend/.env.example` to `Frontend/.env.local` and set `NEXT_PUBLIC_API_URL`
to point at the backend once it's running.

## Pages
Home (3D immersive hero) · About · Products · Chemical Trading · Our Process · Contact

## Brand
- Navy `#00006B` · Eco-green `#32CC32`

> Logo and real contact details are placeholders in `Frontend/src/config/site.js`
> and `Frontend/src/components/layout/Logo.jsx` — swap when assets are final.
