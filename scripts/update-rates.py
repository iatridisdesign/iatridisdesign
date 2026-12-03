#!/usr/bin/env python3
"""Fetch today's exchange rates and save them to assets/rates.json.

  ARS: Argentina's official rate (Banco Nación seller rate), from dolarapi.com
  BRL: market rate (European Central Bank reference), from frankfurter.app,
       with open.er-api.com as a backup

Runs once a day on GitHub (see .github/workflows/update-rates.yml).
Run it by hand with:   python3 scripts/update-rates.py
If a source fails or returns a strange number, the previous rate is kept.
"""
import json
import pathlib
import urllib.request
from datetime import datetime, timezone

OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "rates.json"
UA = {"User-Agent": "site-rates-updater/1.0"}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.load(r)


def ars():
    return float(get("https://dolarapi.com/v1/dolares/oficial")["venta"])


def brl():
    try:
        return float(get("https://api.frankfurter.app/latest?from=USD&to=BRL")["rates"]["BRL"])
    except Exception:
        return float(get("https://open.er-api.com/v6/latest/USD")["rates"]["BRL"])


def main():
    old = json.loads(OUT.read_text()) if OUT.exists() else {}
    new = dict(old)
    checks = {"ARS": (ars, 100, 100_000), "BRL": (brl, 1, 30)}
    for code, (fetch, lo, hi) in checks.items():
        try:
            value = round(fetch(), 4)
            if lo < value < hi:
                new[code] = value
            else:
                print(f"{code}: ignoring unlikely rate {value}")
        except Exception as e:  # keep yesterday's rate
            print(f"{code}: could not fetch ({e}); keeping {old.get(code)}")

    if new.get("ARS") == old.get("ARS") and new.get("BRL") == old.get("BRL"):
        print("rates unchanged")
        return
    new["base"] = "USD"
    new["updated"] = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    OUT.write_text(json.dumps(new, indent=2) + "\n")
    print("saved", new)


if __name__ == "__main__":
    main()
