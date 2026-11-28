/// <reference types="vite/client" />

import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import MarketingLayout from './MarketingLayout.vue'
import AppMockup from './components/AppMockup.vue'
import ProductHome from './components/ProductHome.vue'
import ProductFeatures from './components/ProductFeatures.vue'
import ResourceHub from './components/ResourceHub.vue'
import WorkspaceModes from './components/WorkspaceModes.vue'
import HostDownload from './components/HostDownload.vue'
import ConnectDownload from './components/ConnectDownload.vue'
import ImagePlaceholder from './components/ImagePlaceholder.vue'
import DocScreenshot from './components/DocScreenshot.vue'
import DownloadPage from './components/DownloadPage.vue'
import HomeToolComparison from './components/HomeToolComparison.vue'
import LatestReleaseLink from './components/LatestReleaseLink.vue'
import ReleaseArchive from './components/ReleaseArchive.vue'
import MobileDevToolComparison from './components/MobileDevToolComparison.vue'
import ProductComparison from './components/ProductComparison.vue'
import PricingFeatureSystem from './components/PricingFeatureSystem.vue'
import SocialProof from './components/SocialProof.vue'
import LocalizedLandingPage from './components/LocalizedLandingPage.vue'
import { type Theme } from 'vitepress'
import './custom.css'
import TrustNav from './components/TrustNav.vue'
import { shouldReloadBlogRoute } from './blog-navigation.mjs'

const theme: Theme = {
  extends: DefaultTheme,
  Layout,

  enhanceApp({ app, router }) {
    if (typeof window !== 'undefined') {
      router.onBeforeRouteChange = (to) => {
        if (shouldReloadBlogRoute(to, window.location.href, import.meta.env.PROD)) {
          window.location.assign(to)
          return false
        }
      }
    }
    app.component('AppMockup', AppMockup)
    app.component('ProductHome', ProductHome)
    app.component('ProductFeatures', ProductFeatures)
    app.component('ResourceHub', ResourceHub)
    app.component('WorkspaceModes', WorkspaceModes)
    app.component('HostDownload', HostDownload)
    app.component('ConnectDownload', ConnectDownload)
    app.component('ImagePlaceholder', ImagePlaceholder)
    app.component('DocScreenshot', DocScreenshot)
    app.component('DownloadPage', DownloadPage)
    app.component('HomeToolComparison', HomeToolComparison)
    app.component('LatestReleaseLink', LatestReleaseLink)
    app.component('ReleaseArchive', ReleaseArchive)
    app.component('MobileDevToolComparison', MobileDevToolComparison)
    app.component('ProductComparison', ProductComparison)
    app.component('PricingFeatureSystem', PricingFeatureSystem)
    app.component('SocialProof', SocialProof)
    app.component('LocalizedLandingPage', LocalizedLandingPage)
    app.component('MarketingLayout', MarketingLayout)

    app.component('TrustNav', TrustNav)
  }
}

export default theme
