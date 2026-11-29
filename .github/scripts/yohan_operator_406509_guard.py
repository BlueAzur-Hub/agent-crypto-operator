#!/usr/bin/env python3
from pathlib import Path
import json

root=Path(__file__).resolve().parents[2]
base=root/'public'/'agent_crypto_erith_ia'
build=json.loads((base/'operator'/'build.json').read_text(encoding='utf-8'))
admin_manifest=json.loads((base/'administrator'/'build.json').read_text(encoding='utf-8'))
trader_manifest=json.loads((base/'trader'/'build.json').read_text(encoding='utf-8'))
operator_entry=(base/'operator'/'index.html').read_text(encoding='utf-8')
yoann=(base/'administrator'/'yoann.html').read_text(encoding='utf-8')
legacy_yohan=(base/'administrator'/'yohan.html').read_text(encoding='utf-8')
profile=(base/'administrator'/'js'/'yohan-operator-profile.js').read_text(encoding='utf-8')
trader=(base/'trader'/'trading-desk.html').read_text(encoding='utf-8')
trader_mirror=(base/'trader'/'trader-runtime-mirror.js').read_text(encoding='utf-8')
local_admin=(base/'administrator'/'index.html').read_text(encoding='utf-8')
public_router=(base/'web'/'vault-data-router.js').read_text(encoding='utf-8')
radar=(base/'administrator'/'js'/'market-radar-native.js').read_text(encoding='utf-8')
client=(base/'administrator'/'js'/'yohan-operator-bridge-client.js').read_text(encoding='utf-8')
aether=(base/'administrator'/'js'/'aether-trust-r28-dual-role.js').read_text(encoding='utf-8')

checks={
 'operator_delivery_720': build.get('build')=='40.6.720',
 'shared_runtime_base_719': build.get('administrator_runtime_base')=='40.6.719',
 'shared_administrator_truth': admin_manifest.get('build')=='40.6.719' and admin_manifest.get('administrator_build')=='40.6.719' and admin_manifest.get('engine')=='38.15.11',
 'trader_shared_truth': trader_manifest.get('build')=='40.6.719' and trader_manifest.get('administrator_base')=='40.6.719' and trader_manifest.get('market_core')=='38.15.11',
 'shared_html_boot':'build:"40.6.719",loaded_build:"40.6.719"' in local_admin,
 'operator_manifest_entry_truth':'operator-entry=40.6.720&profile=yohan' in build.get('runtime_entry',''),
 'profile_delivery_truth':'deliveryBuild: "40.6.720"' in profile,
 'profile_visible_truth':'Operator 40.6.720 · Runtime 40.6.719' in profile,
 'trader_mirror_truth':'const BUILD="40.6.719"' in trader_mirror,
 'operator_local_shared': build.get('runtime_repository')=='BlueAzur-Hub/agent-crypto-operator' and build.get('runtime_mode')=='operator-local-shared-administrator-surface',
 'yoann_720_local_entry':'./index.html?view=intermediate&amp;operator-entry=40.6.720&amp;profile=yohan' in yoann,
 'legacy_yohan_redirect':'./yoann.html' in legacy_yohan and 'index.html?view=' not in legacy_yohan,
 'operator_manifest_canonical_entry':build.get('local_entry')=='../administrator/yoann.html' and '/administrator/yoann.html?' in build.get('runtime_entry',''),
 'operator_index_canonical_redirect':'../administrator/yoann.html' in operator_entry,
 'trader_719_local_entry':'../administrator/index.html?surface=trader&amp;view=intermediate&amp;profile=yohan' in trader,
 'trader_profile_attached':'erithYohanOperatorLayer0' in trader_mirror and 'yohan-operator-profile.js' in trader_mirror,
 'trader_bridge_attached':'erithYohanOperatorLayer1' in trader_mirror and 'yohan-operator-bridge-client.js' in trader_mirror,
 'market_radar_native':'Canonical #marketRows renders all Radar quote rankings.' in radar and 'detailRanking=foldSection' not in radar,
 'market_data_master':build.get('public_market_reference_repository')=='BlueAzur-Hub/erith-ia-memory' and 'new-listings-public-feed.json' in public_router,
 'market_core':build.get('market_core')=='38.15.11',
 'no_admin_grant':build.get('grants_administrator_session') is False and 'administrator_grant: false' in profile,
 'query_not_auth':build.get('query_parameter_is_authorization') is False,
 'bridge_rc3':build.get('bridge_control_center_version')=='R32 RC3',
 'bridge_1926':build.get('bridge_version')=='1.9.26',
 'bridge_operator':build.get('bridge_role')=='operator',
 'bridge_loopback':build.get('bridge_host')=='127.0.0.1' and build.get('bridge_port')==8787,
 'backend_146':build.get('backend_version')=='1.4.6',
 'backend_loopback':build.get('backend_host')=='127.0.0.1' and build.get('backend_port')==8790,
 'okx_transport':build.get('backend_okx_local_transport') is True,
 'okx_private_read_only':build.get('bridge_private_exchange_read_only') is True and build.get('bridge_private_exchange_write') is False,
 'no_trade_routes':build.get('bridge_trade_routes') is False and build.get('grants_real_trading') is False,
 'no_withdraw_routes':build.get('bridge_withdraw_routes') is False and build.get('grants_wallet') is False,
 'password_not_retained':build.get('browser_password_retained') is False,
 'bearer_page_ram_only':build.get('browser_bridge_bearer_storage')=='PAGE_RAM_ONLY',
 'no_github_write':build.get('bridge_github_write') is False,
 'no_remote_publication':build.get('bridge_remote_publication') is False,
 'no_book_publish':build.get('bridge_book_mirror_publication') is False,
 'no_oracle_publish':build.get('bridge_oracle_evidence_publication') is False,
 'token_memory':'token_storage: "memory_only"' in client,
 'operator_canonical_aether_session':'session_owner: "aether-trust"' in client and 'const token = currentToken()' in client,
 'operator_bridge_role_verified':'capabilities.role !== ROLE' in client and 'currentToken() !== token' in client,
 'operator_bridge_no_parallel_auth':'request("/auth/login"' not in client and 'request("/auth/register"' not in client,
 'operator_bridge_legacy_registration_disabled':'Configure Operator dans le Control Center local' in client,
 'aether_rc3_caps':'"okx.account.read"' in aether and '"okx.orders.read"' in aether and '"okx.fills.read"' in aether,
 'aether_no_real_orders':'no_real_orders:true' in aether and 'withdrawals:false' in aether,
 'package_sha':build.get('bridge_package_sha256')=='ccc0701f94f1f594326ee5df129ec3a2c90828eab20d018772f154b44e8742a9',
 'exe_sha':build.get('bridge_exe_sha256')=='ce0fa0471962dfc316ffb221bf9b1c7da4979e0bac12b29f6b6a1357f929f582',
 'backend_sha':build.get('backend_sha256')=='990134125c77dd7ba774d0225a00edb89f1668ec200c416fb7b8d72960ed158f',
}
for k,v in checks.items():
    print(f'{k}: {"PASS" if v else "FAIL"}')
failed=[k for k,v in checks.items() if not v]
if failed:
    raise SystemExit('Guard failed: '+', '.join(failed))
print('YOANN OPERATOR 40.6.720 · AETHER TRUST R32 RC3 · BRIDGE 1.9.26 · BACKEND 1.4.6 · READ ONLY GUARD PASS')
