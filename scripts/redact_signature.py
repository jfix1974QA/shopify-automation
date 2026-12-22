"""Remove the Shopify crawler access signature from test reports before CI uploads them.

Playwright traces record request headers, and this repository's artifacts can be downloaded by anyone signed in
to GitHub. This rewrites every file under the given folder, including zips nested inside zips (blob reports hold
trace.zip files), replacing the signature with asterisks. It then checks again and exits 1 if any copy is left,
which stops the upload.

    python3 scripts/redact_signature.py reports/blob
    python3 scripts/redact_signature.py --self-test

Reads the value from SHOPIFY_SIGNATURE. Does nothing when it is not set. Never prints the value.
"""
import io
import os
import pathlib
import sys
import tempfile
import zipfile


def needles(signature: str) -> list[bytes]:
    """The secret part of `sig1=:BASE64:`, plus the form JSON uses when it escapes slashes."""
    core = signature.strip().split("=", 1)[-1].strip().strip(":")
    if len(core) < 16:
        sys.exit("SHOPIFY_SIGNATURE does not look like a signature; refusing to continue.")
    return sorted({core.encode(), core.replace("/", "\\/").encode()}, key=len, reverse=True)


def is_zip(data: bytes) -> bool:
    return data[:4] == b"PK\x03\x04" and zipfile.is_zipfile(io.BytesIO(data))


def redact(data: bytes, secrets: list[bytes]) -> bytes:
    if is_zip(data):
        out = io.BytesIO()
        with zipfile.ZipFile(io.BytesIO(data)) as src, zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as dst:
            for item in src.infolist():
                dst.writestr(item, redact(src.read(item), secrets))
        return out.getvalue()
    for s in secrets:
        data = data.replace(s, b"*" * len(s))
    return data


def contains(data: bytes, secrets: list[bytes]) -> bool:
    if is_zip(data):
        with zipfile.ZipFile(io.BytesIO(data)) as z:
            return any(contains(z.read(i), secrets) for i in z.infolist())
    return any(s in data for s in secrets)


def run(folder: str, signature: str) -> int:
    secrets = needles(signature)
    files = [p for p in pathlib.Path(folder).rglob("*") if p.is_file()]
    changed = 0
    for p in files:
        before = p.read_bytes()
        if contains(before, secrets):
            p.write_bytes(redact(before, secrets))
            changed += 1
    left = [p for p in files if contains(p.read_bytes(), secrets)]
    print(f"Checked {len(files)} file(s), removed the signature from {changed}, {len(left)} still contain it.")
    return 1 if left else 0


def self_test() -> None:
    sig = "sig1=:abcDEF/123+ghiJKL456mnoPQR==:"
    core = b"abcDEF/123+ghiJKL456mnoPQR=="
    inner = io.BytesIO()
    with zipfile.ZipFile(inner, "w") as z:
        z.writestr("trace.network", b'{"name":"signature","value":"sig1=:' + core + b':"}')
        z.writestr("keep.txt", "unchanged")
    with tempfile.TemporaryDirectory() as d:
        outer = pathlib.Path(d, "report.zip")
        with zipfile.ZipFile(outer, "w") as z:
            z.writestr("resources/trace.zip", inner.getvalue())
        pathlib.Path(d, "plain.json").write_bytes(core.replace(b"/", b"\\/"))
        assert run(d, sig) == 0
        assert not contains(outer.read_bytes(), needles(sig))
        with zipfile.ZipFile(outer) as z, zipfile.ZipFile(io.BytesIO(z.read("resources/trace.zip"))) as t:
            assert t.read("keep.txt") == b"unchanged" and b"****" in t.read("trace.network")
    print("self-test passed")


if __name__ == "__main__":
    if "--self-test" in sys.argv:
        self_test()
    elif not os.environ.get("SHOPIFY_SIGNATURE", "").strip():
        print("SHOPIFY_SIGNATURE is not set; nothing to remove.")
    else:
        sys.exit(run(sys.argv[1], os.environ["SHOPIFY_SIGNATURE"]))
