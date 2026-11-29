(() => {
  "use strict";
  const PROFILE = Object.freeze({
    id: "yohan-operator",
    deliveryBuild: "40.6.720",
    runtime: "canonical-master-shared",
    sameAdministratorInterface: true,
    viewAndAuthorizationSeparated: true,
    hideProjects: false,
    forceReducedView: false,
    grantsAdministratorSession: false,
    bridgeAuthenticationOwner: "aether-trust-r32-rc3-operator",
    bridgeVersion: "1.9.26",
    backendVersion: "1.4.6",
    operatorPrivateOkxRead: true,
    realOrders: false,
    withdrawals: false,
    publicSecretEmbedded: false
  });
  function apply() {
    document.documentElement.dataset.yohanProfile = "operator";
    document.documentElement.dataset.yohanOperatorDelivery = "40.6.720";
    document.documentElement.dataset.yohanSharedAdministratorRuntime = "true";
    document.documentElement.dataset.yohanAuthorizationSource = "local-aether-trust-r32-rc3";
    if (document.body) {
      document.body.dataset.yohanProfile = "operator";
      document.body.dataset.yohanOperatorDelivery = "40.6.720";
    }
    try {
      document.dispatchEvent(new CustomEvent("erith:yohan-operator-profile-ready", {
        detail: { build: "40.6.720", shared_runtime: true, ui_reduction: false, authorization_granted: false, bridge: "1.9.26", backend: "1.4.6", read_only: true }
      }));
    } catch (_) {}
    return true;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply, { once: true });
  else apply();
  globalThis.ErithYohanOperatorProfile = Object.freeze({
    profile: PROFILE,
    apply,
    contract: Object.freeze({
      dom_hiding: false,
      view_forcing: false,
      query_parameter_authorization: false,
      storage_write: false,
      recurring_timer: false,
      observer: false,
      administrator_grant: false,
      real_trading_grant: false,
      wallet_grant: false
    })
  });
})();
