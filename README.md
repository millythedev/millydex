# Milly's Pokédex

my version of a pokedex covering gen 1-3 (all 386). you can search by name or dex number, filter by type or region (kanto, johto, hoenn), and click any pokemon to see its stats at whatever level you want.

## Live Site

[Milly's Pokédex](https://millythedev.github.io/millydex/)

## Features

- all 386 pokemon from gen 1-3
- search by name or number (25 or #025 both work)
- filter by type and by region
- level slider that recalculates stats from level 1 to 100
- caches everything in IndexedDB so it only hits the api once a day

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- [PokeAPI](https://pokeapi.co/) for all the data

## Running Locally

```bash
git clone https://github.com/millythedev/millydex.git
cd millydex
npm install
npm run dev
```

## Deployment

pushing to main runs the GitHub Actions workflow which builds and deploys to GitHub Pages
