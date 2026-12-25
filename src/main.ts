/**
 * Entry point: loads the styles and starts the app on the elements of index.html.
 * @module
 */

import { startApp } from './app';
import './styles.css';

startApp(
  document.querySelector('main')!,
  document.querySelector<HTMLInputElement>('#month')!,
  document.querySelector<HTMLElement>('#error')!,
);
