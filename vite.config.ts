import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {

      // CH team https://soakers1.fyre.ibm.com:8181/v1/selfservice/selfservice_collection1
      '/v1': {
        target: 'http://soakers1.fyre.ibm.com:8181',
        changeOrigin: true,
        secure: false,
      },

      // APIGW team https://hcd-platform-hub-np.dal13.fs.local/ah-nonprod-dataapi/v1/scbn_api2api/api2api_config
      '/ah-nonprod-dataapi': {
        target: 'https://hcd-platform-hub-np.dal13.fs.local',
        changeOrigin: true,
        secure: false,
      },
    }
  }
})
