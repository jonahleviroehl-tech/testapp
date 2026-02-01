# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

- `pnpm dev` - Start development server (uses Turbopack)
- `pnpm build` - Production build
- `pnpm start` - Serve production build
- `pnpm lint` - Run ESLint (flat config with Core Web Vitals + TypeScript rules)

## Architecture

This is a task management app built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, React 19, and Supabase for the database.

- **Package manager**: pnpm
- **Path alias**: `@/*` maps to `./src/*`
- **Styling**: Tailwind CSS v4 via PostCSS plugin (`@tailwindcss/postcss`). Tailwind is imported in `src/app/globals.css` using `@import "tailwindcss"`. Custom theme tokens (colors, fonts) are defined inline with `@theme inline` in that file.
- **Fonts**: Geist and Geist Mono loaded via `next/font/google`, exposed as CSS variables `--font-geist-sans` and `--font-geist-mono`
- **ESLint**: Flat config (`eslint.config.mjs`) extending `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`
- **Database**: Supabase
- **TypeScript**: Strict mode enabled

## Commit Conventions

This project uses [Conventional Commits](https://www.conventionalcommits.org/). Format: `<type>(<optional scope>): <description>`

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`
