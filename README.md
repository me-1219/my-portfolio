# Bulb Portfolio (React + TypeScript + Vite)

## Run in VS Code
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview
```

## Make it yours
- Edit `src/data.ts` (name, bio, services, tools, projects, email).
- Colors live at the top of `src/index.css`.
- Replace the initials circle in `src/components/Hero.tsx` with your photo:
  put `photo.jpg` in `/public` and use `<img src="/photo.jpg" alt="Your name" className="avatar" />`.

## Structure
```
src/
  App.tsx
  data.ts              <- your content
  index.css
  hooks/useTheme.ts    <- dark/light + saved choice
  hooks/useSound.ts    <- synthesized click sound + mute
  components/ Lamp, SoundButton, Dock, Hero, About, Work, Contact
```
