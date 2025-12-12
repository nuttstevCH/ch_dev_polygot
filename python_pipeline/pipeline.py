"""Python feature builder for the polyglot growth pipeline."""
from __future__ import annotations

from pathlib import Path

import pandas as pd

DATA_PATH = Path(__file__).resolve().parents[1] / "data" / "impressions.csv"


def run() -> None:
    df = pd.read_csv(DATA_PATH, parse_dates=["timestamp"])
    df["hour"] = df["timestamp"].dt.hour
    df["spend"] = df["cpm"] * df["clicks"] / 1000
    grouped = (
        df.groupby("campaign_id")
        .agg(clicks=("clicks", "sum"), conversions=("conversions", "sum"), spend=("spend", "sum"))
        .reset_index()
    )
    grouped["cpa"] = grouped["spend"] / grouped["conversions"].clip(lower=1)
    grouped["ctr"] = grouped["clicks"] / grouped["spend"].clip(lower=1)
    print(grouped)


if __name__ == "__main__":
    run()
