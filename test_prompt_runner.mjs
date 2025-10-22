import { getPrompt } from './src/scripts/prompts.js';

const sampleDom = `<div class="login">
  <label for="username">Username</label>
  <input id="username" name="username" />
  <label for="password">Password</label>
  <input id="password" name="password" type="password" />
  <button id="login">Login</button>
</div>`;

const prompt = getPrompt('PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY', { domContent: sampleDom, pageUrl: 'https://example.com' });
console.log(prompt);
