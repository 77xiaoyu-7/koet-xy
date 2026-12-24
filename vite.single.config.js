import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({base:'./',plugins:[react()],build:{outDir:'dist-single',assetsInlineLimit:100000000,rollupOptions:{output:{inlineDynamicImports:true}}}})
