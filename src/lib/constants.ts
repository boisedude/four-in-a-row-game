/**
 * Game Constants
 * Centralized configuration values for the Connect4 game
 */

// ===========================================
// AI Configuration
// ===========================================

/** Shortest time from the player's move to the reply landing; a slower search is its own pause */
export const AI_MOVE_DELAY_MS = 600

// ===========================================
// Animation Timings (in milliseconds)
// ===========================================

/** Delay before showing victory dialog after game ends */
export const VICTORY_DIALOG_DELAY_MS = 800

/** Delay before showing tutorial on first visit */
export const TUTORIAL_SHOW_DELAY_MS = 500

// ===========================================
// Audio Frequencies (in Hz)
// ===========================================

export const AUDIO = {
  discDrop: {
    startFrequency: 400,
    endFrequency: 100,
  },
  victory: {
    notes: [262, 330, 392, 523], // C, E, G, C (major chord)
  },
  defeat: {
    startFrequency: 300,
    endFrequency: 100,
  },
  draw: {
    frequencies: [220, 330],
  },
  click: {
    startFrequency: 800,
    endFrequency: 400,
  },
  hover: {
    frequency: 600,
  },
} as const

// ===========================================
// External URLs
// ===========================================

/** Main arcade website URL */
export const ARCADE_URL = 'https://www.mcooper.com/arcade'

// ===========================================
// Storage Keys
// ===========================================

/** LocalStorage key for leaderboard data */
export const STORAGE_KEY_LEADERBOARD = 'connect4-leaderboard'

/** LocalStorage key for audio muted preference */
export const STORAGE_KEY_AUDIO_MUTED = 'connect4-audio-muted'

/** LocalStorage key for tutorial completion */
export const STORAGE_KEY_TUTORIAL_COMPLETED = 'connect4-tutorial-completed'

// ===========================================
// Default Values
// ===========================================

/** Default player name for leaderboard */
export const DEFAULT_PLAYER_NAME = 'Player'
