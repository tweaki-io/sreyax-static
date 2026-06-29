
    (function() {
      var preconnectOrigins = ["https://cdn.shopify.com"];
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills-legacy.CAok8rlk.js","/cdn/shopifycloud/checkout-web/assets/c1/app-legacy.fgKXEwDX.js","/cdn/shopifycloud/checkout-web/assets/c1/esnext-vendor-legacy.BaDo2Udy.js","/cdn/shopifycloud/checkout-web/assets/c1/context-browser-legacy.xroip4la.js","/cdn/shopifycloud/checkout-web/assets/c1/types-UnauthenticatedErrorModalPayload-legacy.CPDOVgeS.js","/cdn/shopifycloud/checkout-web/assets/c1/images-payment-icon-legacy.C9balZYm.js","/cdn/shopifycloud/checkout-web/assets/c1/proposal-delegated-payment-instrument-legacy.D8PCcU73.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-shop-discount-offer-legacy.Bz1xG0u9.js","/cdn/shopifycloud/checkout-web/assets/c1/consent-manager-shared-legacy.BpS0Zk2v.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShopPayCheckoutGqlVersion-legacy.B79VasXy.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-PaymentSessionMutation-legacy.Wglfp0CT.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-ShopPayCheckoutSessionQuery-legacy.CoCkk5I9.js","/cdn/shopifycloud/checkout-web/assets/c1/utils-getCommonShopPayExternalTelemetryAttributes-legacy.wR9b3TSg.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-UserPrivacySettingsSetMutation-legacy.Dovk89Ls.js","/cdn/shopifycloud/checkout-web/assets/c1/extensions-rpc-legacy.DOsrXsa7.js","/cdn/shopifycloud/checkout-web/assets/c1/hydrate-legacy.ftF9m957.js","/cdn/shopifycloud/checkout-web/assets/c1/locale-en-legacy.BR69vfCZ.js","/cdn/shopifycloud/checkout-web/assets/c1/page-OnePage-legacy.GnS8T3zc.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useWalletsTimeout-legacy.BJzSCN1V.js","/cdn/shopifycloud/checkout-web/assets/c1/remember-me-hooks-legacy.CojAiE5U.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useUnauthenticatedErrorModal-legacy.BrUs9fIy.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShowCreateMoreAccountsGdprTreatment-legacy.kU8TytKg.js","/cdn/shopifycloud/checkout-web/assets/c1/OffsitePaymentFailed-legacy.BXMusgga.js","/cdn/shopifycloud/checkout-web/assets/c1/CalloutHeader-legacy.CvyH89lA.js","/cdn/shopifycloud/checkout-web/assets/c1/SplitDeliveryMerchandiseContainer-legacy.DMNmtSew.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useCheckoutProtocolDarkTheme-legacy.faFgYWfE.js","/cdn/shopifycloud/checkout-web/assets/c1/ChangeCompanyLocationLink-legacy.C_utDE3T.js","/cdn/shopifycloud/checkout-web/assets/c1/WalletsSandbox-WalletSandbox-legacy.Q_EtWDvb.js","/cdn/shopifycloud/checkout-web/assets/c1/BillingAddressForm-legacy.D45cBBec.js","/cdn/shopifycloud/checkout-web/assets/c1/PhoneField-legacy.Da5WUXjm.js","/cdn/shopifycloud/checkout-web/assets/c1/images-flag-icon-legacy.Bfupgm8k.js","/cdn/shopifycloud/checkout-web/assets/c1/translations-helpers-legacy.TFLF4yEq.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-usePostPurchase-legacy.WLlju960.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useSuppressShopPayModalOnLoad-legacy.ZKp7U3Mt.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useCanChangeCompanyLocation-legacy.D0kuisJF.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useForceShopPayUrl-legacy.C2SMZNVx.js","/cdn/shopifycloud/checkout-web/assets/c1/GooglePayButton-index-legacy.BOcHqHT2.js","/cdn/shopifycloud/checkout-web/assets/c1/PendingShipping-legacy.CQ3YqPy8.js","/cdn/shopifycloud/checkout-web/assets/c1/CompactChoiceList-legacy.B_bCE9x9.js","/cdn/shopifycloud/checkout-web/assets/c1/AutocompleteField-hooks-legacy.D9Kk23gU.js","/cdn/shopifycloud/checkout-web/assets/c1/LocalizationExtensionField-legacy.BZkYqwSz.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShopPayPaymentRequiredMethod-legacy.DdLG657a.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useUpdateCheckoutAddress-legacy.BF6laYoe.js","/cdn/shopifycloud/checkout-web/assets/c1/billing-address-hooks-legacy.TXkjT2D0.js","/cdn/shopifycloud/checkout-web/assets/c1/WalletLogo-legacy.CP6p1eFH.js","/cdn/shopifycloud/checkout-web/assets/c1/PaymentLine-legacy.CfJufxw5.js","/cdn/shopifycloud/checkout-web/assets/c1/useShopPayButtonClassName-legacy.BPq2gFeJ.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useGeneralPaymentErrorMessage-legacy.DYN2Gh_G.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShowShopPayOptin-legacy.cm0XynZr.js","/cdn/shopifycloud/checkout-web/assets/c1/Section-legacy.DSSuyfMd.js","/cdn/shopifycloud/checkout-web/assets/c1/MobileOrderSummary-legacy.Chjl8ZyI.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useOnePageFormSubmit-legacy.CXRKQpIL.js","/cdn/shopifycloud/checkout-web/assets/c1/PayPalOverCaptureInfoBanner-legacy.Do3KNOAN.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-get-negotiation-input-legacy.BWHN1rjv.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShopCashCheckoutEligibility-legacy.B8ZNEl9S.js","/cdn/shopifycloud/checkout-web/assets/c1/redemption-constants-legacy.CxiN0GmP.js","/cdn/shopifycloud/checkout-web/assets/c1/BillingAddressSelector-legacy.CumDBAbV.js","/cdn/shopifycloud/checkout-web/assets/c1/PaymentErrorBanner-legacy.C2PKzrHX.js","/cdn/shopifycloud/checkout-web/assets/c1/StockProblems-StockProblemsLineItemList-legacy.KhRbd0ol.js","/cdn/shopifycloud/checkout-web/assets/c1/DutyOptions-legacy.CPxPJAFW.js","/cdn/shopifycloud/checkout-web/assets/c1/ShipmentBreakdown-legacy.Cot4dlsg.js","/cdn/shopifycloud/checkout-web/assets/c1/MerchandiseModal-legacy.D_8AcVog.js","/cdn/shopifycloud/checkout-web/assets/c1/extension-targets-shipping-options-legacy.CFZkOfpg.js","/cdn/shopifycloud/checkout-web/assets/c1/StackedMerchandisePreview-legacy.B8rQgy9M.js","/cdn/shopifycloud/checkout-web/assets/c1/EstimatedDeliveryContent-legacy.CAVY9zEi.js","/cdn/shopifycloud/checkout-web/assets/c1/ShippingMethodSelector-legacy.BNBTX7vG.js","/cdn/shopifycloud/checkout-web/assets/c1/TextArea-legacy.BxE_kKMz.js","/cdn/shopifycloud/checkout-web/assets/c1/SubscriptionPriceBreakdown-legacy.DEcSB9HT.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-usePaypalRowEffects-legacy.CB57vjdf.js","/cdn/shopifycloud/checkout-web/assets/c1/Switch-legacy.DKu9y5et.js","/cdn/shopifycloud/checkout-web/assets/c1/Middot-legacy.DGi7TgjY.js","/cdn/shopifycloud/checkout-web/assets/c1/ShippingGroupsSummaryLine-legacy.DxnclsJE.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-publishMessage-legacy.BpKJidSb.js"];
      var styles = [];
      var fontPreconnectUrls = [];
      var fontPrefetchUrls = [];
      var imgPrefetchUrls = ["https://cdn.shopify.com/s/files/1/0713/4380/0455/files/Logo_Name_trasparent_1_x320.avif?v=1768392011"];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = preconnectOrigins.concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  