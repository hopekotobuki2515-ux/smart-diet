<?php
declare(strict_types=1);

// A CLI-only identity probe. No deployment operation is exposed.
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
const ISSUER = 'https://token.actions.githubusercontent.com';
const AUDIENCE = 'urn:rakudadou:hope:identity-probe';
const WORKFLOW = 'hopekotobuki2515-ux/smart-diet/.github/workflows/publish-hope-completed-20261211.yml@refs/heads/main';

function decodePart(string $s): string {
    if (!preg_match('/^[A-Za-z0-9_-]+$/D', $s)) { throw new RuntimeException(); }
    $raw = base64_decode(strtr($s, '-_', '+/'), true);
    if ($raw === false) { throw new RuntimeException(); }
    return $raw;
}
function rejectIdentity(): void { echo "DENIED\n"; exit(3); }

try {
    $token = trim(stream_get_contents(STDIN, 16385));
    if (strlen($token) > 16384 || substr_count($token, '.') !== 2) { rejectIdentity(); }
    [$h, $p, $s] = explode('.', $token);
    $head = json_decode(decodePart($h), true);
    $claims = json_decode(decodePart($p), true);
    if (($head['alg'] ?? '') !== 'RS256' || !is_string($head['kid'] ?? null)) { rejectIdentity(); }
    if (($claims['iss'] ?? '') !== ISSUER || ($claims['aud'] ?? '') !== AUDIENCE) { rejectIdentity(); }

    $ctx = stream_context_create(['http' => ['timeout' => 8, 'follow_location' => 0]]);
    $json = @file_get_contents(ISSUER . '/.well-known/jwks', false, $ctx, 0, 262144);
    $keys = $json === false ? null : json_decode($json, true);
    if (!is_array($keys['keys'] ?? null)) { throw new RuntimeException(); }
    $valid = false;
    foreach ($keys['keys'] as $key) {
        if (($key['kid'] ?? '') !== $head['kid'] || ($key['kty'] ?? '') !== 'RSA' || empty($key['x5c'][0])) { continue; }
        $cert = "-----BEGIN CERTIFICATE-----\n" . chunk_split($key['x5c'][0], 64, "\n") . "-----END CERTIFICATE-----\n";
        $valid = openssl_verify("$h.$p", decodePart($s), $cert, OPENSSL_ALGO_SHA256) === 1;
        break;
    }
    if (!$valid) { rejectIdentity(); }
    $now = time();
    foreach (['exp','iat','nbf'] as $name) { if (!is_int($claims[$name] ?? null)) { rejectIdentity(); } }
    if ($claims['exp'] <= $now || $claims['nbf'] > $now + 30 || $claims['iat'] > $now + 30) { rejectIdentity(); }
    foreach (['repository_id'=>'1326462607','repository_owner_id'=>'314206918','ref'=>'refs/heads/main','workflow_ref'=>WORKFLOW] as $name=>$value) {
        if (($claims[$name] ?? null) !== $value) { rejectIdentity(); }
    }
    if (!in_array($claims['event_name'] ?? '', ['push','workflow_dispatch'], true)) { rejectIdentity(); }
    echo "IDENTITY VERIFIED (read only)\n";
} catch (Throwable $e) { fwrite(STDERR, "Verification unavailable\n"); exit(2); }
