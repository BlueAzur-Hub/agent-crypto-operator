#!/usr/bin/env python3
from pathlib import Path
import json
root=Path(__file__).resolve().parents[2]
base=root/'public'/'agent_crypto_erith_ia'
admin=(base/'administrator')
operator=(base/'operator')
app=(admin/'app.js').read_text(encoding='utf-8')
index=(admin/'index.html').read_text(encoding='utf-8')
aether=(admin/'js'/'aether-trust-dual-role.js').read_text(encoding='utf-8')
legacy=(admin/'js'/'aether-trust-r28-dual-role.js').read_text(encoding='utf-8')
profile=(admin/'js'/'yohan-operator-profile.js').read_text(encoding='utf-8')
client=(admin/'js'/'yohan-operator-bridge-client.js').read_text(encoding='utf-8')
yoann=(admin/'yoann.html').read_text(encoding='utf-8')
adm=json.loads((admin/'build.json').read_text(encoding='utf-8'))
op=json.loads((operator/'build.json').read_text(encoding='utf-8'))
opindex=(operator/'index.html').read_text(encoding='utf-8')
checks={
 'admin_release_720': adm.get('build')=='40.6.720' and adm.get('administrator_build')=='40.6.720',
 'operator_release_720': op.get('build')=='40.6.720' and op.get('interface_build')=='40.6.720',
 'single_visible_version': '40.6.719' not in index and '40.6.719' not in profile and '40.6.719' not in yoann and '40.6.719' not in opindex,
 'stable_aether_path': './js/aether-trust-dual-role.js' in index and 'aether-trust-r28' not in index.lower(),
 'legacy_aether_neutralized': 'intentionally executes no code' in legacy and 'fetch(' not in legacy,
 'stable_aether_symbols': 'ErithAetherTrustDualRole' in aether and 'R28' not in aether and 'r28' not in aether,
 'client_uses_stable_api': 'ErithAetherTrustDualRole' in client and 'R28' not in client and 'request("/auth/login"' not in client and 'request("/auth/register"' not in client,
 'password_not_retained': 'atlasBridgeAuthEphemeralSecret406255' not in app and 'atlasBridgeAuthEphemeralRemember406255' not in app,
 'bearer_page_ram_only': 'bearer_storage:"PAGE_RAM_ONLY"' in app and 'atlasBridgeAuthRuntimeToken' in app,
 'legacy_bridge_storage_removed': 'ATLAS_BRIDGE_AUTH_40375_TOKEN_KEY' not in app and 'ATLAS_BRIDGE_AUTH_40375_CAPS_KEY' not in app,
 'browser_register_removed': '"/auth/register"' not in app,
 'no_password_replay': 'atlasBridgeAuthMaybeRenew406255' not in app and 'atlasBridgeAuthEnsureSession' in app,
 'xss_hardening': 'escapeHtml(qualifiedTooltipTitle)' in app and 'escapeHtml(s.name)' in app and 'escapeHtml(String(s.last_action||"Aucune action enregistrée."))' in app,
 'operator_okx_read': all(x in aether for x in ['okx.account.read','okx.orders.read','okx.fills.read','okx.fees.read','okx.ledger.read','okx.order_gates.read']),
 'operator_no_real_orders': op.get('grants_real_trading') is False and op.get('bridge_trade_routes') is False and 'no_real_orders:true' in aether,
 'operator_no_withdraw': op.get('grants_wallet') is False and op.get('bridge_withdraw_routes') is False and 'withdrawals:false' in aether,
 'rc3_truth': op.get('bridge_control_center_version')=='R32 RC3' and op.get('bridge_version')=='1.9.26' and op.get('backend_version')=='1.4.6',
 'query_not_auth': op.get('query_parameter_is_authorization') is False,
 'no_admin_grant': op.get('grants_administrator_session') is False,
 'market_core': op.get('market_core')=='38.15.11',
}
for k,v in checks.items(): print(f'{k}: {"PASS" if v else "FAIL"}')
failed=[k for k,v in checks.items() if not v]
if failed: raise SystemExit('Guard failed: '+', '.join(failed))
print('YOANN OPERATOR 40.6.720 · AETHER TRUST R32 RC3 · SINGLE VERSION · READ ONLY GUARD PASS')
