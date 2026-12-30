// Starts the page.
import { App } from './ui/app.js';

// the focus ring shows only for a visitor who uses the keyboard
addEventListener('keydown', () => document.body.classList.add('kb'), true);
addEventListener('pointerdown', () => document.body.classList.remove('kb'), true);
window.workingModel = new App();
