# Caleb's Workout

A phone-first tracker for Caleb's 6-day program. Live at https://caleb-workout.austin-napierski.com.

- `site/workouts.js`: the 6 days, exercises, sets and reps, in order. Edit this to change the program.
- `site/index.html`: the app (workout checkoffs, timers, past weeks, stats, cardio log).
- `site/config.js`: Firebase settings for online saving. `null` means data stays in the browser.
- `.github/workflows/pages.yml`: publishes `site/` to GitHub Pages on every push to `main`.
