export default defineConfig({
  plugins: [react()],
})
``` :chatgpt-content-reference{index="1"}


### Fix it directly on GitHub

Go to:

**VastraMitra → `vite.config.js` → ✏️ Edit**

Replace the entire file with:

```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/VastraMitra/',
  plugins: [react()],
})
